// lib/offer/aiNote.ts — what customers read while AI applications can't be written: before they open for the first time
// ("soon"), or while the provider refuses us ("paused"). The server decides which (lib/agent/ready.ts).
import { L, type L10n } from "./l10n";

export type AiState = "ok" | "soon" | "paused";

/** "pack": beside the packages, whose documents don't depend on the AI. "tool": beside the agent itself. */
export const AI_NOTE: Record<"pack" | "tool", Record<Exclude<AiState, "ok">, L10n>> = {
  pack: {
    soon: L("The AI applications open soon. We start on your documents straight away, and none of your days in the agent count until then.",
      "Les candidatures IA ouvrent bientôt. Nous commençons vos documents tout de suite, et aucun de vos jours d'accès à l'agent ne compte d'ici là.",
      "تفتح الطلبات بالذكاء الاصطناعي قريباً. نبدأ بمستنداتك فوراً، ولا يُحتسب أي يوم من أيامك في الوكيل حتى ذلك الحين."),
    paused: L("AI applications are paused right now. We start on your documents straight away, and none of your days in the agent count until they are back.",
      "Les candidatures IA sont en pause. Nous commençons vos documents tout de suite, et aucun de vos jours d'accès à l'agent ne compte jusqu'à leur reprise.",
      "الطلبات بالذكاء الاصطناعي متوقفة مؤقتاً. نبدأ بمستنداتك فوراً، ولا يُحتسب أي يوم من أيامك في الوكيل حتى تعود."),
  },
  tool: {
    soon: L("The AI applications open soon. Finding, ranking and tracking jobs already works, for free.",
      "Les candidatures IA ouvrent bientôt. La recherche, le classement et le suivi des offres fonctionnent déjà, gratuitement.",
      "تفتح الطلبات بالذكاء الاصطناعي قريباً. أما البحث عن الوظائف وترتيبها ومتابعتها فتعمل الآن مجاناً."),
    paused: L("AI applications are paused right now. Finding, ranking and tracking jobs works as usual.",
      "Les candidatures IA sont en pause. La recherche, le classement et le suivi des offres fonctionnent normalement.",
      "الطلبات بالذكاء الاصطناعي متوقفة مؤقتاً. أما البحث عن الوظائف وترتيبها ومتابعتها فتعمل كالمعتاد."),
  },
};
