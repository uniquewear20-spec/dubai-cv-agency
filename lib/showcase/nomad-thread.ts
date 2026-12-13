import type { Mark } from "./nomad";

/**
 * The thread a mark is stitched in on a photograph: a muted sand on dark cloth, a deep brown on light cloth, and a
 * touch under full strength so the cloth's own light and weave come through the stitches.
 */
export const stitched = (m: Mark): Mark =>
  m.tone === "ink" ? { ...m, thread: m.thread ?? "#3f2c1e", alpha: m.alpha ?? 0.92 } : { ...m, thread: m.thread ?? "#cbbb98", alpha: m.alpha ?? 0.9 };
