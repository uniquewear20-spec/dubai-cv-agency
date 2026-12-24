// app/api/agent/status/route.ts — what the agent can do on this server right now. No secrets:
// only whether each dependency is configured, so the interface never offers what isn't live.

import { aiConfigured, aiModel, aiProvider, checkAi } from "@/lib/agent/claude";
import { accountsReady } from "@/lib/agent/account";
import { checkStore, sharedLimits } from "@/lib/agent/limits";
import { aiState } from "@/lib/agent/ready";
import { SOURCE_META, sourceConfigured } from "@/lib/agent/sources";
import { checkEmail, emailConfigured } from "@/lib/email";
import { ok } from "@/lib/agent/http";
import type { AgentStatus } from "@/lib/agent/types";

export const dynamic = "force-dynamic";

// GET /api/agent/status/?check=email also asks the email service or mailbox whether it would send (nothing is sent).
// The result is cached for 15 minutes per server instance.
// GET /api/agent/status/?check=store writes, reads and deletes one value in the shared store.
// GET /api/agent/status/?check=ai asks the writing model for one word and reports whether it answered (24 a day).
export async function GET(req: Request) {
  const check = new URL(req.url).searchParams.get("check"), token = req.headers.get("x-vercel-oidc-token") ?? undefined;
  const aiCheck = check === "ai" ? await checkAi(token) : null;
  const state = await aiState(token);
  const status: AgentStatus = {
    // On the live site only with the shared store: without it nobody's allowance could be enforced.
    ai: aiConfigured() && accountsReady(),
    // On, but a spending cap is reached or the provider refuses: the AI waits, everything else works.
    aiPaused: aiConfigured() && state !== "ok",
    aiState: state,
    aiProvider: aiProvider(),
    model: aiConfigured() ? aiModel() : null,
    limits: sharedLimits() ? "shared" : "per-instance",
    email: emailConfigured(),
    sync: accountsReady(),
    sources: SOURCE_META.map(m => ({ id: m.id, name: m.name, configured: sourceConfigured(m) })),
  };
  return ok({ ...status, ...(aiCheck ? { aiCheck } : {}), ...(check === "email" ? { emailCheck: await checkEmail() } : {}), ...(check === "store" ? { storeCheck: await checkStore() } : {}) });
}
