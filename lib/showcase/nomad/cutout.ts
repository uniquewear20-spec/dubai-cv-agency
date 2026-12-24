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
  /** the ground also shows through closed openings: a handle, a strap, a pull loop */
  holes?: boolean;
  /**
   * where cloth and ground are too close in tone to tell apart: outlines traced by eye, in fractions of the crop. The
   * first is the piece, the others are openings in it. Each is drawn onto the nearest real edge before it is used.
   */
  shape?: [number, number][][];
  /** how many of the outlines are parts of the piece (a scarf's two ends); the rest are openings */
  parts?: number;
  /** how far an outline may move to reach the edge, as a fraction of the crop's width */
  snap?: number;
  /** ignore ground darker by less than this (uneven studio floors), and look for the shadow only here */
  shadowFrom?: number;
  shadowIn?: [number, number, number, number];
  /**
   * leftovers that are neither piece nor open ground: inside an outline (fractions of the crop) everything goes, or only what
   * is as pale and colourless as the studio floor (`light`: from .. to, in brightness), or only skin that shows at a brim
   */
  clear?: { area: [number, number][]; light?: [number, number]; skin?: boolean }[];
};

const WORK = 760;
const WORK_SHAPE = 1200;

type F = Float32Array;

const soft = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** How much of each point of a grid lies inside an outline given in fractions of it (0..1, soft at the line). */
function covered(area: [number, number][], w: number, h: number): F {
  const o = new Float32Array(w * h);
  const SUB = 3;
  for (let y = 0; y < h; y++)
    for (let k = 0; k < SUB; k++) {
      const Y = (y + (k + 0.5) / SUB) / h;
      const xs: number[] = [];
      for (let a = 0, b = area.length - 1; a < area.length; b = a++) {
        const [xa, ya] = area[a];
        const [xb, yb] = area[b];
        if (ya > Y !== yb > Y) xs.push((((xb - xa) * (Y - ya)) / (yb - ya) + xa) * w);
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) {
        const from = Math.max(0, xs[i]);
        const to = Math.min(w, xs[i + 1]);
        for (let x = Math.floor(from); x < to; x++) o[y * w + x] += Math.max(0, Math.min(to, x + 1) - Math.max(from, x)) / SUB;
      }
    }
  return o;
}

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

/** Pulls a traced outline onto the picture's own edge: the smoothest path of strongest contrast near it. */
function settle(poly: [number, number][], Y: F, w: number, h: number, reach: number): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i < poly.length; i++) {
    const [ax, ay] = [poly[i][0] * w, poly[i][1] * h];
    const [bx, by] = [poly[(i + 1) % poly.length][0] * w, poly[(i + 1) % poly.length][1] * h];
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / 3));
    for (let k = 0; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
  }
  const N = pts.length;
  // corners of the traced line are rounded a little before normals are taken
  const sm = pts.map((_, i) => {
    let x = 0;
    let y = 0;
    for (let k = -3; k <= 3; k++) {
      const q = pts[(i + k + N) % N];
      x += q[0];
      y += q[1];
    }
    return [x / 7, y / 7] as [number, number];
  });
  const nor = sm.map((_, i) => {
    const a = sm[(i - 3 + N) % N];
    const b = sm[(i + 3) % N];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    return [dy / l, -dx / l] as [number, number];
  });
  const at = (x: number, y: number) => {
    const X = Math.min(w - 1, Math.max(0, Math.round(x)));
    const Yy = Math.min(h - 1, Math.max(0, Math.round(y)));
    return Y[Yy * w + X];
  };
  const R = Math.max(2, Math.round(reach * w));
  const K = 2 * R + 1;
  const g = new Float32Array(N * K);
  for (let i = 0; i < N; i++) {
    let top = 0.012;
    for (let k = 0; k < K; k++) {
      const o = k - R;
      const x = sm[i][0] + nor[i][0] * o;
      const y = sm[i][1] + nor[i][1] * o;
      const v = Math.abs(at(x + nor[i][0] * 2, y + nor[i][1] * 2) - at(x - nor[i][0] * 2, y - nor[i][1] * 2));
      g[i * K + k] = v;
      if (v > top) top = v;
    }
    for (let k = 0; k < K; k++) g[i * K + k] = 1 - g[i * K + k] / top + 0.22 * ((k - R) / R) ** 2;
  }
  // twice round, so the end meets the start; the middle lap is kept
  const L = N * 2;
  const cost = new Float32Array(L * K);
  const from = new Int8Array(L * K);
  for (let k = 0; k < K; k++) cost[k] = g[k];
  for (let i = 1; i < L; i++)
    for (let k = 0; k < K; k++) {
      let best = 1e9;
      let d = 0;
      for (let s = -2; s <= 2; s++) {
        const j = k + s;
        if (j < 0 || j >= K) continue;
        const c = cost[(i - 1) * K + j] + 0.16 * s * s;
        if (c < best) {
          best = c;
          d = s;
        }
      }
      cost[i * K + k] = best + g[(i % N) * K + k];
      from[i * K + k] = d;
    }
  let k = 0;
  for (let j = 1; j < K; j++) if (cost[(L - 1) * K + j] < cost[(L - 1) * K + k]) k = j;
  const off = new Float32Array(N);
  for (let i = L - 1; i > 0; i--) {
    if (i >= N / 2 && i < N / 2 + N) off[i % N] = k - R;
    k += from[i * K + k];
  }
  return sm.map((q, i) => {
    let o = 0;
    for (let s = -2; s <= 2; s++) o += off[(i + s + N) % N];
    o /= 5;
    return [q[0] + nor[i][0] * o, q[1] + nor[i][1] * o] as [number, number];
  });
}

/** fills an outline (in pixels) with smooth edges; `v` is added */
function fill(M: F, w: number, h: number, poly: [number, number][], v: number) {
  const SUB = 4;
  for (let y = 0; y < h; y++)
    for (let s = 0; s < SUB; s++) {
      const yy = y + (s + 0.5) / SUB;
      const xs: number[] = [];
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i];
        const b = poly[(i + 1) % poly.length];
        if (a[1] <= yy !== b[1] <= yy) xs.push(a[0] + ((yy - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
      }
      xs.sort((p, q) => p - q);
      for (let i = 0; i + 1 < xs.length; i += 2) {
        const x0 = Math.max(0, xs[i]);
        const x1 = Math.min(w, xs[i + 1]);
        for (let x = Math.floor(x0); x < x1; x++) {
          const c = Math.min(x + 1, x1) - Math.max(x, x0);
          if (c > 0) M[y * w + x] += (c * v) / SUB;
        }
      }
    }
}

export type Cut = { data: Uint8ClampedArray; w: number; h: number; ch: 4; /** the garment's box, in fractions */ box: [number, number, number, number] };

export function cutOut(img: Raster, o: CutOptions = {}): Cut {
  const { w: W, h: H, ch } = img;
  const k = Math.min(1, (o.shape ? WORK_SHAPE : WORK) / W);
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
  if (!o.shape) spread();
  // openings seen through the piece (between a sleeve and the body, inside a handle) are ground too
  const seen = new Uint8Array(ground);
  for (let s = 0; o.holes && s < seen.length; s++) {
    if (seen[s] || !like(s)) continue;
    const r = Ys[s] / Math.max(0.01, mY(s));
    if (r < 0.62) continue;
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
      // the crop's own rim can carry a line of the sheet's white border
      if (x < 2 || y < 2 || x >= w - 2 || y >= h - 2) ground[y * w + x] = 1;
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
  let M1 = box(box(M0, w, h, 1), w, h, 1);
  if (o.shape) {
    const Yb = box(box(Y, w, h, 1), w, h, 1);
    // dark cloth on a dark ground: differences are measured the way the eye sees them
    if (o.dark) for (let i = 0; i < Yb.length; i++) Yb[i] = Math.sqrt(Math.max(0, Yb[i]));
    const M = new Float32Array(w * h);
    o.shape.forEach((poly, i) => fill(M, w, h, settle(poly, Yb, w, h, o.snap ?? 0.011), i < (o.parts ?? 1) ? 1 : -1));
    for (let i = 0; i < M.length; i++) M[i] = Math.min(1, Math.max(0, M[i]));
    M1 = box(M, w, h, 1);
    for (let i = 0; i < ground.length; i++) ground[i] = M1[i] > 0.5 ? 0 : 1;
  }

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
    const t0 = o.shadowFrom ?? 0.012;
    for (let i = 0; i < shade.length; i++) {
      if (!ground[i]) {
        shade[i] = -1;
        continue;
      }
      let v = Math.min(0.78, Math.max(0, (1 - Ys[i] / Math.max(0.05, mY(i)) - t0) / (1 - t0)));
      if (o.shadowIn) {
        const [a, b, c, d] = o.shadowIn;
        const X = (i % w) / w;
        const Yy = ((i / w) | 0) / h;
        const e = Math.min(X - a, a + c - X, (Yy - b) * 1.2, (b + d - Yy) * 1.2) / 0.05;
        v *= Math.min(1, Math.max(0, e));
      }
      shade[i] = v * ks;
    }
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
  const zones = (o.clear ?? []).map((z) => ({ ...z, on: covered(z.area, w, h) }));
  // skin at a brim is judged on softened colours, so its edge is a line and not the blocks of a compressed photograph;
  // what is nearly black has no colour to judge and stays
  const warmth = new Float32Array(zones.some((z) => z.skin) ? w * h : 0);
  const cast = new Float32Array(warmth.length);
  if (warmth.length) {
    const r = box(R, w, h, 2);
    const b = box(B, w, h, 2);
    for (let i = 0; i < warmth.length; i++) {
      cast[i] = soft(0.1, 0.22, (r[i] - b[i]) / (r[i] + 0.055));
      warmth[i] = soft(0.13, 0.26, (r[i] - b[i]) / (r[i] + 0.055)) * soft(0.17, 0.32, r[i]);
    }
  }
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
          const trust = o.shape && o.dark ? Math.min(0.55, L / 9000) : Math.min(1, L / 2600);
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
      let kept = 1;
      for (const z of zones) {
        const on = lerp(z.on, sx, sy);
        if (on < 0.004) continue;
        const top = Math.max(img.data[p], img.data[p + 1], img.data[p + 2]);
        const low = Math.min(img.data[p], img.data[p + 1], img.data[p + 2]);
        if (z.skin) {
          const warm = lerp(warmth, sx, sy) * on;
          const grey = 0.3 * r + 0.59 * g + 0.11 * b;
          const t = Math.min(1, Math.max(warm * 3, lerp(cast, sx, sy) * on));
          r += (grey - r) * t;
          g += (grey - g) * t;
          b += (grey - b) * t;
          a *= 1 - warm;
        } else if (z.light) {
          const pale = soft(z.light[0], z.light[1], (0.3 * img.data[p] + 0.59 * img.data[p + 1] + 0.11 * img.data[p + 2]) / 255) * (1 - soft(0.15, 0.24, (top - low) / (top + 8))) * on;
          // what is half floor, half cloth keeps the cloth's part of the colour
          const t = 1 - pale * 0.75;
          r *= t;
          g *= t;
          b *= t;
          a *= 1 - pale;
        } else {
          a *= 1 - on;
          kept = 1 - on;
        }
      }
      const rim = Math.min(1, Math.max(0, (Math.min(x, y, W - 1 - x, H - 1 - y) - 3) / (W * 0.02)));
      const s = ks > 0 ? lerp(S, sx, sy) * rim * kept : 0;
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
  // the picture is trimmed to the piece and a little air: the shadow has to fade out before that edge
  if (ks > 0) {
    const mx = W * 0.03;
    const my = H * 0.03;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const q = (y * W + x) * 4 + 3;
        if (!out[q]) continue;
        const d = Math.min((x - x0 + mx) / mx, (x1 + mx - x) / mx, (y - y0 + my) / my, (y1 + my - y) / my);
        if (d < 1) out[q] *= d <= 0 ? 0 : d * d * (3 - 2 * d);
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
  const b1 = box(B, w, h, 1);
  /** Ground under a warm lamp turns yellow-green: as much red as green, but hardly any blue. Suede and skin keep both. */
  const lamp = (r: number, g: number, b: number) => Math.min(1, Math.max(0, Math.min(((g - b) / (g + 0.03) - 0.36) / 0.08, (1.1 - r / (g + 0.01)) / 0.07, (g - b - 0.035) / 0.03)));
  // how green a point is: green over red, against its own brightness; 0 = cloth or skin, 1 = ground
  const green = new Float32Array(w * h);
  for (let i = 0; i < green.length; i++) {
    // both in proportion (skin and sand always have more red) and in amount (black cloth only catches a little green light)
    const d = g1[i] - r1[i];
    const v = d / (g1[i] + 0.03);
    green[i] = Math.max(lamp(r1[i], g1[i], b1[i]), Math.min(1, Math.max(0, Math.min((v - 0.03) / 0.05, (d - 0.02) / 0.022))));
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
    if (seen[s] || green[s] < 0.95 || Ys[s] < 0.13) continue;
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

  /*
   * Black trousers in green light have a ragged edge in the photograph: cloth and ground meet in patches. There the outline is
   * drawn smooth, like a leg's, and the points along it take the colour of the cloth next to them. Only on dark cloth below the
   * hips: hands, laces, soles and hair keep every detail.
   */
  const twice = (p: F, r: number) => box(box(p, w, h, r), w, h, r);
  const only = (p: F) => {
    const c = new Float32Array(w * h);
    for (let i = 0; i < c.length; i++) c[i] = p[i] * M0[i];
    return c;
  };
  const S = twice(M0, 7);
  const near6 = twice(M0, 6);
  const lit = twice(only(Y), 6);
  const by = twice(M0, 3);
  const cR = twice(only(R), 3);
  const cG = twice(only(G), 3);
  const cB = twice(only(B), 3);
  const leg = new Float32Array(w * h);
  for (let i = 0; i < leg.length; i++) {
    const down = (((i / w) | 0) - y0) / tall;
    leg[i] = (1 - soft(0.13, 0.2, lit[i] / Math.max(0.02, near6[i]))) * soft(0.44, 0.5, down) * (1 - soft(0.9, 0.95, down));
    S[i] = Math.min(1, Math.max(0, (S[i] - 0.5) * 5.2 + 0.55));
    const n = Math.max(0.02, by[i]);
    cR[i] /= n;
    cG[i] /= n;
    cB[i] /= n;
  }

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
      const m0 = lerp(M, sx, sy);
      const dark = lerp(leg, sx, sy);
      const m = dark > 0 ? m0 * (1 - dark) + lerp(S, sx, sy) * dark : m0;
      const p = (y * W + x) * ch;
      const q = (y * W + x) * 4;
      let r = img.data[p];
      let g = img.data[p + 1];
      let b = img.data[p + 2];
      let a = Math.min(1, Math.max(0, (m - 0.3) / 0.5));
      if (a > 0) {
        if (dark > 0 && Math.min(m0, m) < 0.97) {
          const t = dark * Math.min(1, (1 - Math.min(m0, m)) * 1.7);
          r += (255 * lerp(cR, sx, sy) - r) * t;
          g += (255 * lerp(cG, sx, sy) - g) * t;
          b += (255 * lerp(cB, sx, sy) - b) * t;
        }
        // at the edge the pixel's own green decides how much ground is in it
        if (m < 0.97) {
          const v = Math.min((g - r) / (g + 8) - 0.05, (g - r - 7) / 90);
          a *= 1 - (1 - (1 - Math.min(1, Math.max(0, v / 0.12))) * (1 - lamp(r / 255, g / 255, b / 255))) * (1 - 0.95 * dark);
        }
        // the yellow light of the floor on pale suede is taken back to its own beige (skin has far more red, so it is left alone)
        const lack = Math.min(r, g) * 0.76 - b;
        if (lack > 0 && Math.min(r, g) > 55 && r / (g + 1) < 1.2) b += lack * 0.85;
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
