// One clock for the film: seven chapters, one camera, no cut. Times are in film units; one unit
// is UNIT screens of scrolling. The chapters, the timecode and the progress line all read it.

import { CHAPTERS as CH, OPENING } from "@/lib/showcase/villa-eclat";

/** Screens of scrolling per unit. */
export const UNIT = 0.95;

/** Where each scene starts, in units from the top of the page. */
export const SCENE_AT = OPENING.reduce<number[]>((a, _s, i) => (a.push(i ? a[i - 1] + OPENING[i - 1].len : 0), a), []);
/** The film's whole length. */
export const HERO_LEN = SCENE_AT[SCENE_AT.length - 1] + OPENING[OPENING.length - 1].len;
export const TOTAL = HERO_LEN;

const startOf = (c: (typeof CH)[number]) => {
  const i = OPENING.findIndex((s) => s.clip === c.scene);
  return SCENE_AT[i] + c.u * OPENING[i].len;
};
/** The chapters with their start and end on the clock (each runs until the next begins). */
export const CHAPTERS = CH.map((c, i) => ({ ...c, at: startOf(c), end: i + 1 < CH.length ? startOf(CH[i + 1]) : HERO_LEN }));

export const chapterAt = (t: number) => {
  let k = 0;
  CHAPTERS.forEach((c, i) => { if (t >= c.at - 0.001) k = i; });
  return k;
};
export const timecode = (t: number) => {
  const sec = Math.max(0, t) * 2.6, f = Math.floor((sec % 1) * 24), s = Math.floor(sec) % 60, m = Math.floor(sec / 60);
  return `00:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
};

// Where the film sits on the page, kept up to date as it measures itself.
const at = { top: 0, span: 1 };
export const placeHero = (top: number, span: number) => { at.top = top; at.span = span; };

/** Scrolls the page to a moment `t` of the film. */
export function goTo(t: number) {
  const top = at.top + (Math.max(0, Math.min(HERO_LEN, t)) / HERO_LEN) * at.span;
  window.scrollTo({ top: Math.round(top) + 2, behavior: "auto" });
}
