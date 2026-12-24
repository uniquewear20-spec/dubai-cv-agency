// lib/agent/interview/spoken.ts — browser and server. How a line is said rather than written: abbreviations,
// amounts and percentages in words. The captions keep the written form.

import type { IvLang } from "./types";

// ── Arabic numbers in words (the voice misreads digits in Arabic) ─────────────
const AR1 = ["صفر", "واحد", "اثنين", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثني عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
const AR10 = ["", "", "عشرين", "ثلاثين", "أربعين", "خمسين", "ستين", "سبعين", "ثمانين", "تسعين"];
const AR100 = ["", "مئة", "مئتين", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"];
export function arabicNumber(n: number): string {
  if (!Number.isFinite(n) || n < 0 || n >= 1e9) return String(n);
  if (n < 20) return AR1[n];
  if (n < 100) return n % 10 ? `${AR1[n % 10]} و${AR10[Math.floor(n / 10)]}` : AR10[n / 10];
  if (n < 1000) return n % 100 ? `${AR100[Math.floor(n / 100)]} و${arabicNumber(n % 100)}` : AR100[n / 100];
  const unit = (k: number, one: string, two: string, few: string) => (k === 1 ? one : k === 2 ? two : k <= 10 ? `${arabicNumber(k)} ${few}` : `${arabicNumber(k)} ${one}`);
  const [base, one, two, few] = n < 1e6 ? [1000, "ألف", "ألفين", "آلاف"] as const : [1e6, "مليون", "مليونين", "ملايين"] as const;
  const k = Math.floor(n / base), rest = n % base;
  return `${unit(k, one, two, few)}${rest ? ` و${arabicNumber(rest)}` : ""}`;
}

const digits = (s: string) => s.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/(\d)[\s\u00a0\u202f,٬](?=\d{3}(?!\d))/g, "$1");

/** Shortened words that would be spelled out or misread. */
const SHORT: Record<IvLang, [RegExp, string][]> = {
  en: [[/\bF\s?&\s?B\b/g, "F and B"], [/\bP\s?&\s?L\b/g, "P and L"], [/\bB\.?O\.?H\b/g, "back of house"], [/\bF\.?O\.?H\b/g, "front of house"], [/\bHACCP\b/gi, "hassap"], [/\bvs\.?(?=\s)/gi, "versus"], [/\be\.g\.,?/gi, "for example"], [/\bi\.e\.,?/gi, "that is"], [/\betc\./gi, "and so on"], [/\s&\s/g, " and "], [/\bCV\b/g, "C V"], [/\bHR\b/g, "H R"]],
  fr: [[/\bF\s?&\s?B\b/g, "F and B"], [/\bP\s?&\s?L\b/g, "P and L"], [/\bHACCP\b/gi, "assap"], [/\bRH\b/g, "R H"], [/\s&\s/g, " et "], [/\bCA\b/g, "chiffre d'affaires"], [/\betc\./gi, "et cetera"], [/\bn°\s?/gi, "numéro "]],
  ar: [[/\bF\s?&\s?B\b/g, "F and B"], [/\bP\s?&\s?L\b/g, "P and L"], [/\bHACCP\b/gi, "هاسَب"], [/\bCV\b/g, "C V"], [/\s&\s/g, " و"]],
};
const MONEY: Record<IvLang, Record<string, string>> = {
  en: { AED: "dirhams", SAR: "riyals", QAR: "riyals", USD: "dollars", $: "dollars", "€": "euros", EUR: "euros", "£": "pounds", GBP: "pounds", MAD: "dirhams" },
  fr: { AED: "dirhams", SAR: "riyals", QAR: "riyals", USD: "dollars", $: "dollars", "€": "euros", EUR: "euros", "£": "livres", GBP: "livres", MAD: "dirhams" },
  ar: { AED: "درهم", SAR: "ريال", QAR: "ريال", USD: "دولار", $: "دولار", "€": "يورو", EUR: "يورو", "£": "جنيه", GBP: "جنيه", MAD: "درهم" },
};
const PERCENT: Record<IvLang, string> = { en: " percent", fr: " pour cent", ar: " في المئة" };
const POINT: Record<IvLang, string> = { en: ".", fr: " virgule ", ar: " فاصلة " };

export function spoken(text: string, lang: IvLang): string {
  let t = digits(text).replace(/[“”«»"]/g, "").replace(/\s*…\s*/g, "… ");
  const cur = "AED|SAR|QAR|USD|EUR|GBP|MAD|[$€£]";
  t = t.replace(new RegExp(`(?<![A-Za-z])(${cur})\\s?(\\d[\\d.,]*\\d|\\d)(\\s?(?:k|m|K|M|million|millions|billion|مليون|ألف))?(?![A-Za-z])`, "g"), (_, c: string, n: string, big?: string) => `${n}${big ?? ""} ${MONEY[lang][c]}`)
    .replace(new RegExp(`(\\d)\\s?(${cur})(?![A-Za-z])`, "g"), (_, n: string, c: string) => `${n} ${MONEY[lang][c]}`)
    .replace(/(\d)\s?k\b/gi, lang === "fr" ? "$1 mille" : lang === "ar" ? "$1 ألف" : "$1 thousand")
    .replace(/(\d)\s?m\b/gi, lang === "ar" ? "$1 مليون" : "$1 million")
    .replace(/(\d)\s?[%٪]/g, `$1${PERCENT[lang]}`);
  if (lang !== "en") t = t.replace(/(\d)[.,](\d)/g, `$1${POINT[lang]}$2`);
  if (lang === "ar") t = t.replace(/\d+/g, d => arabicNumber(Number(d)));
  for (const [re, to] of SHORT[lang]) t = t.replace(re, to);
  return t.replace(/\s*[–—]\s*/g, ", ").replace(/\s+/g, " ").trim();
}
