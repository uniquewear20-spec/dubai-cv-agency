// LANTERN CAPITAL's type: Newsreader, a reading serif with an italic for display, and Figtree for text.
// Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const lcDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2", weight: "200 800", style: "normal" }, { path: "../../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2", weight: "200 800", style: "italic" }], variable: "--lc-display", display: "swap", fallback: ["Georgia", "serif"] });
export const lcText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2", weight: "300 900", style: "normal" }], variable: "--lc-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
