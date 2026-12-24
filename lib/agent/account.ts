// lib/agent/account.ts — server only. A customer's account in the agent: how many AI applications are left, when
// access started and when it ends. Kept in the shared store (Redis) under a hash of the purchase, never with a name,
// a CV or the proof of purchase. Every change is one atomic command, so two tabs can't spend the same application.
//
// Without the shared store each server instance counts alone. That is fine for a test and not for customers, so on
// the live site AI writing stays off until the store is connected (accountsReady).

import { createHash } from "node:crypto";
import { PER_DAY, RETURN_SHARE, VERSIONS } from "@/lib/offer/plans";
import type { Purchase } from "./access";
import { redis, sharedLimits } from "./limits";
import type { AccountView } from "./types";

const KEEP = 800 * 86400; // two years and a bit: long after the longest access
const DAY = 86_400_000;

// A tiny in-memory stand-in with the same commands, used when no store is connected (tests, previews).
const mem = new Map<string, Map<string, string>>();
const H = (k: string) => mem.get(k) ?? (mem.set(k, new Map()), mem.get(k)!);
function memory(cmd: (string | number)[]): unknown {
  const [op, k, ...a] = cmd.map(String);
  const h = H(k);
  switch (op) {
    case "HSETNX": if (h.has(a[0])) return 0; h.set(a[0], a[1]); return 1;
    case "HINCRBY": { const v = Number(h.get(a[0]) ?? 0) + Number(a[1]); h.set(a[0], String(v)); return v; }
    case "HGETALL": return [...h.entries()].flat();
    case "HDEL": return h.delete(a[0]) ? 1 : 0;
    case "HGET": return h.get(a[0]) ?? null;
    case "HSET": for (let i = 0; i + 1 < a.length; i += 2) h.set(a[i], a[i + 1]); return 1;
    case "DEL": return mem.delete(k) ? 1 : 0;
    case "EXPIRE": return 1;
    default: throw new Error(`memory store: ${op}`);
  }
}
const run = (cmds: (string | number)[][]): Promise<unknown[]> => (sharedLimits() ? redis(cmds) : Promise.resolve(cmds.map(memory)));
const toMap = (v: unknown): Record<string, string> => {
  if (!Array.isArray(v)) return (v && typeof v === "object" ? v : {}) as Record<string, string>;
  const out: Record<string, string> = {};
  for (let i = 0; i + 1 < v.length; i += 2) out[String(v[i])] = String(v[i + 1]);
  return out;
};

export const accountsReady = (): boolean => sharedLimits() || process.env.VERCEL_ENV !== "production";

const acct = (p: Purchase) => `zacct:${p.key}`;
const kits = (p: Purchase) => `zkits:${p.key}`;
const today = () => `day:${new Date().toISOString().slice(0, 10)}`;
const jobKey = (id: string) => createHash("sha256").update(id).digest("hex").slice(0, 24);

/** Days on which the AI could not write because of us (a cap, the provider's refusal). Each one is added to every account open on it. */
const DOWN = "zagent:ai-down";
const dayOf = (t: number) => new Date(t).toISOString().slice(0, 10);
const daysFrom = (since: string): string[] => {
  const out: string[] = [];
  for (let t = Date.parse(since); t <= Date.now() && out.length < 400; t += DAY) out.push(dayOf(t));
  return out;
};
/** The AI can't write: today is lost, and so is every day from now until aiBack(), also those on which nobody looks. */
export const noteAiDown = (): Promise<unknown> =>
  run([["HSETNX", DOWN, dayOf(Date.now()), "1"], ["HSETNX", DOWN, "since", dayOf(Date.now())], ["EXPIRE", DOWN, KEEP]]).catch(() => undefined);
/** The day the AI stopped writing, or null while it works. */
export const aiDownSince = async (): Promise<string | null> => {
  const [since] = await run([["HGET", DOWN, "since"]]).catch(() => [null]);
  return typeof since === "string" ? since : null;
};
/** The AI writes again: the days in between are written down and the count stops. */
export async function aiBack(): Promise<void> {
  const since = await aiDownSince();
  if (since) await run([...daysFrom(since).map(d => ["HSETNX", DOWN, d, "1"]), ["HDEL", DOWN, "since"]]).catch(() => undefined);
}
const lostDays = (h: Record<string, string>): string[] => [...new Set([...Object.keys(h).filter(k => k !== "since"), ...(h.since ? daysFrom(h.since) : [])])];

function view(p: Purchase, a: Record<string, string>, down: string[] = []): AccountView {
  const start = Date.parse(a.start ?? "") || p.paidAt;
  let end = start + p.grant.days * DAY;
  for (const d of [...down].sort()) if (Date.parse(d) + DAY > start && Date.parse(d) < end) end += DAY;
  const used = Math.min(Math.max(Number(a.used ?? 0), 0), p.grant.applications);
  return {
    applications: { total: p.grant.applications, used, left: p.grant.applications - used },
    today: { used: Math.min(Math.max(Number(a[today()] ?? 0), 0), PER_DAY), limit: PER_DAY },
    startedAt: new Date(start).toISOString(),
    endsAt: new Date(end).toISOString(),
    active: Date.now() < end,
    coach: p.grant.coach && Date.now() < end,
    versions: VERSIONS,
  };
}

/** The account as it stands. The first call opens it: access runs from that day (from the purchase, without a store). */
export async function openAccount(p: Purchase): Promise<AccountView> {
  const out = await run([
    ["HSETNX", acct(p), "start", new Date(sharedLimits() ? Date.now() : p.paidAt).toISOString()],
    ["EXPIRE", acct(p), KEEP],
    ["HGETALL", acct(p)],
    ["HGETALL", DOWN],
  ]);
  return view(p, toMap(out[2]), lostDays(toMap(out[3])));
}

export type TakeResult = { ok: true; charged: boolean; version: number; account: AccountView } | { ok: false; why: "ended" | "used-up" | "daily"; account: AccountView };

/** Takes what writing one kit costs: an application for the first version of a job, nothing for the next two. */
export async function takeKit(p: Purchase, jobId: string): Promise<TakeResult> {
  const before = await openAccount(p);
  if (!before.active) return { ok: false, why: "ended", account: before };
  const job = jobKey(jobId);
  const [version] = (await run([["HINCRBY", kits(p), job, 1], ["EXPIRE", kits(p), KEEP]])).map(Number);
  if ((version - 1) % VERSIONS !== 0) return { ok: true, charged: false, version, account: before };

  const [used, day] = (await run([["HINCRBY", acct(p), "used", 1], ["HINCRBY", acct(p), today(), 1]])).map(Number);
  const why = used > p.grant.applications ? "used-up" : day > PER_DAY ? "daily" : null;
  if (why) {
    await run([["HINCRBY", acct(p), "used", -1], ["HINCRBY", acct(p), today(), -1], ["HINCRBY", kits(p), job, -1]]);
    return { ok: false, why, account: await openAccount(p) };
  }
  return { ok: true, charged: true, version, account: await openAccount(p) };
}

/** Undoes takeKit when nothing usable was written. */
export async function undoKit(p: Purchase, jobId: string, charged: boolean): Promise<void> {
  await run([
    ["HINCRBY", kits(p), jobKey(jobId), -1],
    ...(charged ? [["HINCRBY", acct(p), "used", -1], ["HINCRBY", acct(p), today(), -1]] : []),
  ]).catch(() => undefined);
}

/** Gives an application back because the job closed before the customer applied. Once per job, up to a fifth of the allowance. */
export async function returnKit(p: Purchase, jobId: string): Promise<{ ok: boolean; account: AccountView }> {
  const job = jobKey(jobId);
  const [k, a] = (await run([["HGETALL", kits(p)], ["HGETALL", acct(p)]])).map(toMap);
  const written = Number(k[job] ?? 0), returned = Number(a.returned ?? 0);
  const most = Math.max(1, Math.ceil(p.grant.applications * RETURN_SHARE));
  if (written < 1 || returned >= most) return { ok: false, account: await openAccount(p) };
  const [first] = (await run([["HSETNX", kits(p), `back:${job}`, "1"]])).map(Number);
  if (first !== 1) return { ok: false, account: await openAccount(p) };
  await run([["HINCRBY", acct(p), "used", -Math.ceil(written / VERSIONS)], ["HINCRBY", acct(p), "returned", 1], ["HDEL", kits(p), job]]);
  return { ok: true, account: await openAccount(p) };
}

// ── The customer's encrypted work (app/api/agent/sync) ───────────────────────

const work = (p: Purchase) => `zwork:${p.key}`;
const WORK_KEEP = 400 * 86400;

export async function storeGet(p: Purchase): Promise<{ blob: string | null; rev: number }> {
  const [blob, rev] = await run([["HGET", work(p), "blob"], ["HGET", work(p), "rev"]]);
  return { blob: typeof blob === "string" ? blob : null, rev: Number(rev ?? 0) };
}

/** Saves the blob when nobody saved since `rev`. The counter moves first, so of two devices saving at once one is told to merge. */
export async function storeSet(p: Purchase, blob: string, rev: number): Promise<{ ok: boolean; rev: number }> {
  const [now] = (await run([["HGET", work(p), "rev"]])).map(Number);
  if ((now || 0) !== rev) return { ok: false, rev: now || 0 };
  const [next] = (await run([["HINCRBY", work(p), "rev", 1]])).map(Number);
  if (next !== rev + 1) return { ok: false, rev: next };
  await run([["HSET", work(p), "blob", blob], ["EXPIRE", work(p), WORK_KEEP]]);
  return { ok: true, rev: next };
}

export const storeDrop = (p: Purchase): Promise<unknown[]> => run([["DEL", work(p)]]);
