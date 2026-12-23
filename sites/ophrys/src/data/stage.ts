/**
 * The cast of the opening: which gown stands on the water, and what rises behind it.
 * Sizes are in halves of a gown: a span of 4 is two gowns wide. Angles are in radians; 0 is a wing held flat.
 */
import measured from './stage.json';
import { file } from '../lib/paths';
import type { Look } from './look';

type Direction = Omit<Look, 'wing' | 'gown'> & { wing: string; light?: number };

const directions: Direction[] = [
  { id: 'actias', wing: 'moth', kind: 'wings', span: 3.46, tall: .84, lift: 1.72, hinge: .22, deep: -.9, rest: -.40, curl: -.16, beat: [.10, .75], gain: .92, light: 1.06, tint: [.93, 1, .97], tone: [.55, .80, .68] },
  { id: 'papaver', wing: 'poppy', kind: 'bloom', span: 2.9, tall: .8, lift: 1.5, hinge: .56, deep: -.9, rest: -.22, curl: -.2, beat: [.05, .6], gain: .9, light: 1.1, tone: [.86, .34, .24] },
  { id: 'aurelia', wing: 'jelly', kind: 'bell', span: 2.35, tall: .85, lift: 1.62, hinge: .36, deep: -.8, rest: -.1, curl: -.12, beat: [.04, 1.15], gain: 1, light: 1, tone: [.62, .60, .86] },
  { id: 'malachite', wing: 'stone', kind: 'disc', note: 'A copper stone', span: 2.5, tall: .9, lift: 1.44, hinge: .5, deep: -.9, rest: -.06, curl: 0, beat: [.03, .5], gain: .9, light: 1.1, tone: [.30, .70, .54] },
  { id: 'tyto', wing: 'owl', kind: 'wings', scale: .77, span: 3.85, tall: .74, lift: 2.33, hinge: .54, deep: -.9, rest: -.30, curl: -.2, beat: [.17, 1.05], gain: .82, light: 1.08, tone: [.86, .72, .46] },
];

const cut = measured as Record<string, { w: number; h: number; top?: number; sink?: number; foot?: number[] }>;
const pair = (name: string): [string, string] => [file(`/stage/${name}-s.avif`), file(`/stage/${name}-l.avif`)];

export const looks: Look[] = directions.filter((d) => cut[d.wing] && cut[d.id]).map(({ wing, light, ...d }) => {
  const w = cut[wing]!, g = cut[d.id]!;
  return { ...d, wing: { src: pair(wing), w: w.w, h: w.h }, gown: { src: pair(d.id), depth: file(`/stage/${d.id}-depth.avif`), w: g.w, h: g.h, top: g.top!, sink: g.sink!, foot: g.foot!, gain: light } };
});
