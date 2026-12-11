// ALIGN's type: Archivo, condensed and heavy like a sports kit, for display, and Hanken Grotesk for text.
// Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const alDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2", weight: "100 900", style: "normal" }], variable: "--al-display", display: "swap", declarations: [{ prop: "font-stretch", value: "62% 125%" }], fallback: ["Arial Narrow", "sans-serif"] });
export const alText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2", weight: "100 900", style: "normal" }], variable: "--al-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
