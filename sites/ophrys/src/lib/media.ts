import manifest from '../data/media.json';
import { file as at } from './paths';

/**
 * Every picture on the site, by id: "malachite/front", "nature/malachite", "world/deep".
 * w, h: size of the largest file. c: its average colour, shown while it loads. s: widths on disk, as AVIF.
 * One WebP copy at the second width is kept for older browsers.
 */
type Shot = { w: number; h: number; c: string; s: number[] };
const shots = manifest as Record<string, Shot>;

export const hasShot = (id: string) => id in shots;
export const shot = (id: string): Shot => shots[id] ?? { w: 1200, h: 1600, c: '#24161a', s: [900] };

const file = (id: string, width: number, type: 'avif' | 'webp') => at(`/media/${id}-${width}.${type}`);
export const srcset = (id: string) => shot(id).s.map((width) => `${file(id, width, 'avif')} ${width}w`).join(', ');
export const fallback = (id: string) => { const { s } = shot(id); return file(id, s[Math.min(1, s.length - 1)], 'webp'); };

/** The file closest to the width asked for, never smaller unless nothing larger exists. */
export const src = (id: string, width = 900) => {
  const { s } = shot(id);
  return file(id, s.find((n) => n >= width) ?? s[s.length - 1], 'avif');
};
