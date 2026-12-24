// lib/offer/l10n.ts — a small helper for text in the site's three languages.
import type { L10n, Lang } from "@/lib/site";

export type { L10n, Lang };
/** English, French, Arabic. */
export const L = (en: string, fr: string, ar: string): L10n => ({ en, fr, ar });
/** The text in one language, with {name} replaced from `vars`. */
export const say = (v: L10n, l: Lang, vars?: Record<string, string | number>): string => {
  const s = v[l] ?? v.en;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
};
