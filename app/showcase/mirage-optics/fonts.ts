// MIRAGE OPTICS's type: Unbounded, wide and round like a seventies sunglasses advert, for display, and
// IBM Plex Sans for text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const moDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2", weight: "200 900", style: "normal" }], variable: "--mo-display", display: "swap", fallback: ["Arial Black", "sans-serif"] });
export const moText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2", weight: "100 700", style: "normal" }, { path: "../../../node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-italic.woff2", weight: "100 700", style: "italic" }], variable: "--mo-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
