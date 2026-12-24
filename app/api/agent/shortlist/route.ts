// app/api/agent/shortlist/route.ts — the AI reads the customer's best matches against the CV and says which to apply
// to first, with a reason for each. For customers whose access is open; it doesn't use an application. At most five
// readings a day for each customer, twelve listings each. The CV goes without contact details, name or links.

import type { NextRequest } from "next/server";
import { AccessError, verifyCached } from "@/lib/agent/access";
import { accountsReady, openAccount } from "@/lib/agent/account";
import { AiBudgetError, AiError, aiBlocked, aiConfigured, shortlist } from "@/lib/agent/claude";
import { pseudonymise } from "@/lib/agent/privacy";
import { allow, clientIp, giveBackDaily, takeDaily } from "@/lib/agent/limits";
import { fail, ok, readJson, text } from "@/lib/agent/http";
import { redactContacts } from "@/lib/agent/text";

export const maxDuration = 90;
const MOST = 12, PER_DAY = 5;

export async function POST(req: NextRequest) {
  if (!allow("shortlist", clientIp(req.headers), 5, 60_000)) return fail("Too many requests. Wait a minute and try again.", 429);
  if (!aiConfigured() || !accountsReady()) return fail("ai-off");
  const body = await readJson<Record<string, unknown>>(req, 160_000);
  const access = body?.access as { kind?: unknown; proof?: unknown } | undefined;
  const kind = access?.kind === "paypal" || access?.kind === "gumroad" ? access.kind : null;
  const proof = text(access?.proof, 64), cvText = text(body?.cvText, 20_000), name = text(body?.name, 120);
  const lang = body?.lang === "fr" || body?.lang === "ar" ? body.lang : "en";
  const jobs = (Array.isArray(body?.jobs) ? (body.jobs as Record<string, unknown>[]) : []).slice(0, MOST).map(j => ({
    id: text(j?.id, 300), title: text(j?.title, 200), company: text(j?.company, 160), location: text(j?.location, 160), description: text(j?.description, 4000),
  })).filter(j => j.id && j.title);
  if (!kind || !proof || cvText.length < 200 || !jobs.length) return fail("invalid");

  let taken = "";
  try {
    const p = await verifyCached({ kind, proof });
    if (!p.grant.applications) return fail("not-eligible");
    if (!(await openAccount(p)).active) return fail("ended");
    if (await aiBlocked()) return fail("ai-budget");
    if (!(await takeDaily(`shortlist:${p.key}`, PER_DAY))) return fail("daily-readings", 429);
    taken = `shortlist:${p.key}`;
    const cv = pseudonymise(redactContacts(cvText), name).text;
    const out = await shortlist(cv, lang, jobs, req.headers.get("x-vercel-oidc-token") ?? undefined);
    return ok({ verdicts: out.map(v => ({ id: jobs[v.n - 1].id, verdict: v.verdict, reason: v.reason })) });
  } catch (err) {
    if (taken) await giveBackDaily(taken); // a reading that came to nothing doesn't count
    if (err instanceof AccessError) return fail(err.code);
    if (err instanceof AiBudgetError) return fail("ai-budget");
    if (err instanceof AiError) return fail(err.message, 502);
    console.error("[agent/shortlist] failed:", err instanceof Error ? err.message : err);
    return fail("unavailable");
  }
}

export async function GET() {
  return fail("Method not allowed.", 405);
}
