// SALON HALA's type: Italiana, thin and tall like the salon's mirrors, for display, and Josefin Sans
// for text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const shDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource/italiana/files/italiana-latin-400-normal.woff2", weight: "400", style: "normal" }], variable: "--sh-display", display: "swap", fallback: ["Didot", "Georgia", "serif"] });
export const shText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/josefin-sans/files/josefin-sans-latin-wght-normal.woff2", weight: "100 700", style: "normal" }], variable: "--sh-text", display: "swap", fallback: ["Futura", "Century Gothic", "sans-serif"] });
