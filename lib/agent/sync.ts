// lib/agent/sync.ts — browser only. Keeps the customer's work on all their devices: encrypts the profile, the CV text,
// the applications and the lists on this device, and merges them with what another device saved. The key is made from
// the order number or license key (PBKDF2, AES-GCM 256), so the stored copy can't be read without it.

import type { Access, Application, Profile, SearchQuery } from "./types";
import type { IvRecord } from "./interview/types";
import { allApps, delApp, getKV, putApp, setKV } from "./store";

interface Work {
  v: 1;
  profile: Profile | null;
  query: SearchQuery | null;
  hidden: string[];
  apps: Application[];
  /** Applications deleted on some device: job → when. */
  gone: Record<string, string>;
  interviews: IvRecord[];
}
export interface SyncState { rev: number; at: string }

const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = (b: Uint8Array) => { let s = ""; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0));

async function keyOf(a: Access): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey("raw", enc.encode(`${a.kind}:${a.proof.trim().toUpperCase()}`), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", iterations: 210_000, salt: enc.encode("zenith-agent-work-v1") }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function seal(a: Access, w: Work): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const packed = new Uint8Array(await new Response(new Blob([JSON.stringify(w)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
  return `${b64(iv)}.${b64(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await keyOf(a), packed)))}`;
}
async function open(a: Access, blob: string): Promise<Work> {
  const [iv, data] = blob.split(".").map(unb64);
  const packed = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, await keyOf(a), data);
  return JSON.parse(dec.decode(await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())) as Work;
}

async function here(): Promise<Work> {
  const [profile, query, hidden, apps, gone, interviews] = await Promise.all([getKV("profile"), getKV("search-query"), getKV("hidden"), allApps(), getKV("gone"), getKV("interviews")]);
  return { v: 1, profile: profile ?? null, query: query ?? null, hidden: hidden ?? [], apps, gone: gone ?? {}, interviews: interviews ?? [] };
}

const newer = (a?: string | null, b?: string | null) => (a ?? "") > (b ?? "");

/** Both devices' work in one: for each thing the newest wins, and a deletion wins over anything older than it. */
export function merge(a: Work, b: Work): Work {
  const gone = { ...a.gone };
  for (const [id, at] of Object.entries(b.gone)) if (newer(at, gone[id])) gone[id] = at;
  const apps = new Map<string, Application>();
  for (const x of [...a.apps, ...b.apps]) {
    const cur = apps.get(x.jobId);
    if (!cur || newer(x.updatedAt, cur.updatedAt)) apps.set(x.jobId, x);
  }
  for (const [id, at] of Object.entries(gone)) { const x = apps.get(id); if (x && !newer(x.updatedAt, at)) apps.delete(id); }
  const iv = new Map<string, IvRecord>();
  for (const r of [...a.interviews, ...b.interviews]) iv.set(r.at, r);
  return {
    v: 1, gone, apps: [...apps.values()],
    profile: newer(b.profile?.updatedAt, a.profile?.updatedAt) ? b.profile : a.profile ?? b.profile,
    query: a.query ?? b.query,
    hidden: [...new Set([...a.hidden, ...b.hidden])].slice(-500),
    interviews: [...iv.values()].sort((x, y) => y.at.localeCompare(x.at)).slice(0, 50),
  };
}

async function put(w: Work, before: Work): Promise<boolean> {
  const was = new Map(before.apps.map(a => [a.jobId, a.updatedAt]));
  let changed = false;
  for (const a of w.apps) if (was.get(a.jobId) !== a.updatedAt) { await putApp(a); changed = true; }
  const keep = new Set(w.apps.map(a => a.jobId));
  for (const a of before.apps) if (!keep.has(a.jobId)) { await delApp(a.jobId); changed = true; }
  if (w.profile && w.profile.updatedAt !== before.profile?.updatedAt) { await setKV("profile", w.profile); changed = true; }
  if (w.query && !before.query) await setKV("search-query", w.query);
  if (w.interviews.length !== before.interviews.length) { await setKV("interviews", w.interviews); changed = true; }
  await Promise.all([setKV("hidden", w.hidden), setKV("gone", w.gone)]);
  return changed;
}

async function call(a: Access, body: object): Promise<{ status: number; data: { blob?: string | null; rev?: number; error?: string } }> {
  const res = await fetch("/api/agent/sync/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ access: { kind: a.kind, proof: a.proof }, ...body }) });
  return { status: res.status, data: (await res.json().catch(() => ({}))) as { blob?: string | null; rev?: number; error?: string } };
}

/** Loads what other devices saved, merges it with this one, and saves the result. `changed`: this device got something new. */
export async function syncNow(a: Access): Promise<{ ok: boolean; changed: boolean; error?: string }> {
  try {
    for (let i = 0; i < 3; i++) {
      const got = await call(a, { op: "load" });
      if (got.status !== 200) return { ok: false, changed: false, error: got.data.error };
      const mine = await here();
      const all = got.data.blob ? merge(mine, await open(a, got.data.blob)) : mine;
      const changed = await put(all, mine);
      const saved = await call(a, { op: "save", blob: await seal(a, all), rev: got.data.rev ?? 0 });
      if (saved.status === 200) { await setKV("sync", { rev: saved.data.rev ?? 0, at: new Date().toISOString() }); return { ok: true, changed }; }
      if (saved.status !== 409) return { ok: false, changed, error: saved.data.error };
    }
    return { ok: false, changed: false };
  } catch (err) {
    console.warn("[agent/sync]", err instanceof Error ? err.name : err);
    return { ok: false, changed: false };
  }
}

export async function forgetStored(a: Access): Promise<boolean> {
  try { return (await call(a, { op: "delete" })).status === 200; } catch { return false; }
}
