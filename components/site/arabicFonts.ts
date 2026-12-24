// components/site/arabicFonts.ts — in Arabic text, Latin names, prices and addresses are set in the site's own Latin
// fonts. The Arabic files hold Arabic letters only, so without this a browser falls back to Tahoma or Times for the rest.
import type { CSSProperties } from "react";
import { arabic, arabicSerif, sans, serif } from "@/app/fonts";

const own = (f: { style: { fontFamily: string } }) => f.style.fontFamily.split(",")[0];
const ARABIC = {
  "--font-arabic": `${own(arabic)}, ${own(sans)}, Tahoma, Arial, sans-serif`,
  "--font-arabic-serif": `${own(arabicSerif)}, ${own(serif)}, Tahoma, serif`,
} as CSSProperties;

/** For the outermost element of a page. */
export const fontsFor = (lang: string): CSSProperties | undefined => (lang === "ar" ? ARABIC : undefined);
