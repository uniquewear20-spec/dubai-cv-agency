// MEWS 22's type: Marcellus, Roman letters like the ones cut over Mayfair doorways, for headlines,
// and Instrument Sans for text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const mwDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource/marcellus/files/marcellus-latin-400-normal.woff2", weight: "400", style: "normal" }], variable: "--mw-display", display: "swap", fallback: ["Georgia", "serif"] });
export const mwText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2", weight: "400 700", style: "normal" }], variable: "--mw-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
