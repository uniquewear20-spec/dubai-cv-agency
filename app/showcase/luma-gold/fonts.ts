// LUMA GOLD's type: Bodoni Moda, often in italic, for headlines and Outfit for text. Self-hosted, SIL
// Open Font License.
import localFont from "next/font/local";

export const lgDisplay = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2", weight: "400 900", style: "normal" }, { path: "../../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-italic.woff2", weight: "400 900", style: "italic" }], variable: "--lg-display", display: "swap", fallback: ["Didot", "Georgia", "serif"] });
export const lgText = localFont({ src: [{ path: "../../../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2", weight: "100 900", style: "normal" }], variable: "--lg-text", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
