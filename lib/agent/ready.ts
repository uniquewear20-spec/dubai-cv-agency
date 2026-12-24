// lib/agent/ready.ts — server only. Whether AI applications can be written right now, for every page that sells or shows
// them. The last real answer or refusal decides; when nobody has used the AI for a while, it is asked for one word.
// While it is down the days are noted, and each one is added to every account open on it (lib/agent/account.ts).

import type { AiState } from "@/lib/offer/aiNote";
import { accountsReady, aiBack, aiDownSince, noteAiDown } from "./account";
import { aiAnswered, aiBlocked, aiConfigured, aiFreeExhausted, aiKnown, checkAi, maxCallCost } from "./claude";
import { aiBudgetAllows } from "./limits";

const down = async (): Promise<AiState> => { await noteAiDown(); return (await aiKnown()) ? "paused" : "soon"; };

/** `identity`: the visitor's request carries the token Vercel's AI Gateway wants (x-vercel-oidc-token). */
export async function aiState(identity?: string): Promise<AiState> {
  if (!aiConfigured() || !accountsReady()) return down();
  if (await aiBlocked() || await aiFreeExhausted() || !(await aiBudgetAllows(maxCallCost(40_000)).catch(() => true))) return down();
  if (!(await aiAnswered())) {
    const check = await checkAi(identity, "ready");
    // A hiccup isn't an outage once the AI is known to work: it counts when the provider refuses us.
    if (!check.ok && (check.problem === "owner" || !(await aiKnown()))) return down();
  }
  await aiBack();
  return "ok";
}

/** The same without asking the AI, where there is no visitor's request to take a token from (emails, webhooks). */
export const aiStateSeen = async (): Promise<AiState> => (!(await aiDownSince()) ? "ok" : (await aiKnown()) ? "paused" : "soon");
