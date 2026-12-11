// TERRAZZO & TEAK's type: Instrument Serif, narrow and editorial, for display, and Instrument Sans for
// text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const tt2Display = localFont({ src: [{ path: "../../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" }, { path: "../../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" }], variable: "--tt2-display", display: "swap", fallback: ["Georgia", "serif"] });
export const tt2Text = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2", weight: "400 700", style: "normal" }], variable: "--tt2-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
