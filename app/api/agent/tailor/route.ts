// app/api/agent/tailor/route.ts — writes one AI application: a complete kit for one job (tailored CV, cover letter,
// match, gaps, keywords). For customers whose access is open, checked with PayPal or Gumroad. The first version of
// a job takes one application from the package, the next two are free, and a kit that fails costs nothing.
// The CV goes to the AI provider for this one kit, with contact details removed and the candidate's name and web
// links replaced by placeholders, and is not stored by Zenith. The kit is checked before it is returned: every
// bullet must quote the CV, employers and dates must be in it, and unsupported figures or skills are flagged.

import type { NextRequest } from "next/server";
import { AccessError, verifyCached } from "@/lib/agent/access";
import { accountsReady, noteAiDown, openAccount, takeKit, undoKit } from "@/lib/agent/account";
import { AiBudgetError, AiError, aiBlocked, aiConfigured, draftWithRetry, maxCallCost } from "@/lib/agent/claude";
import { pseudonymise } from "@/lib/agent/privacy";
import { aiBudgetAllows, allow, clientIp, giveBackSiteDraft, noteWriter, takeSiteDraft } from "@/lib/agent/limits";
import { fail, ok, readJson, strings, text } from "@/lib/agent/http";
import { redactContacts } from "@/lib/agent/text";
import type { TailorRequest } from "@/lib/agent/types";

export const maxDuration = 180;

export async function POST(req: NextRequest) {
  if (!allow("tailor", clientIp(req.headers), 10, 60_000)) return fail("Too many drafts at once. Wait a minute and try again.", 429);
  if (!aiConfigured() || !accountsReady()) return fail("ai-off");

  const body = await readJson<Record<string, unknown>>(req, 120_000);
  if (!body) return fail("invalid");
  const access = body.access as { kind?: unknown; proof?: unknown } | undefined;
  const kind = access?.kind === "paypal" || access?.kind === "gumroad" ? access.kind : null;
  const proof = text(access?.proof, 64);
  const lang = body.lang === "fr" || body.lang === "ar" ? body.lang : "en";
  const p = (body.profile ?? {}) as Record<string, unknown>;
  const j = (body.job ?? {}) as Record<string, unknown>;
  const cvText = text(body.cvText, 20_000);
  const request: TailorRequest = {
    access: { kind: kind ?? "paypal", proof },
    lang,
    profile: { name: text(p.name, 120), headline: text(p.headline, 200), roles: strings(p.roles, 5, 80), languages: strings(p.languages, 12, 40), skills: strings(p.skills, 40, 60) },
    cvText: redactContacts(cvText),
    job: { title: text(j.title, 200), company: text(j.company, 160), location: text(j.location, 160), description: text(j.description, 12_000), url: text(j.url, 600) },
  };
  const jobId = text(j.id, 300) || request.job.url || `${request.job.title}|${request.job.company}`;
  if (!kind || !proof) return fail("invalid");
  if (cvText.length < 200) return fail("Add your CV text first (at least a few lines).", 400);
  if (!request.job.title || request.job.description.length < 80) return fail("This listing has too little text to tailor to.", 400);

  let v;
  try {
    v = await verifyCached(request.access as { kind: "paypal" | "gumroad"; proof: string });
    if (!v.grant.applications) return fail("not-eligible");
  } catch (err) {
    if (err instanceof AccessError) return fail(err.code);
    return fail("unavailable");
  }

  // The dollar caps, then today's site-wide ceiling, before the customer's own allowance is touched.
  // When the AI is paused on our side, today is added to the customer's access and nothing is taken.
  const paused = async () => { await noteAiDown(); return fail("ai-budget", undefined, { account: await openAccount(v).catch(() => undefined) }); };
  if (await aiBlocked()) return paused();
  await noteWriter(v.key);
  const budgetOk = await aiBudgetAllows(maxCallCost(40_000)).catch(() => null);
  if (budgetOk === null) return fail("unavailable");
  if (!budgetOk) return paused();

  const siteOk = await takeSiteDraft().catch(() => null);
  if (siteOk === null) return fail("unavailable");
  if (!siteOk) return fail("site-limit", 429);

  const credit = await takeKit(v, jobId).catch(() => null);
  if (!credit) { await giveBackSiteDraft(); return fail("unavailable"); }
  if (!credit.ok) { await giveBackSiteDraft(); return fail(credit.why, undefined, { account: credit.account }); }

  // The AI never sees who the candidate is: name and links become placeholders, restored in the draft.
  const pseudo = pseudonymise(request.cvText, request.profile.name);
  const sent: TailorRequest = { ...request, cvText: pseudo.text, profile: { ...request.profile, name: pseudo.name } };

  try {
    const { draft, dropped } = await draftWithRetry(sent, req.headers.get("x-vercel-oidc-token") ?? undefined);
    return ok({ draft: pseudo.restore(draft), account: credit.account, charged: credit.charged, version: credit.version, dropped });
  } catch (err) {
    await undoKit(v, jobId, credit.charged);
    await giveBackSiteDraft();
    if (err instanceof AiBudgetError) return paused();
    const message = err instanceof AiError ? err.message : "The draft could not be written. Try again.";
    if (!(err instanceof AiError)) console.error("[agent/tailor] failed:", err instanceof Error ? err.message : err);
    return fail(message, 502);
  }
}

export async function GET() {
  return fail("Method not allowed.", 405);
}
