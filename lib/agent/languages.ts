// lib/agent/languages.ts — a language's name as written in English, French or Arabic ("Arabic", "Arabe", "العربية").
const CODE: Record<string, string> = {
  English: "en", French: "fr", Arabic: "ar", Hindi: "hi", Urdu: "ur", Spanish: "es", German: "de", Italian: "it", Portuguese: "pt", Russian: "ru",
  Chinese: "zh", Mandarin: "zh", Cantonese: "yue", Japanese: "ja", Korean: "ko", Turkish: "tr", Persian: "fa", Farsi: "fa", Filipino: "fil", Tagalog: "tl", Bengali: "bn",
  Malayalam: "ml", Tamil: "ta", Telugu: "te", Punjabi: "pa", Nepali: "ne", Sinhala: "si", Swahili: "sw", Dutch: "nl", Polish: "pl", Romanian: "ro",
  Ukrainian: "uk", Greek: "el", Hebrew: "he", Amharic: "am", Indonesian: "id", Malay: "ms", Thai: "th", Vietnamese: "vi", Berber: "ber", Amazigh: "zgh",
  Marathi: "mr", Gujarati: "gu", Kannada: "kn", Pashto: "ps", Somali: "so", Swedish: "sv", Norwegian: "no", Danish: "da", Finnish: "fi", Czech: "cs", Hungarian: "hu", Serbian: "sr", Croatian: "hr", Bulgarian: "bg", Armenian: "hy", Georgian: "ka", Kurdish: "ku",
};
export function langLabel(name: string, lang: "en" | "fr" | "ar"): string {
  if (lang === "en" || !CODE[name]) return name;
  try {
    const s = new Intl.DisplayNames([lang], { type: "language" }).of(CODE[name]) ?? name;
    return s === CODE[name] ? name : s.charAt(0).toLocaleUpperCase(lang) + s.slice(1);
  } catch {
    return name;
  }
}
