// NOMAD's type: Mona Sans, one variable family used at two widths (wide for headings, normal for text).
// Self-hosted, SIL Open Font License (see type/OFL.txt).
import localFont from "next/font/local";

export const nmFace = localFont({
  src: "./type/mona-sans-latin.woff2",
  weight: "200 900",
  style: "normal",
  variable: "--nm-face",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});
