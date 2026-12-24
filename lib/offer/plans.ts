// lib/offer/plans.ts — what every package gives in the AI job agent. The pricing page, the comparison table, the
// checkout, the emails, the agent and the server's checks all read these numbers; nothing else states them.
//
// How the numbers were chosen (24 Dec 2026): an active search is about six to eight tailored applications a week,
// which is also about what the job sources can supply (12 searches found 387 open listings, some 20 per role in the
// Gulf). So: 50 in 60 days, 100 in 90 days, 200 in 180 days, and 5 to try with CV Essentials. One application costs
// about US$0.03 of AI, US$0.06 at worst, so a customer who uses everything still leaves the package its margin.
import type { TierKey } from "@/lib/checkout/catalog";
import type { L10n } from "./l10n";

export interface AgentPlan {
  /** AI applications: complete kits (tailored CV, cover letter, match and gaps), one per job. */
  applications: number;
  /** Days the agent stays open, counted from the day the customer first opens it. */
  days: number;
  /** The interview coach, for the same days. */
  coach: boolean;
}

export const PLANS: Record<TierKey, AgentPlan> = {
  foundation: { applications: 5, days: 30, coach: false },
  growth: { applications: 50, days: 60, coach: true },
  executive: { applications: 100, days: 90, coach: true },
  apex: { applications: 200, days: 180, coach: true },
};

/** Single services that open the agent. Pro is also how an ended package is renewed. */
export const SERVICE_PLANS = {
  "pro-30": { applications: 40, days: 30, coach: true },
  "coach-30": { applications: 0, days: 30, coach: true },
} as const satisfies Record<string, AgentPlan>;
export type AgentService = keyof typeof SERVICE_PLANS;

/** The most kits one customer can have written in a day, and the most emails Zenith sends for them in a day. */
export const PER_DAY = 10;
/** Versions of one job's kit that a single application covers. */
export const VERSIONS = 3;
/** Share of the allowance that can come back because a job closed before the customer applied. */
export const RETURN_SHARE = 0.2;

/** Applications a week when the allowance is spread over the whole period. */
export const pace = (p: AgentPlan): number => Math.round(p.applications / (p.days / 7));

// ── The numbers in words ─────────────────────────────────────────────────────

/** Arabic counts: 3 to 10 take the plural, 11 to 99 the accusative, whole hundreds the genitive. */
const ar = (n: number, few: string, many: string, hundred: string) => { const r = n % 100; return r >= 3 && r <= 10 ? few : r >= 11 ? many : hundred; };

export const nApps = (n: number): L10n => ({
  en: `${n} AI application${n === 1 ? "" : "s"}`,
  fr: `${n} candidature${n === 1 ? "" : "s"} IA`,
  ar: `${n} ${ar(n, "طلبات", "طلباً", "طلب")} بالذكاء الاصطناعي`,
});
export const nDays = (n: number): L10n => ({ en: `${n} day${n === 1 ? "" : "s"}`, fr: `${n} jour${n === 1 ? "" : "s"}`, ar: `${n} ${ar(n, "أيام", "يوماً", "يوم")}` });
/** "100 AI applications over 90 days" */
export const appsIn = (p: AgentPlan): L10n => ({
  en: `${nApps(p.applications).en} over ${nDays(p.days).en}`,
  fr: `${nApps(p.applications).fr} sur ${nDays(p.days).fr}`,
  ar: `${nApps(p.applications).ar} خلال ${nDays(p.days).ar}`,
});
