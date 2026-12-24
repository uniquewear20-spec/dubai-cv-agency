// app/api/agent/return/route.ts — gives an application back when the job closed before the customer applied.
// The server decides: once per job, and at most a fifth of the package's applications (lib/offer/plans.ts).

import type { NextRequest } from "next/server";
import { AccessError, verifyCached } from "@/lib/agent/access";
import { returnKit } from "@/lib/agent/account";
import { allow, clientIp } from "@/lib/agent/limits";
import { fail, ok, readJson, text } from "@/lib/agent/http";

export async function POST(req: NextRequest) {
  if (!allow("return", clientIp(req.headers), 10, 60_000)) return fail("Too many attempts. Wait a minute and try again.", 429);
  const body = await readJson<{ access?: { kind?: unknown; proof?: unknown }; jobId?: unknown }>(req, 4_000);
  const kind = body?.access?.kind === "paypal" || body?.access?.kind === "gumroad" ? body.access.kind : null;
  const proof = text(body?.access?.proof, 64), jobId = text(body?.jobId, 300);
  if (!kind || !proof || !jobId) return fail("invalid");
  try {
    const r = await returnKit(await verifyCached({ kind, proof }), jobId);
    return ok({ ok: r.ok, account: r.account });
  } catch (err) {
    if (err instanceof AccessError) return fail(err.code);
    return fail("unavailable");
  }
}

export async function GET() {
  return fail("Method not allowed.", 405);
}
