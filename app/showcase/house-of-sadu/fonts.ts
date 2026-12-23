// HOUSE OF SADU's type: Oranienbaum, tall and narrow like an abaya in the wind, for headlines, and
// Manrope for text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const hsDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource/oranienbaum/files/oranienbaum-latin-400-normal.woff2", weight: "400", style: "normal" }], variable: "--hs-display", display: "swap", fallback: ["Didot", "Georgia", "serif"] });
export const hsText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", weight: "200 800", style: "normal" }], variable: "--hs-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
