// NOMAD's type: Archivo at full width for the wide capitals, Instrument Serif for editorial lines and
// Manrope for text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const duDisplay = localFont({
  src: [{ path: "../../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--du-display-face",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  fallback: ["Arial", "sans-serif"],
});
export const duSerif = localFont({
  src: [
    { path: "../../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--du-serif-face",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
export const duSans = localFont({
  src: [{ path: "../../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--du-sans-face",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});
