// THE TIDE TABLE's type: Big Shoulders Display, condensed like harbour signage, for headlines, and
// Figtree for text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const ttDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2", weight: "100 900", style: "normal" }], variable: "--tt-display", display: "swap", fallback: ["Arial Narrow", "sans-serif"] });
export const ttText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2", weight: "300 900", style: "normal" }], variable: "--tt-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
