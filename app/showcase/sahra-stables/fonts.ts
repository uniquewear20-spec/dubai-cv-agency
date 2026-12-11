// SAHRA STABLES's type: Young Serif, sturdy like the rammed-earth walls, for display, and Readex Pro for
// text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const ssDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource/young-serif/files/young-serif-latin-400-normal.woff2", weight: "400", style: "normal" }], variable: "--ss-display", display: "swap", fallback: ["Georgia", "serif"] });
export const ssText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/readex-pro/files/readex-pro-latin-wght-normal.woff2", weight: "160 700", style: "normal" }], variable: "--ss-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
