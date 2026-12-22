// What CLOUDLINE's five villa pages add to the plots: how each villa sits on the ridge, and the numbers that follow from
// its height. The villas are invented; the horizon, the sunrise and the shadows are worked out from real geometry.
import { sunAt, sunDay } from "@/components/showcase/kit/sun";
import type { Plot } from "./cloudline";

export const LAT = 25.96, LON = 56.17, TZ = 4;
type P = [number, number];
/** `turn` is the compass direction the pool terrace faces. */
export const MORE: Record<string, { turn: number; line: string; land: string; days: string }> = {
  A: { turn: 225, line: "The ridge ends here, and the villa carries on for another six metres.", land: "A spur of bare rock with a drop on three sides. The only neighbour is the weather.", days: "Breakfast in the kitchen, which faces the sunrise. Supper on the terrace, which faces the sunset." },
  B: { turn: 270, line: "The warmest garden on the mountain, because the ridge takes the wind.", land: "A dip between two shoulders of rock, wide enough for a walled garden and a level lawn.", days: "Shade until ten in the morning, then sun on the terrace until it drops into the Gulf." },
  C: { turn: 95, line: "Built around four junipers that were here before the road.", land: "An open east slope. The trees stand between the villa and the lane, so nobody looks in.", days: "First light on the pool. By four in the afternoon the terrace is cool and in shade." },
  D: { turn: 40, line: "Smaller, quieter, and at the end of the lane.", land: "A natural step in the rock with the valley on one side and the mountain at its back.", days: "Morning sun, and an afternoon in the shadow of the summit. The one to choose for August." },
  E: { turn: 180, line: "Stand in the middle of the roof and turn around. That is the view.", land: "The top of the ridge, levelled only where the villa stands.", days: "Sun from the first minute to the last. The wind comes too, so the terrace has a glass screen." },
};
/** How far you can see to the sea horizon from a height in metres: the square root of the height, times 3.57 km. */
export const horizon = (h: number) => Math.round(3.57 * Math.sqrt(h));
/** How far below level that horizon lies, in degrees, which is why the sun arrives early up here. */
export const dip = (h: number) => (1.76 * Math.sqrt(h)) / 60;
export function early(n: number, h: number) {
  const low = sunDay(n, LAT, LON, TZ), high = sunDay(n, LAT, LON, TZ, dip(h));
  return { up: high.up, down: high.down, gain: low.up - high.up };
}

/* the villa as three simple blocks, in metres, with the terrace side along +y: used for the shadow study */
type Block = { box: [number, number, number, number]; h: number };
export const BLOCKS: Block[] = [{ box: [-13, -8, 13, 4], h: 3.6 }, { box: [-9, -6, 15, 3], h: 7.2 }, { box: [-15, -9, -9, -3], h: 4.4 }];
export const POOL: [number, number, number, number] = [-9, 8.5, 11, 12.5];
export const DECK: [number, number, number, number] = [-12, 4, 13, 14];
export const corners = ([a, b, c, d]: [number, number, number, number]): P[] => [[a, b], [c, b], [c, d], [a, d]];
/** From the villa's own axes to the map: x to the east, y to the south. */
export const place = (turn: number) => ([x, y]: P): P => { const t = ((turn - 180) * Math.PI) / 180; return [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]; };
export function hull(pts: P[]): P[] {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (l: P[]) => { const o: P[] = []; for (const p of l) { while (o.length > 1 && (o[o.length - 1][0] - o[o.length - 2][0]) * (p[1] - o[o.length - 2][1]) - (o[o.length - 1][1] - o[o.length - 2][1]) * (p[0] - o[o.length - 2][0]) <= 0) o.pop(); o.push(p); } o.pop(); return o; };
  return [...half(s), ...half(s.reverse())];
}
export const within = ([x, y]: P, p: P[]) => p.reduce((c, [a, b], i) => { const [e, f] = p[(i + p.length - 1) % p.length]; return b > y !== f > y && x < ((e - a) * (y - b)) / (f - b) + a ? !c : c; }, false);
export function shadows(turn: number, alt: number, az: number): P[][] {
  if (alt <= 0.4) return [];
  const t = place(turn), k = 1 / Math.tan((alt * Math.PI) / 180), a = (az * Math.PI) / 180;
  return BLOCKS.map((b) => { const len = Math.min(140, b.h * k), dx = -Math.sin(a) * len, dy = Math.cos(a) * len; const c = corners(b.box).map(t); return hull([...c, ...c.map(([x, y]): P => [x + dx, y + dy])]); });
}
/** Minutes of direct sun on the middle of the pool, from sunrise to sunset. */
export function poolSun(turn: number, n: number, h: number) {
  const d = early(n, h), c = place(turn)([(POOL[0] + POOL[2]) / 2, (POOL[1] + POOL[3]) / 2]);
  let sum = 0;
  for (let m = d.up; m < d.down; m += 5) { const s = sunAt(n, m, LAT, LON, TZ); if (s.alt > 0.5 && !shadows(turn, s.alt, s.az).some((p) => within(c, p))) sum += 5; }
  return sum;
}
export const scale = (p: Plot, area: number) => Math.round((area * p.built) / 820);
