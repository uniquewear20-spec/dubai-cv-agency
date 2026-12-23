// CLOUDLINE's type: Archivo at its widest for headlines and Newsreader for text. Self-hosted, SIL Open
// Font License.
import localFont from "next/font/local";

export const clWide = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2", weight: "100 900", style: "normal" }], variable: "--cl-wide", display: "swap", declarations: [{ prop: "font-stretch", value: "62% 125%" }], fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
export const clText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2", weight: "200 800", style: "normal" }, { path: "../../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2", weight: "200 800", style: "italic" }], variable: "--cl-text", display: "swap", fallback: ["Georgia", "serif"] });
