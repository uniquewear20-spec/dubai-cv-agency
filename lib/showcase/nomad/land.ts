// Takes the desert crest apart for the opening scene: the land without its sky, and the caravan on its own, so the light
// can change behind them and the camels can walk. Pure pixel code, run while the site is built.
import type { Raster } from "./press";

export type LandOptions = {
  /** points on the crest line, in fractions of the picture, left to right */
  crest: [number, number][];
  /** where the caravan stands: x from, y from, width, height, in fractions */
  walkers: [number, number, number, number];
};
export type Plate = { data: Uint8ClampedArray; w: number; h: number; box: [number, number, number, number] };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const step = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
/** least squares for y = Σ k·basis, small systems only */
function solve(rows: number[][], y: number[]): number[] {
  const n = rows[0].length;
  const A = Array.from({ length: n }, () => new Array(n + 1).fill(0));
  rows.forEach((r, i) => {
    for (let a = 0; a < n; a++) {
      for (let b = 0; b < n; b++) A[a][b] += r[a] * r[b];
      A[a][n] += r[a] * y[i];
    }
  });
  for (let a = 0; a < n; a++) {
    let best = a;
    for (let b = a + 1; b < n; b++) if (Math.abs(A[b][a]) > Math.abs(A[best][a])) best = b;
    [A[a], A[best]] = [A[best], A[a]];
    for (let b = 0; b < n; b++) {
      if (b === a) continue;
      const f = A[b][a] / A[a][a];
      for (let c = a; c <= n; c++) A[b][c] -= f * A[a][c];
    }
  }
  return A.map((r, i) => r[n] / r[i]);
}

export function cutLand(img: Raster, o: LandOptions): { land: Plate; walkers: Plate; crest: number[] } {
  const { data, w, h, ch } = img;
  const px = (x: number, y: number, c: number) => data[(y * w + x) * ch + c];
  const guide = (x: number) => {
    const u = x / w;
    const p = o.crest;
    let i = 0;
    while (i < p.length - 2 && u > p[i + 1][0]) i++;
    const t = (u - p[i][0]) / (p[i + 1][0] - p[i][0]);
    return (p[i][1] + (p[i + 1][1] - p[i][1]) * t) * h;
  };
  const [wx, wy, ww, wh] = o.walkers;
  const L = Math.round(wx * w);
  const R = Math.round((wx + ww) * w);
  const T = Math.round(wy * h);
  const B = Math.round((wy + wh) * h);

  // the sky near the crest, as a smooth surface fitted beside and above the caravan
  const basis = (x: number, y: number) => {
    const u = x / w - 0.5;
    const v = y / h - 0.65;
    return [1, u, v, u * v, u * u, v * v, u * u * u, u * u * v];
  };
  const rows: number[][] = [];
  const vals: number[][] = [[], [], []];
  for (let x = 4; x < w; x += Math.round(w / 90))
    for (let y = Math.round(guide(x) - 0.14 * h); y < guide(x) - 0.012 * h; y += Math.round(h / 160)) {
      if (y < 0 || (x > L - 8 && x < R + 8 && y > T - 6)) continue;
      rows.push(basis(x, y));
      for (let c = 0; c < 3; c++) vals[c].push(px(x, y, c));
    }
  const fit = vals.map((v) => solve(rows, v));
  const sky = (x: number, y: number, c: number) => {
    const b = basis(x, y);
    let s = 0;
    for (let i = 0; i < b.length; i++) s += b[i] * fit[c][i];
    return clamp(s, 1, 255);
  };
  /** how much of a pixel is not sky, 0..1 */
  const solid = (x: number, y: number) => {
    let m = 0;
    for (let c = 0; c < 3; c++) m = Math.max(m, 1 - px(x, y, c) / sky(x, y, c));
    return m;
  };

  // the crest: in every column, the last place from below where the sky begins
  const found = new Float32Array(w);
  const reach = Math.round(0.022 * h);
  for (let x = 0; x < w; x++) {
    let y = Math.round(guide(x) + reach);
    const stop = Math.round(guide(x) - reach * 1.6);
    while (y > stop && solid(x, y) > 0.22) y--;
    const a = solid(x, y);
    const b = solid(x, y + 1);
    found[x] = y + clamp((0.22 - a) / Math.max(0.02, b - a), 0, 1);
  }
  // smoothed: a sliding straight-line fit that lets go of legs and other things standing on the line
  const crest = new Array<number>(w);
  const half = Math.round(w * 0.02);
  for (let x = 0; x < w; x += 8) {
    const inside = x > L - half && x < R + half;
    const r = inside ? Math.round(w * 0.045) : half;
    const a = Math.max(0, x - r);
    const b = Math.min(w - 1, x + r);
    let keep: number[] = [];
    for (let i = a; i <= b; i += 3) keep.push(i);
    let k = [0, 0];
    for (let pass = 0; pass < 7; pass++) {
      k = solve(keep.map((i) => [1, (i - x) / r]), keep.map((i) => found[i]));
      const off = keep.map((i) => found[i] - k[0] - (k[1] * (i - x)) / r);
      const lim = Math.max(2, 7 - pass);
      const next = keep.filter((_, i) => off[i] > -lim && off[i] < lim * 2.5);
      if (next.length < 30 || next.length === keep.length) break;
      keep = next;
    }
    crest[x] = k[0];
  }
  for (let x = 0; x < w; x++) {
    const a = x - (x % 8);
    const b = Math.min(a + 8, w - 1 - ((w - 1) % 8));
    if (crest[x] === undefined) crest[x] = b > a ? crest[a] + ((crest[b] - crest[a]) * (x - a)) / (b - a) : crest[a];
  }

  const top = Math.max(0, Math.floor(Math.min(...crest) - 0.05 * h));
  const land: Plate = { data: new Uint8ClampedArray(w * (h - top) * 4), w, h: h - top, box: [0, top / h, 1, (h - top) / h] };
  for (let x = 0; x < w; x++)
    for (let y = top; y < h; y++) {
      // a little inside the line, so the bright rim of sky mixed into it is left out
      const d = y - crest[x] - w * 0.0005;
      const p = ((y - top) * w + x) * 4;
      let a = clamp(d + 0.5, 0, 1);
      // dust blown off the crest: kept as a thin veil, but nothing of the caravan
      if (a < 1 && !(x > L - 4 && x < R + 4)) a = Math.max(a, step(0.03, 0.4, solid(x, y)) * step(-0.045 * h, -0.004 * h, d));
      for (let c = 0; c < 3; c++) {
        land.data[p + c] = a < 1 && a > 0.02 ? clamp((px(x, y, c) - (1 - a) * sky(x, y, c)) / a, 0, 255) : px(x, y, c);
      }
      land.data[p + 3] = Math.round(a * 255);
    }

  const W = R - L;
  const H = B - T;
  const walkers: Plate = { data: new Uint8ClampedArray(W * H * 4), w: W, h: H, box: [L / w, T / h, W / w, H / h] };
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const X = L + x;
      const Y = T + y;
      const d = Y - crest[X];
      const p = (y * W + x) * 4;
      const a = step(0.1, 0.5, solid(X, Y)) * clamp(-d - 1, 0, 1);
      for (let c = 0; c < 3; c++) walkers.data[p + c] = a < 1 && a > 0.02 ? clamp((px(X, Y, c) - (1 - a) * sky(X, Y, c)) / a, 0, 255) : px(X, Y, c);
      walkers.data[p + 3] = Math.round(a * 255);
    }
  return { land, walkers, crest };
}
