// app/api/agent/sync/route.ts — keeps a customer's work on all their devices. The browser encrypts it first
// (lib/agent/sync.ts, AES-GCM with a key made from the order number or license key), so what is stored here is
// unreadable without the proof of purchase, which is never stored. Kept for 400 days after the last change.
//   POST {access, op:"load"}                     → {blob, rev} or {blob:null}
//   POST {access, op:"save", blob, rev}          → {rev}, or 409 {rev} when another device saved in between
//   POST {access, op:"delete"}                   → {ok:true}

import type { NextRequest } from "next/server";
import { AccessError, verifyCached } from "@/lib/agent/access";
import { accountsReady, storeGet, storeSet, storeDrop } from "@/lib/agent/account";
import { allow, clientIp } from "@/lib/agent/limits";
import { fail, ok, readJson, text } from "@/lib/agent/http";

const MOST = 900_000; // characters: about 650 KB of work before encryption

export async function POST(req: NextRequest) {
  if (!allow("sync", clientIp(req.headers), 40, 60_000)) return fail("Too many requests. Wait a minute and try again.", 429);
  if (!accountsReady()) return fail("not-configured");
  const body = await readJson<{ access?: { kind?: unknown; proof?: unknown }; op?: unknown; blob?: unknown; rev?: unknown }>(req, MOST + 2_000);
  const kind = body?.access?.kind === "paypal" || body?.access?.kind === "gumroad" ? body.access.kind : null;
  const proof = text(body?.access?.proof, 64);
  if (!body || !kind || !proof) return fail("invalid");
  try {
    const p = await verifyCached({ kind, proof });
    if (body.op === "load") return ok(await storeGet(p));
    if (body.op === "delete") { await storeDrop(p); return ok({ ok: true }); }
    if (body.op === "save" && typeof body.blob === "string" && body.blob.length <= MOST && /^[A-Za-z0-9+/=.]+$/.test(body.blob)) {
      const r = await storeSet(p, body.blob, Number(body.rev) || 0);
      return r.ok ? ok({ rev: r.rev }) : fail("newer", 409, { rev: r.rev });
    }
    return fail("invalid");
  } catch (err) {
    if (err instanceof AccessError) return fail(err.code);
    console.error("[agent/sync] failed:", err instanceof Error ? err.message : err);
    return fail("unavailable");
  }
}

export async function GET() {
  return fail("Method not allowed.", 405);
}
