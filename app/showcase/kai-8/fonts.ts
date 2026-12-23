// KAI 8's type: Gloock for headlines (sharp wedge serifs, like a knife stroke) and Hanken Grotesk for
// text. Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const k8Display = localFont({ src: [{ path: "../../../node_modules/@fontsource/gloock/files/gloock-latin-400-normal.woff2", weight: "400", style: "normal" }], variable: "--k8-display", display: "swap", fallback: ["Georgia", "serif"] });
export const k8Text = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2", weight: "100 900", style: "normal" }], variable: "--k8-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
