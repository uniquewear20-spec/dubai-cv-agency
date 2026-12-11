// SEVEN KNOTS's type: Alexandria, broad and geometric like hull lettering, for display, and Newsreader
// for text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const skDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/alexandria/files/alexandria-latin-wght-normal.woff2", weight: "100 900", style: "normal" }], variable: "--sk-display", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
export const skText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2", weight: "200 800", style: "normal" }, { path: "../../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2", weight: "200 800", style: "italic" }], variable: "--sk-text", display: "swap", fallback: ["Georgia", "serif"] });
