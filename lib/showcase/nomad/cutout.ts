// Lifts a garment off its studio ground, keeping the photograph's own soft shadow, so a piece can stand on any
// backdrop. Works on raw pixels (sharp while building, canvas in a browser). Nothing is repainted: the garment's
// pixels are the photograph's; only the ground becomes transparent and its shadow becomes a transparent shadow.

import type { Raster } from "./press";

export type CutOptions = {
  /** a light studio ground (default) or a dark one */
  dark?: boolean;
  /** how far a neighbour may differ and still be ground (0..1), and how far its colour may drift */
  step?: number;
  tint?: number;
  /** lines the ground may not cross, in fractions of the crop: for places where cloth and ground have one tone */
  walls?: [number, number, number, number][];
  /** areas that are always ground / always garment: [x, y, w, h] in fractions of the crop */
  out?: [number, number, number, number][];
  keep?: [number, number, number, number][];
  /** strength of the shadow that is kept (0 = none) */
  shadow?: number;
};

const WORK = 760;

type F = Float32Array;

function box(src: F, w: number, h: number, r: number): F {
  if (r < 1) return src;
  const t = new Float32Array(w * h);
  const o = new Float32Array(w * h);
  const n = 2 * r + 1;
  for (let y = 0; y < h; y++) {
    let s = 0;
    for (let x = -r; x <= r; x++) s += src[y * w + Math.min(w - 1, Math.max(0, x))];
    for (let x = 0; x < w; x++) {
      t[y * w + x] = s / n;
      s += src[y * w + Math.min(w - 1, x + r + 1)] - src[y * w + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < w; x++) {
    let s = 0;
    for (let y = -r; y <= r; y++) s += t[Math.min(h - 1, Math.max(0, y)) * w + x];
    for (let y = 0; y < h; y++) {
      o[y * w + x] = s / n;
      s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x];
    }
  }
  return o;
}

/** least squares fit of a smooth surface (six terms) through the points marked as ground */
function surface(v: F, on: Uint8Array, w: number, h: number): F {
  const N = 6;
  const A = new Float64Array(N * N);
  const b = new Float64Array(N);
  const t = new Float64Array(N);
  for (let y = 0; y < h; y += 3)
    for (let x = 0; x < w; x += 3) {
      const i = y * w + x;
      if (!on[i]) continue;
      const X = x / w - 0.5;
      const Y = y / h - 0.5;
      t[0] = 1;
      t[1] = X;
      t[2] = Y;
      t[3] = X * X;
      t[4] = X * Y;
      t[5] = Y * Y;
      for (let r = 0; r < N; r++) {
        b[r] += t[r] * v[i];
        for (let c = 0; c < N; c++) A[r * N + c] += t[r] * t[c];
      }
    }
  for (let r = 0; r < N; r++) A[r * N + r] += 1e-3;
  for (let p = 0; p < N; p++) {
    let m = p;
    for (let r = p + 1; r < N; r++) if (Math.abs(A[r * N + p]) > Math.abs(A[m * N + p])) m = r;
    if (m !== p) {
      for (let c = 0; c < N; c++) [A[p * N + c], A[m * N + c]] = [A[m * N + c], A[p * N + c]];
      [b[p], b[m]] = [b[m], b[p]];
    }
    const d = A[p * N + p] || 1e-9;
    for (let r = p + 1; r < N; r++) {
      const k = A[r * N + p] / d;
      for (let c = p; c < N; c++) A[r * N + c] -= k * A[p * N + c];
      b[r] -= k * b[p];
    }
  }
  const s = new Float64Array(N);
  for (let r = N - 1; r >= 0; r--) {
    let q = b[r];
    for (let c = r + 1; c < N; c++) q -= A[r * N + c] * s[c];
    s[r] = q / (A[r * N + r] || 1e-9);
  }
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const X = x / w - 0.5;
      const Y = y / h - 0.5;
      out[y * w + x] = s[0] + s[1] * X + s[2] * Y + s[3] * X * X + s[4] * X * Y + s[5] * Y * Y;
    }
  return out;
}

export type Cut = { data: Uint8ClampedArray; w: number; h: number; ch: 4; /** the garment's box, in fractions */ box: [number, number, number, number] };

export function cutOut(img: Raster, o: CutOptions = {}): Cut {
  const { w: W, h: H, ch } = img;
  const k = Math.min(1, WORK / W);
  const w = Math.round(W * k);
  const h = Math.round(H * k);
  const R = new Float32Array(w * h);
  const G = new Float32Array(w * h);
  const B = new Float32Array(w * h);
  const n = new Float32Array(w * h);
  for (let y = 0; y < H; y++) {
    const yy = Math.min(h - 1, (y * k) | 0);
    for (let x = 0; x < W; x++) {
      const i = yy * w + Math.min(w - 1, (x * k) | 0);
      const p = (y * W + x) * ch;
      R[i] += img.data[p];
      G[i] += img.data[p + 1];
      B[i] += img.data[p + 2];
      n[i]++;
    }
  }
  const Y = new Float32Array(w * h);
  for (let i = 0; i < Y.length; i++) {
    const q = 255 * Math.max(1, n[i]);
    R[i] /= q;
    G[i] /= q;
    B[i] /= q;
    Y[i] = 0.3 * R[i] + 0.59 * G[i] + 0.11 * B[i];
  }
  const Ys = box(Y, w, h, 1);
  const inside = (list: [number, number, number, number][] | undefined, x: number, y: number) => !!list?.some(([a, b, c, d]) => x / w >= a && x / w <= a + c && y / h >= b && y / h <= b + d);

  /* the ground without anything on it: a smooth surface through what is certainly ground */
  const on = new Uint8Array(w * h);
  const ring = Math.max(4, Math.round(w * 0.03));
  const edge: number[] = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (x < ring || y < ring || x >= w - ring || y >= h - ring) edge.push(y * w + x);
  const sorted = edge.map((i) => Ys[i]).sort((a, b) => a - b);
  const med = sorted[sorted.length >> 1];
  for (const i of edge) on[i] = Math.abs(Ys[i] - med) < (o.dark ? 0.16 : 0.13) ? 1 : 0;
  let mR = surface(R, on, w, h);
  let mG = surface(G, on, w, h);
  let mB = surface(B, on, w, h);
  const mY = (i: number) => 0.3 * mR[i] + 0.59 * mG[i] + 0.11 * mB[i];
  const tint = o.tint ?? (o.dark ? 0.2 : 0.05);
  const drift = (i: number) => {
    const y = Math.max(0.02, Y[i]);
    const m = Math.max(0.02, mY(i));
    return Math.max(Math.abs(R[i] / y - mR[i] / m), Math.abs(B[i] / y - mB[i] / m));
  };
  for (let pass = 0; pass < 4; pass++) {
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        const g = Math.abs(Ys[i + 1] - Ys[i - 1]) + Math.abs(Ys[i + w] - Ys[i - w]);
        on[i] = Math.abs(Ys[i] - mY(i)) < 0.045 && g < 0.018 && drift(i) < tint ? 1 : 0;
      }
    mR = surface(R, on, w, h);
    mG = surface(G, on, w, h);
    mB = surface(B, on, w, h);
  }

  /* walls: drawn as lines the flood cannot pass */
  const wall = new Uint8Array(w * h);
  for (const [x0, y0, x1, y1] of o.walls ?? []) {
    const L = Math.ceil(Math.hypot((x1 - x0) * w, (y1 - y0) * h) * 2);
    for (let t = 0; t <= L; t++) {
      const x = Math.round((x0 + ((x1 - x0) * t) / L) * w);
      const y = Math.round((y0 + ((y1 - y0) * t) / L) * h);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (x + a >= 0 && y + b >= 0 && x + a < w && y + b < h) wall[(y + b) * w + x + a] = 1;
    }
  }

  /* the ground spreads in from the frame, through its own soft shadows, and stops at the cloth's edge */
  const step = o.step ?? (o.dark ? 0.012 : 0.017);
  const like = (i: number) => {
    if (wall[i]) return false;
    const r = Ys[i] / Math.max(0.01, mY(i));
    if (o.dark) return Math.abs(Ys[i] - mY(i)) < 0.2;
    return r > 0.3 && r < 1.09 && drift(i) < tint * (r < 0.8 ? 1.7 : 1.15);
  };
  const ground = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;
  const seed = (i: number) => {
    if (!ground[i] && like(i)) {
      ground[i] = 1;
      queue[tail++] = i;
    }
  };
  for (let x = 0; x < w; x++) {
    seed(x);
    seed((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    seed(y * w);
    seed(y * w + w - 1);
  }
  const spread = () => {
    while (head < tail) {
      const i = queue[head++];
      const x = i % w;
      const y = (i / w) | 0;
      const go = (j: number) => {
        if (!ground[j] && Math.abs(Ys[j] - Ys[i]) < step && like(j)) {
          ground[j] = 1;
          queue[tail++] = j;
        }
      };
      if (x > 0) go(i - 1);
      if (x < w - 1) go(i + 1);
      if (y > 0) go(i - w);
      if (y < h - 1) go(i + w);
    }
  };
  spread();
  // openings seen through the piece (between a sleeve and the body, inside a handle) are ground too
  const seen = new Uint8Array(ground);
  for (let s = 0; s < seen.length; s++) {
    if (seen[s] || !like(s)) continue;
    const r = Ys[s] / Math.max(0.01, mY(s));
    if (o.dark || r < 0.62) continue;
    const comp: number[] = [s];
    seen[s] = 1;
    let sum = 0;
    let rough = 0;
    for (let q = 0; q < comp.length; q++) {
      const i = comp[q];
      const x = i % w;
      const y = (i / w) | 0;
      sum += Math.abs(Ys[i] / Math.max(0.01, mY(i)) - 1);
      rough += drift(i);
      const go = (j: number) => {
        if (!seen[j] && Math.abs(Ys[j] - Ys[i]) < step && like(j)) {
          seen[j] = 1;
          comp.push(j);
        }
      };
      if (x > 0) go(i - 1);
      if (x < w - 1) go(i + 1);
      if (y > 0) go(i - w);
      if (y < h - 1) go(i + w);
    }
    if (comp.length > w * h * 0.0006 && sum / comp.length < 0.2 && rough / comp.length < tint * 0.75) for (const i of comp) ground[i] = 1;
  }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (inside(o.out, x, y)) ground[y * w + x] = 1;
      if (inside(o.keep, x, y)) ground[y * w + x] = 0;
    }

  /* one clean shape: specks go, pinholes close */
  const lab = new Int32Array(w * h);
  const sizes = [0];
  const label = (val: number) => {
    lab.fill(0);
    sizes.length = 1;
    for (let s = 0; s < lab.length; s++) {
      if (lab[s] || ground[s] !== val) continue;
      const id = sizes.length;
      const comp = [s];
      lab[s] = id;
      for (let q = 0; q < comp.length; q++) {
        const i = comp[q];
        const x = i % w;
        const go = (j: number) => {
          if (!lab[j] && ground[j] === val) {
            lab[j] = id;
            comp.push(j);
          }
        };
        if (x > 0) go(i - 1);
        if (x < w - 1) go(i + 1);
        if (i >= w) go(i - w);
        if (i < w * (h - 1)) go(i + w);
      }
      sizes.push(comp.length);
    }
  };
  label(0);
  const big = Math.max(...sizes);
  for (let i = 0; i < lab.length; i++) if (lab[i] && sizes[lab[i]] < big * 0.02) ground[i] = 1;
  label(1);
  for (let i = 0; i < lab.length; i++) if (lab[i] && sizes[lab[i]] < w * h * 0.0005) ground[i] = 0;
  const M0 = new Float32Array(w * h);
  for (let i = 0; i < M0.length; i++) M0[i] = ground[i] ? 0 : 1;
  const M1 = box(box(M0, w, h, 1), w, h, 1);

  /* the edge, at full size: how much of each pixel is cloth, from the cloth inside and the ground outside it */
  const solid = new Float32Array(w * h);
  const clear = new Float32Array(w * h);
  for (let i = 0; i < M1.length; i++) {
    solid[i] = M1[i] > 0.93 ? 1 : 0;
    clear[i] = M1[i] < 0.07 ? 1 : 0;
  }
  const near = (v: F, m: F) => {
    const a = new Float32Array(w * h);
    for (let i = 0; i < a.length; i++) a[i] = v[i] * m[i];
    const A = box(a, w, h, 4);
    const N = box(m, w, h, 4);
    for (let i = 0; i < a.length; i++) A[i] = N[i] > 0.004 ? A[i] / N[i] : -1;
    return A;
  };
  const fR = near(R, solid);
  const fG = near(G, solid);
  const fB = near(B, solid);
  const bR = near(R, clear);
  const bG = near(G, clear);
  const bB = near(B, clear);
  const shade = new Float32Array(w * h);
  const ks = o.shadow ?? (o.dark ? 0 : 1);
  if (ks > 0) {
    for (let i = 0; i < shade.length; i++) shade[i] = ground[i] ? Math.min(0.78, Math.max(0, (1 - Ys[i] / Math.max(0.05, mY(i)) - 0.012) * 1.02)) * ks : -1;
    // carry the shadow under the garment's edge so no light line shows there
    for (let pass = 0; pass < 5; pass++) {
      const cp = new Float32Array(shade);
      for (let y = 1; y < h - 1; y++)
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          if (cp[i] >= 0) continue;
          let s = 0;
          let c = 0;
          for (const j of [i - 1, i + 1, i - w, i + w])
            if (cp[j] >= 0) {
              s += cp[j];
              c++;
            }
          if (c) shade[i] = s / c;
        }
    }
    for (let i = 0; i < shade.length; i++) if (shade[i] < 0) shade[i] = 0;
  }
  const S = ks > 0 ? box(shade, w, h, 1) : shade;

  const out = new Uint8ClampedArray(W * H * 4);
  const lerp = (p: F, x: number, y: number) => {
    const X = Math.min(w - 1.001, Math.max(0, x));
    const Yy = Math.min(h - 1.001, Math.max(0, y));
    const i = X | 0;
    const j = Yy | 0;
    const fx = X - i;
    const fy = Yy - j;
    const q = j * w + i;
    return (p[q] * (1 - fx) + p[q + 1] * fx) * (1 - fy) + (p[q + w] * (1 - fx) + p[q + w + 1] * fx) * fy;
  };
  let x0 = W;
  let y0 = H;
  let x1 = 0;
  let y1 = 0;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const sx = (x + 0.5) * k - 0.5;
      const sy = (y + 0.5) * k - 0.5;
      const m = lerp(M1, sx, sy);
      const p = (y * W + x) * ch;
      const q = (y * W + x) * 4;
      let r = img.data[p];
      let g = img.data[p + 1];
      let b = img.data[p + 2];
      let a = m;
      if (m > 0.02 && m < 0.98) {
        const i = Math.min(h - 1, Math.max(0, Math.round(sy))) * w + Math.min(w - 1, Math.max(0, Math.round(sx)));
        const F0 = fR[i] * 255;
        const F1 = fG[i] * 255;
        const F2 = fB[i] * 255;
        const B0 = bR[i] * 255;
        const B1 = bG[i] * 255;
        const B2 = bB[i] * 255;
        if (fR[i] >= 0 && bR[i] >= 0) {
          const d0 = F0 - B0;
          const d1 = F1 - B1;
          const d2 = F2 - B2;
          const L = d0 * d0 + d1 * d1 + d2 * d2;
          const t = L > 260 ? Math.min(1, Math.max(0, ((r - B0) * d0 + (g - B1) * d1 + (b - B2) * d2) / L)) : m;
          // where cloth and ground are close in tone the drawn edge decides, elsewhere the colour does
          const trust = Math.min(1, L / 2600);
          const e = Math.min(1, Math.max(0, (m - 0.5) * 2.4 + 0.5));
          a = e * (1 - trust) + Math.min(1, Math.max(0, (t - 0.12) / 0.8)) * Math.min(1, Math.max(0, m * 2.4)) * trust;
          if (a > 0.02 && a < 0.995) {
            // the ground's colour leaves the edge pixels
            const c = Math.max(0.35, a);
            r = Math.min(255, Math.max(0, (r - (1 - c) * B0) / c));
            g = Math.min(255, Math.max(0, (g - (1 - c) * B1) / c));
            b = Math.min(255, Math.max(0, (b - (1 - c) * B2) / c));
          }
        }
      }
      const s = ks > 0 ? lerp(S, sx, sy) : 0;
      const A = a + (1 - a) * s;
      if (A > 0.004) {
        const f = a / A;
        out[q] = r * f + 22 * (1 - f);
        out[q + 1] = g * f + 17 * (1 - f);
        out[q + 2] = b * f + 13 * (1 - f);
        out[q + 3] = A * 255;
      }
      if (a > 0.5) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  return { data: out, w: W, h: H, ch: 4, box: [x0 / W, y0 / H, (x1 - x0) / W, (y1 - y0) / H] };
}

/**
 * Lifts a figure off a green ground. Green is told apart from cloth and skin by its colour, not its brightness, so the
 * ground's lights and shadows all go; the green cast the ground throws on dark cloth, hair and soles is taken out too.
 * A soft contact shadow is laid under the shoes so the figure stands.
 */
export function cutGreen(img: Raster): Cut {
  const { w: W, h: H, ch } = img;
  const k = Math.min(1, 900 / W);
  const w = Math.round(W * k);
  const h = Math.round(H * k);
  const R = new Float32Array(w * h);
  const G = new Float32Array(w * h);
  const B = new Float32Array(w * h);
  const n = new Float32Array(w * h);
  for (let y = 0; y < H; y++) {
    const yy = Math.min(h - 1, (y * k) | 0);
    for (let x = 0; x < W; x++) {
      const i = yy * w + Math.min(w - 1, (x * k) | 0);
      const p = (y * W + x) * ch;
      R[i] += img.data[p];
      G[i] += img.data[p + 1];
      B[i] += img.data[p + 2];
      n[i]++;
    }
  }
  const Y = new Float32Array(w * h);
  for (let i = 0; i < Y.length; i++) {
    const q = 255 * Math.max(1, n[i]);
    R[i] /= q;
    G[i] /= q;
    B[i] /= q;
    Y[i] = 0.3 * R[i] + 0.59 * G[i] + 0.11 * B[i];
  }
  const r1 = box(R, w, h, 1);
  const g1 = box(G, w, h, 1);
  // how green a point is: green over red, against its own brightness; 0 = cloth or skin, 1 = ground
  const green = new Float32Array(w * h);
  for (let i = 0; i < green.length; i++) {
    const v = (g1[i] - r1[i]) / (g1[i] + 0.03);
    green[i] = Math.min(1, Math.max(0, (v - 0.085) / 0.11));
  }
  const Ys = box(Y, w, h, 1);
  const ground = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;
  const seed = (i: number) => {
    if (!ground[i] && green[i] > 0.5) {
      ground[i] = 1;
      queue[tail++] = i;
    }
  };
  for (let x = 0; x < w; x++) {
    seed(x);
    seed((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    seed(y * w);
    seed(y * w + w - 1);
  }
  while (head < tail) {
    const i = queue[head++];
    const x = i % w;
    const go = (j: number) => {
      if (!ground[j] && green[j] > 0.42 && Math.abs(Ys[j] - Ys[i]) < 0.05) {
        ground[j] = 1;
        queue[tail++] = j;
      }
    };
    if (x > 0) go(i - 1);
    if (x < w - 1) go(i + 1);
    if (i >= w) go(i - w);
    if (i < w * (h - 1)) go(i + w);
  }
  // closed-in ground (between an arm and the body): clearly green, bright enough to be sure, and not a speck
  const seen = new Uint8Array(ground);
  for (let s = 0; s < seen.length; s++) {
    if (seen[s] || green[s] < 0.9 || Ys[s] < 0.1) continue;
    const comp = [s];
    seen[s] = 1;
    for (let q = 0; q < comp.length; q++) {
      const i = comp[q];
      const x = i % w;
      const go = (j: number) => {
        if (!seen[j] && green[j] > 0.55) {
          seen[j] = 1;
          comp.push(j);
        }
      };
      if (x > 0) go(i - 1);
      if (x < w - 1) go(i + 1);
      if (i >= w) go(i - w);
      if (i < w * (h - 1)) go(i + w);
    }
    if (comp.length > 60) for (const i of comp) ground[i] = 1;
  }
  // keep the figure, drop islands
  const lab = new Int32Array(w * h);
  const sizes = [0];
  for (let s = 0; s < lab.length; s++) {
    if (lab[s] || ground[s]) continue;
    const id = sizes.length;
    const comp = [s];
    lab[s] = id;
    for (let q = 0; q < comp.length; q++) {
      const i = comp[q];
      const x = i % w;
      const go = (j: number) => {
        if (!lab[j] && !ground[j]) {
          lab[j] = id;
          comp.push(j);
        }
      };
      if (x > 0) go(i - 1);
      if (x < w - 1) go(i + 1);
      if (i >= w) go(i - w);
      if (i < w * (h - 1)) go(i + w);
    }
    sizes.push(comp.length);
  }
  const big = Math.max(...sizes);
  for (let i = 0; i < lab.length; i++) if (lab[i] && sizes[lab[i]] < big * 0.04) ground[i] = 1;
  const M0 = new Float32Array(w * h);
  for (let i = 0; i < M0.length; i++) M0[i] = ground[i] ? 0 : 1;
  const M = box(M0, w, h, 1);

  /* where the figure ends below: the soles, for the contact shadow */
  let y1 = 0;
  let y0 = h;
  let x0 = w;
  let x1 = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (M[y * w + x] > 0.5) {
        if (y > y1) y1 = y;
        if (y < y0) y0 = y;
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
      }
  const tall = y1 - y0;
  const cast = new Float32Array(w * h);
  // each column's lowest point, if it is a sole, throws a flat soft shadow at its own height
  for (let x = x0; x <= x1; x++) {
    let b = -1;
    for (let y = y1; y > y1 - tall * 0.09; y--)
      if (M[y * w + x] > 0.5) {
        b = y;
        break;
      }
    if (b < 0) continue;
    const t = Math.max(2, Math.round(tall * 0.006));
    for (let y = b - t * 2; y <= Math.min(h - 1, b + t); y++) if (y > 0) cast[y * w + x] = 1;
  }
  const near = box(box(cast, w, h, Math.round(tall * 0.004)), w, h, Math.round(tall * 0.004));
  const far = box(box(cast, w, h, Math.round(tall * 0.014)), w, h, Math.round(tall * 0.014));

  const out = new Uint8ClampedArray(W * H * 4);
  const lerp = (p: F, x: number, y: number) => {
    const X = Math.min(w - 1.001, Math.max(0, x));
    const Yy = Math.min(h - 1.001, Math.max(0, y));
    const i = X | 0;
    const j = Yy | 0;
    const fx = X - i;
    const fy = Yy - j;
    const q = j * w + i;
    return (p[q] * (1 - fx) + p[q + 1] * fx) * (1 - fy) + (p[q + w] * (1 - fx) + p[q + w + 1] * fx) * fy;
  };
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const sx = (x + 0.5) * k - 0.5;
      const sy = (y + 0.5) * k - 0.5;
      const m = lerp(M, sx, sy);
      const p = (y * W + x) * ch;
      const q = (y * W + x) * 4;
      let r = img.data[p];
      let g = img.data[p + 1];
      let b = img.data[p + 2];
      let a = Math.min(1, Math.max(0, (m - 0.3) / 0.5));
      if (a > 0) {
        // at the edge the pixel's own green decides how much ground is in it
        if (m < 0.97) {
          const v = (g - r) / (g + 8);
          a *= 1 - Math.min(1, Math.max(0, (v - 0.1) / 0.16));
        }
        // green light on dark cloth, hair and soles: green never leads
        const top = Math.max(r, b * 0.98);
        if (g > top) g = top + (g - top) * 0.06;
        // and teal light on black: blue follows
        if (b > r * 1.12 && r < 90) b = r * 1.06 + 1;
      }
      const s = Math.min(0.72, lerp(near, sx, sy) * 0.5 + lerp(far, sx, sy) * 0.42);
      const A = a + (1 - a) * s;
      if (A > 0.004) {
        const f = a / A;
        out[q] = r * f + 20 * (1 - f);
        out[q + 1] = g * f + 15 * (1 - f);
        out[q + 2] = b * f + 11 * (1 - f);
        out[q + 3] = A * 255;
      }
    }
  return { data: out, w: W, h: H, ch: 4, box: [x0 / w, y0 / h, (x1 - x0) / w, (y1 - y0) / h] };
}
