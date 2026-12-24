// app/api/agent/access/route.ts — checks a purchase (PayPal order or Gumroad license key) with the payment provider
// and returns the customer's account in the agent: applications left, when access ends, the interview coach.
// The first check opens the account, so access runs from the day the customer first uses it.

import type { NextRequest } from "next/server";
import { AccessError, planOf, verifyPurchase } from "@/lib/agent/access";
import { openAccount } from "@/lib/agent/account";
import { allow, clientIp, sendsToday } from "@/lib/agent/limits";
import { fail, ok, readJson, text } from "@/lib/agent/http";

export async function POST(req: NextRequest) {
  if (!allow("access", clientIp(req.headers), 20, 60_000)) return fail("Too many attempts. Wait a minute and try again.", 429);
  const body = await readJson<{ kind?: unknown; proof?: unknown }>(req, 2_000);
  const kind = body?.kind === "paypal" || body?.kind === "gumroad" ? body.kind : null;
  const proof = text(body?.proof, 64);
  if (!kind || !proof) return fail("invalid");

  try {
    const p = await verifyPurchase({ kind, proof });
    const [account, sends] = await Promise.all([openAccount(p), sendsToday(p.key)]);
    return ok({ tier: p.tier, plan: planOf(p), coach: account.coach, ref: p.ref, test: p.test, account, sends, verifiedAt: new Date().toISOString() });
  } catch (err) {
    if (err instanceof AccessError) return fail(err.code);
    console.error("[agent/access] failed:", err instanceof Error ? err.message : err);
    return fail("unavailable");
  }
}

export async function GET() {
  return fail("Method not allowed.", 405);
}
