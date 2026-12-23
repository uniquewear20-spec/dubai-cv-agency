// VILLA ÉCLAT's type: Poiret One, a thin geometric Art Deco face from the 1920s poster tradition,
// for every word on the site. The wordmark itself is drawn in triple gold lines (Hero.tsx).
// Self-hosted, SIL Open Font License.
import localFont from "next/font/local";

export const veDeco = localFont({
  src: [{ path: "../../../node_modules/@fontsource/poiret-one/files/poiret-one-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--ve-deco",
  display: "swap",
  fallback: ["Futura", "Century Gothic", "sans-serif"],
});

// The page now speaks in the register of a landmark-tower site: a serif for every statement
// (Instrument Serif) and a quiet sans for body and labels (Tenor Sans). Self-hosted, SIL OFL.
export const veSerif = localFont({
  src: [
    { path: "../../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--ve-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
export const veSans = localFont({
  src: [{ path: "../../../node_modules/@fontsource/tenor-sans/files/tenor-sans-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--ve-sans",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});
