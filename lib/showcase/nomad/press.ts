// The NOMAD press: puts the official camel and wordmark into a garment photograph the way a factory would, as
// stitching, a heat transfer, a woven label, foil on leather or etching on metal. It works on raw pixels, so the same
// code runs while the site is being built (sharp) and in a browser (canvas).
//
// The artwork is never redrawn: the camel is the client's own embroidery and the letters are the client's own
// wordmark, both read from the files in /public/showcase/nomad/brand. What this file adds is only what a camera would
// see: the light and folds of the cloth, the height of the thread, a contact shadow, the photo's own softness and grain.

export type Finish = "stitch" | "transfer" | "label" | "foil" | "deboss" | "etch" | "mould";
export type Kind = "lockup" | "camel" | "word";

/** One mark on a photograph. Positions are fractions of the whole source photograph. */
export type Placement = {
  kind: Kind;
  finish: Finish;
  /** the mark's centre */
  at: [number, number];
  /** its width along its own baseline, as a fraction of the photograph's width */
  w: number;
  /** the baseline's direction, in degrees (0 = level, positive = turning clockwise) */
  rot?: number;
  /** which way "down" runs and how foreshortened it is: [degrees, scale]. Default: square to the baseline, scale 1 */
  down?: [number, number];
  /** the baseline curves like the cloth it is on: + sags in the middle, as a fraction of the width */
  bow?: number;
  /** the mark wraps round a cylinder: how much of the half-turn it covers (0 = flat, 1 = to the edge), and its side */
  wrap?: [number, number];
  /** thread, film, foil or label lettering colour */
  ink?: string;
  /** a woven label's cloth */
  cloth?: string;
  /** a label's size against the mark: [width, height] in mark widths */
  pad?: [number, number];
  /** how bright white cloth would be in this photograph (0..1, linear light) */
  expo?: number;
  /** where the light comes from, in the picture: [-1, -1] = top left */
  light?: [number, number];
  /** the finished width in millimetres (drives thread size, height and shadow) */
  mm?: number;
  /** camel width against the lettering, for the lockup */
  camel?: number;
  /** how strongly the cloth's own light reads on the mark (1 = fully) */
  cling?: number;
  /** softness to match the photograph, in source pixels */
  soft?: number;
  /** opacity of the finished mark */
  solid?: number;
};

export type Raster = { data: Uint8Array | Uint8ClampedArray; w: number; h: number; ch: 3 | 4 };
type Plane = { a: Float32Array; w: number; h: number };
export type Art = {
  /** the camel's exact silhouette and the brightness of its own thread */
  camel: { mask: Plane; thread: Plane };
  /** the wordmark's letters, trimmed to their box */
  word: { mask: Plane };
};

/* ------------------------------------------------------------------ small tools on single-channel planes */

const plane = (w: number, h: number): Plane => ({ a: new Float32Array(w * h), w, h });

/** box blur, three passes: close to a gaussian of the given sigma, any size at the same cost */
function blur(p: Plane, sigma: number): Plane {
  if (sigma < 0.3) return p;
  const { w, h } = p;
  let src = p.a;
  let dst = new Float32Array(w * h);
  const tmp = new Float32Array(w * h);
  const ideal = Math.sqrt((12 * sigma * sigma) / 3 + 1);
  let wl = Math.floor(ideal);
  if (wl % 2 === 0) wl--;
  const m = Math.round((12 * sigma * sigma - 3 * wl * wl - 12 * wl - 9) / (-4 * wl - 4));
  for (let pass = 0; pass < 3; pass++) {
    const size = Math.max(1, pass < m ? wl : wl + 2);
    const r = (size - 1) / 2;
    for (let y = 0; y < h; y++) {
      let sum = 0;
      const o = y * w;
      for (let x = -r; x <= r; x++) sum += src[o + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) {
        tmp[o + x] = sum / size;
        sum += src[o + Math.min(w - 1, x + r + 1)] - src[o + Math.max(0, x - r)];
      }
    }
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let y = -r; y <= r; y++) sum += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
      for (let y = 0; y < h; y++) {
        dst[y * w + x] = sum / size;
        sum += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
      }
    }
    src = dst;
    if (pass < 2) dst = new Float32Array(w * h);
  }
  return { a: src, w, h };
}

/** exact-area resampling (down or up) into a new size */
function resize(p: Plane, w: number, h: number): Plane {
  const mid = plane(w, p.h);
  const kx = p.w / w;
  for (let x = 0; x < w; x++) {
    const a = x * kx;
    const b = Math.max(a + 1e-3, (x + 1) * kx);
    if (kx >= 1) {
      const i0 = Math.floor(a);
      const i1 = Math.min(p.w, Math.ceil(b));
      for (let y = 0; y < p.h; y++) {
        let s = 0;
        for (let i = i0; i < i1; i++) s += p.a[y * p.w + i] * (Math.min(b, i + 1) - Math.max(a, i));
        mid.a[y * w + x] = s / (b - a);
      }
    } else {
      const c = Math.max(0, Math.min(p.w - 1, (x + 0.5) * kx - 0.5));
      const i = Math.floor(c);
      const f = c - i;
      const j = Math.min(p.w - 1, i + 1);
      for (let y = 0; y < p.h; y++) mid.a[y * w + x] = p.a[y * p.w + i] * (1 - f) + p.a[y * p.w + j] * f;
    }
  }
  const out = plane(w, h);
  const ky = p.h / h;
  for (let y = 0; y < h; y++) {
    const a = y * ky;
    const b = Math.max(a + 1e-3, (y + 1) * ky);
    if (ky >= 1) {
      const i0 = Math.floor(a);
      const i1 = Math.min(p.h, Math.ceil(b));
      for (let x = 0; x < w; x++) {
        let s = 0;
        for (let i = i0; i < i1; i++) s += mid.a[i * w + x] * (Math.min(b, i + 1) - Math.max(a, i));
        out.a[y * w + x] = s / (b - a);
      }
    } else {
      const c = Math.max(0, Math.min(p.h - 1, (y + 0.5) * ky - 0.5));
      const i = Math.floor(c);
      const f = c - i;
      const j = Math.min(p.h - 1, i + 1);
      for (let x = 0; x < w; x++) out.a[y * w + x] = mid.a[i * w + x] * (1 - f) + mid.a[j * w + x] * f;
    }
  }
  return out;
}

/** grows the artwork by a hair, the way stitching is digitised a little wide so it does not sink into the cloth */
function grow(p: Plane, r: number): Plane {
  if (r < 0.4) return p;
  const b = blur(p, r * 0.9);
  const out = plane(p.w, p.h);
  for (let i = 0; i < out.a.length; i++) out.a[i] = Math.max(p.a[i], Math.min(1, Math.max(0, (b.a[i] - 0.1) * 4)));
  return out;
}

const bilinear = (p: Plane, x: number, y: number) => {
  if (x < 0 || y < 0 || x > p.w - 1 || y > p.h - 1) return 0;
  const i = x | 0;
  const j = y | 0;
  const fx = x - i;
  const fy = y - j;
  const i1 = i + 1 < p.w ? i + 1 : i;
  const j1 = j + 1 < p.h ? j + 1 : j;
  const o = j * p.w;
  const o1 = j1 * p.w;
  return (p.a[o + i] * (1 - fx) + p.a[o + i1] * fx) * (1 - fy) + (p.a[o1 + i] * (1 - fx) + p.a[o1 + i1] * fx) * fy;
};

const TO_LIN = (() => {
  const t = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    const c = i / 255;
    t[i] = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }
  return t;
})();
const toSrgb = (v: number) => {
  const c = v <= 0 ? 0 : v >= 1 ? 1 : v;
  return (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055) * 255;
};
const hexLin = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [TO_LIN[(n >> 16) & 255], TO_LIN[(n >> 8) & 255], TO_LIN[n & 255]];
};
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
/** the same sequence every time, so a rebuild gives the same picture */
const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};

/* ------------------------------------------------------------------ the mark, flat, at working size */

type Flat = { cover: Plane; tex: Plane; w: number; h: number };

/** threads run across each stroke: noise combed along that direction */
function comb(mask: Plane, strand: number): Plane {
  const { w, h } = mask;
  const soft = blur(mask, Math.max(0.8, strand * 1.6));
  const next = rng(7 + w);
  const noise = new Float32Array(w * h);
  for (let i = 0; i < noise.length; i++) noise[i] = next();
  // strands are thicker than a pixel on large marks
  const n = strand > 1.4 ? blur({ a: noise, w, h }, strand * 0.36).a : noise;
  const out = plane(w, h);
  const len = Math.max(2, Math.round(strand * 3.2));
  let sum = 0;
  let sq = 0;
  let cnt = 0;
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const o = y * w + x;
      if (mask.a[o] < 0.05) continue;
      let gx = soft.a[o + 1] - soft.a[o - 1];
      let gy = soft.a[o + w] - soft.a[o - w];
      const g = Math.hypot(gx, gy);
      if (g < 1e-4) {
        gx = 0.35;
        gy = 1;
      }
      const k = 1 / Math.hypot(gx, gy);
      gx *= k;
      gy *= k;
      let s = 0;
      for (let t = -len; t <= len; t++) {
        const xx = clamp(Math.round(x + gx * t), 0, w - 1);
        const yy = clamp(Math.round(y + gy * t), 0, h - 1);
        s += n[yy * w + xx];
      }
      s /= 2 * len + 1;
      out.a[o] = s;
      sum += s;
      sq += s * s;
      cnt++;
    }
  const mean = sum / Math.max(1, cnt);
  const sd = Math.sqrt(Math.max(1e-9, sq / Math.max(1, cnt) - mean * mean));
  for (let i = 0; i < out.a.length; i++) out.a[i] = mask.a[i] < 0.05 ? 1 : 1 + clamp((out.a[i] - mean) / sd, -2.2, 2.2) * 0.12;
  return out;
}

const GAP = 0.085;
/** height of each mark against its width */
export function markHeight(kind: Kind, art: Art, camel = 0.66) {
  const wm = art.word.mask;
  const cm = art.camel.mask;
  const word = wm.h / wm.w;
  const beast = cm.h / cm.w;
  return kind === "word" ? word : kind === "camel" ? beast : camel * beast + GAP + word;
}

function flat(kind: Kind, art: Art, width: number, pxmm: number, camelW: number, compensate: boolean, combed: boolean): Flat {
  const W = Math.max(12, Math.round(width));
  const H = Math.max(6, Math.round(width * markHeight(kind, art, camelW)));
  const cover = plane(W, H);
  const tex = plane(W, H);
  tex.a.fill(1);
  const put = (src: Plane, thread: Plane | null, x0: number, y0: number, w: number, h: number) => {
    const ww = Math.max(2, Math.round(w));
    const hh = Math.max(2, Math.round(h));
    // a tenth of a millimetre or so on every side, measured in the artwork's own pixels
    const r = compensate ? (0.13 * pxmm * src.w) / ww : 0;
    const m = resize(grow(src, Math.min(5, r)), ww, hh);
    let t: Plane;
    if (thread) {
      const wide = blur(thread, thread.w * 0.03);
      const d = plane(thread.w, thread.h);
      for (let i = 0; i < d.a.length; i++) d.a[i] = clamp(thread.a[i] / Math.max(0.05, wide.a[i]), 0.35, 1.5);
      t = resize(d, ww, hh);
    } else t = combed ? comb(m, 0.36 * pxmm) : { a: new Float32Array(ww * hh).fill(1), w: ww, h: hh };
    const ox = Math.round(x0);
    const oy = Math.round(y0);
    for (let y = 0; y < hh; y++)
      for (let x = 0; x < ww; x++) {
        const X = x + ox;
        const Y = y + oy;
        if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
        const o = Y * W + X;
        cover.a[o] = Math.max(cover.a[o], m.a[y * ww + x]);
        tex.a[o] = t.a[y * ww + x];
      }
  };
  const beast = art.camel.mask.h / art.camel.mask.w;
  const thread = combed ? art.camel.thread : null;
  if (kind === "word") put(art.word.mask, null, 0, 0, W, H);
  else if (kind === "camel") put(art.camel.mask, thread, 0, 0, W, H);
  else {
    const cw = W * camelW;
    const wh = (W * art.word.mask.h) / art.word.mask.w;
    // the ground line under the camel runs a touch right of its body: centre the pair by eye, not by box
    put(art.camel.mask, thread, (W - cw) / 2, 0, cw, cw * beast);
    put(art.word.mask, null, 0, H - wh, W, wh);
  }
  return { cover, tex, w: W, h: H };
}

/* ------------------------------------------------------------------ pressing */

const SS = 3;

/** Presses one mark into the picture. `place` is in pixels of this raster (see `toPixels`). */
export function pressMark(img: Raster, art: Art, m: PxMark) {
  const camelW = m.camel ?? 0.66;
  const labelled = m.finish === "label";
  const mm = m.mm ?? 90;
  const width = Math.hypot(m.ux, m.uy);
  const pxmm = width / mm; // photograph pixels per millimetre
  const inner = markHeight(m.kind, art, camelW);
  const padW = labelled ? (m.pad?.[0] ?? 1.34) : 1;
  const padH = labelled ? (m.pad?.[1] ?? inner + 0.3) : inner;

  /* where a point of the mark (u, v in mark widths from its centre) lands in the photograph */
  const bow = m.bow ?? 0;
  const wrap = m.wrap?.[0] ?? 0;
  const side = m.wrap?.[1] ?? 0;
  const arc = wrap > 0 ? Math.asin(clamp(wrap, 0, 0.98)) : 0;
  const land = (u: number, v: number): [number, number] => {
    let uu = u;
    if (arc) {
      const mid = side * (1 - wrap) * 1.2;
      const a = mid + u * 2 * arc;
      uu = (Math.sin(a) - Math.sin(mid)) / (Math.sin(mid + arc) - Math.sin(mid - arc));
    }
    const vv = v + bow * (1 - 4 * u * u) - bow * 0.5;
    return [m.cx + m.ux * uu + m.vx * vv, m.cy + m.uy * uu + m.vy * vv];
  };

  /* the area we work in: the mark and a margin for its shadow */
  let x0 = 1e9;
  let y0 = 1e9;
  let x1 = -1e9;
  let y1 = -1e9;
  for (let i = 0; i <= 12; i++)
    for (let j = 0; j <= 12; j++) {
      const [x, y] = land((i / 12 - 0.5) * padW, (j / 12 - 0.5) * padH);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
  const pad = Math.ceil(Math.max(6, 5 * pxmm, width * 0.12));
  const X0 = Math.max(0, Math.floor(x0) - pad);
  const Y0 = Math.max(0, Math.floor(y0) - pad);
  const X1 = Math.min(img.w, Math.ceil(x1) + pad);
  const Y1 = Math.min(img.h, Math.ceil(y1) + pad);
  const W = X1 - X0;
  const H = Y1 - Y0;
  if (W < 8 || H < 8) return;

  /* the photograph under the mark, in linear light, and how the cloth takes the light there */
  const R = plane(W, H);
  const G = plane(W, H);
  const B = plane(W, H);
  const Y = plane(W, H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const p = ((y + Y0) * img.w + x + X0) * img.ch;
      const o = y * W + x;
      R.a[o] = TO_LIN[img.data[p]];
      G.a[o] = TO_LIN[img.data[p + 1]];
      B.a[o] = TO_LIN[img.data[p + 2]];
      Y.a[o] = 0.2126 * R.a[o] + 0.7152 * G.a[o] + 0.0722 * B.a[o];
    }
  const folds = blur(Y, Math.max(2, width * 0.035));
  const sample: number[] = [];
  for (let j = 0; j < 21; j++)
    for (let i = 0; i < 21; i++) {
      const [x, y] = land((i / 20 - 0.5) * 0.96, (j / 20 - 0.5) * inner * 0.96);
      const ix = clamp(Math.round(x - X0), 0, W - 1);
      const iy = clamp(Math.round(y - Y0), 0, H - 1);
      sample.push(folds.a[iy * W + ix]);
    }
  sample.sort((a, b) => a - b);
  const mid = Math.max(1e-4, sample[sample.length >> 1]);
  const cling = m.cling ?? 0.8;
  const E = plane(W, H);
  for (let i = 0; i < E.a.length; i++) E.a[i] = clamp((folds.a[i] + mid * 0.06) / (mid * 1.06), 0.3, 2.4) ** cling;
  // the cloth's weave and grain, to let through a film and to match
  const near = blur(Y, 1.4);
  let gn = 0;
  let gc = 0;
  for (let i = 0; i < Y.a.length; i += 3) {
    const d = Y.a[i] / Math.max(1e-4, near.a[i]) - 1;
    if (Math.abs(d) < 0.5) {
      gn += d * d;
      gc++;
    }
  }
  const grain = Math.min(0.09, Math.sqrt(gn / Math.max(1, gc)));

  /* the mark laid into the picture at three times the size, following the cloth */
  const w3 = W * SS;
  const h3 = H * SS;
  const compensate = m.finish === "stitch" || m.finish === "transfer" || m.finish === "label" || m.finish === "foil";
  const art3 = flat(m.kind, art, width * SS, pxmm * SS, camelW, compensate, m.finish === "stitch");
  const cov = plane(w3, h3);
  const tex = plane(w3, h3);
  tex.a.fill(1);
  const lab = labelled ? plane(w3, h3) : null;
  const labU = labelled ? plane(w3, h3) : null;
  const labV = labelled ? plane(w3, h3) : null;
  const NU = 60;
  const NV = 60;
  const lift = m.finish === "stitch" || m.finish === "transfer" ? width * 0.012 : 0;
  const px = new Float32Array((NU + 1) * (NV + 1));
  const py = new Float32Array((NU + 1) * (NV + 1));
  for (let j = 0; j <= NV; j++)
    for (let i = 0; i <= NU; i++) {
      let [x, y] = land((i / NU - 0.5) * padW, (j / NV - 0.5) * padH);
      if (lift) {
        // a line crossing a fold bends with it
        const ix = clamp(Math.round(x - X0), 1, W - 2);
        const iy = clamp(Math.round(y - Y0), 1, H - 2);
        const s = Math.max(2, Math.round(width * 0.03));
        const gx = (folds.a[iy * W + Math.min(W - 1, ix + s)] - folds.a[iy * W + Math.max(0, ix - s)]) / mid;
        const gy = (folds.a[Math.min(H - 1, iy + s) * W + ix] - folds.a[Math.max(0, iy - s) * W + ix]) / mid;
        x += clamp(gx, -0.6, 0.6) * lift;
        y += clamp(gy, -0.6, 0.6) * lift;
      }
      px[j * (NU + 1) + i] = (x - X0) * SS;
      py[j * (NU + 1) + i] = (y - Y0) * SS;
    }
  const tri = (a: number, b: number, c: number, ua: number, va: number, ub: number, vb: number, uc: number, vc: number) => {
    const ax = px[a];
    const ay = py[a];
    const bx = px[b];
    const by = py[b];
    const cx = px[c];
    const cy = py[c];
    const den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(den) < 1e-6) return;
    const minx = Math.max(0, Math.ceil(Math.min(ax, bx, cx) - 0.5));
    const maxx = Math.min(w3 - 1, Math.floor(Math.max(ax, bx, cx) + 0.5));
    const miny = Math.max(0, Math.ceil(Math.min(ay, by, cy) - 0.5));
    const maxy = Math.min(h3 - 1, Math.floor(Math.max(ay, by, cy) + 0.5));
    for (let y = miny; y <= maxy; y++)
      for (let x = minx; x <= maxx; x++) {
        const l1 = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / den;
        const l2 = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / den;
        const l3 = 1 - l1 - l2;
        if (l1 < -0.001 || l2 < -0.001 || l3 < -0.001) continue;
        const u = l1 * ua + l2 * ub + l3 * uc; // in mark widths from the centre
        const v = l1 * va + l2 * vb + l3 * vc;
        const o = y * w3 + x;
        const sx = (u + 0.5) * art3.w - 0.5;
        const sy = (v / inner + 0.5) * art3.h - 0.5;
        cov.a[o] = bilinear(art3.cover, sx, sy);
        if (sx > 0 && sy > 0 && sx < art3.w - 1 && sy < art3.h - 1) tex.a[o] = art3.tex.a[(Math.round(sy) | 0) * art3.w + (Math.round(sx) | 0)];
        if (lab && labU && labV) {
          lab.a[o] = 1;
          labU.a[o] = u;
          labV.a[o] = v;
        }
      }
  };
  for (let j = 0; j < NV; j++)
    for (let i = 0; i < NU; i++) {
      const a = j * (NU + 1) + i;
      const u0 = (i / NU - 0.5) * padW;
      const u1 = ((i + 1) / NU - 0.5) * padW;
      const v0 = (j / NV - 0.5) * padH;
      const v1 = ((j + 1) / NV - 0.5) * padH;
      tri(a, a + 1, a + NU + 2, u0, v0, u1, v0, u1, v1);
      tri(a, a + NU + 2, a + NU + 1, u0, v0, u1, v1, u0, v1);
    }

  /* light on the raised thread, and the shadow it drops on the cloth */
  const mm3 = pxmm * SS;
  let [lx, ly] = m.light ?? [-0.8, -0.6];
  const ln = Math.hypot(lx, ly) || 1;
  lx /= ln;
  ly /= ln;
  const relief = (src: Plane, r: number) => {
    const b = blur(src, Math.max(0.7, r));
    const out = plane(w3, h3);
    const k = Math.max(0.7, r) * 1.6;
    for (let y = 1; y < h3 - 1; y++)
      for (let x = 1; x < w3 - 1; x++) {
        const o = y * w3 + x;
        out.a[o] = -((b.a[o + 1] - b.a[o - 1]) * lx + (b.a[o + w3] - b.a[o - w3]) * ly) * k;
      }
    return out;
  };
  const shadow = (src: Plane, d: number, s: number) => {
    const b = blur(src, Math.max(0.6, s));
    const out = plane(w3, h3);
    const dx = Math.round(-lx * d);
    const dy = Math.round(-ly * d);
    for (let y = 0; y < h3; y++) {
      const yy = clamp(y - dy, 0, h3 - 1);
      for (let x = 0; x < w3; x++) out.a[y * w3 + x] = b.a[yy * w3 + clamp(x - dx, 0, w3 - 1)];
    }
    return out;
  };

  const f = m.finish;
  const ink = hexLin(m.ink ?? "#efe6d3");
  const cloth = hexLin(m.cloth ?? "#1d1a17");
  const expo = m.expo ?? 0.78;
  const solid = m.solid ?? 1;
  const height = f === "stitch" ? 0.55 : f === "label" ? 0.5 : f === "mould" ? 0.8 : 0.16;
  const body = labelled && lab ? lab : cov;
  const rel = relief(body, height * mm3);
  const drop = f === "stitch" || f === "label" ? shadow(body, (f === "label" ? 0.9 : 0.7) * mm3, (f === "label" ? 0.7 : 0.5) * mm3) : f === "transfer" ? shadow(body, 0.16 * mm3, 0.16 * mm3) : null;
  const press = f === "stitch" ? relief(cov, 2.1 * mm3) : null;
  const dent = f === "deboss" || f === "foil" ? relief(cov, 0.35 * mm3) : null;
  const next = rng(11 + Math.round(m.cx));

  const lay = (oi: number, o3: number, x3: number, y3: number, acc: Float32Array) => {
    const c = cov.a[o3];
    const e = E.a[oi];
    let r = R.a[oi];
    let g = G.a[oi];
    let b = B.a[oi];
    const weave = clamp(Y.a[oi] / Math.max(1e-4, near.a[oi]), 0.55, 1.6);
    if (f === "stitch" || f === "transfer" || f === "label") {
      const s = drop ? drop.a[o3] : 0;
      const k = f === "stitch" ? 0.62 : f === "label" ? 0.6 : 0.28;
      const dark = 1 - k * s * (1 - (lab ? lab.a[o3] : c));
      const pucker = press ? 1 + clamp(-press.a[o3] * 0.5, -0.12, 0.12) * (1 - c) : 1;
      r *= dark * pucker;
      g *= dark * pucker;
      b *= dark * pucker;
    }
    if (lab && labU && labV && lab.a[o3] > 0) {
      // the label's own cloth: a fine damask with folded ends and two bar tacks
      const u = labU.a[o3];
      const v = labV.a[o3];
      const end = Math.min(0.5 * padW - Math.abs(u), 1) * mm;
      const top = Math.min(0.5 * padH - Math.abs(v), 1) * mm;
      const rib = 1 + 0.05 * Math.sin((v * mm * Math.PI * 2) / 0.5) * Math.min(1, mm3 / 4);
      const fold = end < 2.2 ? 0.86 + 0.14 * (end / 2.2) : 1;
      const lip = top < 0.5 ? 0.82 : 1;
      const tack = end > 1.1 && end < 1.75 && Math.abs(((v * mm * 1.1) % 1) + (v < 0 ? 1 : 0) - 0.5) < 0.34 ? 1.7 : 1;
      const lit = expo * e * rib * fold * lip * (1 + clamp(rel.a[o3], -0.6, 0.6) * 0.5);
      const tr = cloth[0] * lit * tack;
      const tg = cloth[1] * lit * tack;
      const tb = cloth[2] * lit * tack;
      // the lettering is woven in, so it sits level with the cloth and breaks a little on the weave
      const wv = c * (0.95 + 0.05 * Math.sin((v * mm * Math.PI * 2) / 0.5));
      r = tr * (1 - wv) + ink[0] * expo * e * 0.96 * wv;
      g = tg * (1 - wv) + ink[1] * expo * e * 0.96 * wv;
      b = tb * (1 - wv) + ink[2] * expo * e * 0.96 * wv;
    } else if (f === "stitch") {
      const lit = expo * e * tex.a[o3] * (1 + clamp(rel.a[o3], -0.75, 0.75) * 0.62);
      const a = Math.min(1, c * 1.06) * solid;
      r = r * (1 - a) + ink[0] * lit * a;
      g = g * (1 - a) + ink[1] * lit * a;
      b = b * (1 - a) + ink[2] * lit * a;
    } else if (f === "transfer") {
      const lit = expo * e * (0.55 + 0.45 * weave) * (1 + clamp(rel.a[o3], -0.5, 0.5) * 0.28);
      const a = c * 0.97 * solid;
      r = r * (1 - a) + ink[0] * lit * a;
      g = g * (1 - a) + ink[1] * lit * a;
      b = b * (1 - a) + ink[2] * lit * a;
    } else if (f === "foil" && dent) {
      const lit = expo * e ** 1.35 * (0.7 + 0.3 * weave);
      const edge = clamp(-dent.a[o3], -0.8, 0.8);
      const a = c * 0.94 * solid;
      const rim = 1 + edge * 0.45 * (1 - c * 0.5);
      r = (r * (1 - a) + ink[0] * lit * a) * rim;
      g = (g * (1 - a) + ink[1] * lit * a) * rim;
      b = (b * (1 - a) + ink[2] * lit * a) * rim;
    } else if (f === "deboss" && dent) {
      const edge = clamp(-dent.a[o3], -0.9, 0.9);
      const k = (1 - 0.34 * c * solid) * (1 + edge * 0.75);
      r *= k;
      g *= k;
      b *= k;
    } else if (f === "etch") {
      const a = c * 0.9 * solid;
      const lit = expo * (0.55 + 0.45 * e);
      r = r * (1 - a) + ink[0] * lit * a;
      g = g * (1 - a) + ink[1] * lit * a;
      b = b * (1 - a) + ink[2] * lit * a;
    } else if (f === "mould") {
      const k = (1 + clamp(rel.a[o3], -0.9, 0.9) * 0.9) * (1 + 0.1 * c);
      r *= k;
      g *= k;
      b *= k;
    }
    acc[0] += r;
    acc[1] += g;
    acc[2] += b;
    acc[3] += Math.max(c, lab ? lab.a[o3] : 0);
  };

  const outR = plane(W, H);
  const outG = plane(W, H);
  const outB = plane(W, H);
  const outA = plane(W, H);
  const acc = new Float32Array(4);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      acc.fill(0);
      const oi = y * W + x;
      for (let j = 0; j < SS; j++) for (let i = 0; i < SS; i++) lay(oi, (y * SS + j) * w3 + x * SS + i, x * SS + i, y * SS + j, acc);
      const n = SS * SS;
      outR.a[oi] = acc[0] / n;
      outG.a[oi] = acc[1] / n;
      outB.a[oi] = acc[2] / n;
      outA.a[oi] = acc[3] / n;
    }

  /* the lens: only what changed is softened to the photograph's own sharpness, then gets its grain */
  const soft = m.soft ?? 0.55;
  const dR = plane(W, H);
  const dG = plane(W, H);
  const dB = plane(W, H);
  for (let i = 0; i < dR.a.length; i++) {
    dR.a[i] = outR.a[i] - R.a[i];
    dG.a[i] = outG.a[i] - G.a[i];
    dB.a[i] = outB.a[i] - B.a[i];
  }
  const sR = blur(dR, soft);
  const sG = blur(dG, soft);
  const sB = blur(dB, soft);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const o = y * W + x;
      if (Math.abs(sR.a[o]) + Math.abs(sG.a[o]) + Math.abs(sB.a[o]) < 1e-5) continue;
      const n = 1 + (next() + next() - 1) * grain * 1.1 * outA.a[o];
      const p = ((y + Y0) * img.w + x + X0) * img.ch;
      img.data[p] = clamp(Math.round(toSrgb((R.a[o] + sR.a[o]) * n)), 0, 255);
      img.data[p + 1] = clamp(Math.round(toSrgb((G.a[o] + sG.a[o]) * n)), 0, 255);
      img.data[p + 2] = clamp(Math.round(toSrgb((B.a[o] + sB.a[o]) * n)), 0, 255);
    }
}

export type PxMark = Omit<Placement, "at" | "w" | "rot" | "down"> & { cx: number; cy: number; ux: number; uy: number; vx: number; vy: number };

/**
 * A placement in the pixels of a crop: `src` is the whole photograph's size in the pixels this crop is shown at,
 * `ox, oy` the crop's top left in those pixels.
 */
export function toPixels(p: Placement, srcW: number, srcH: number, ox: number, oy: number): PxMark {
  const a = ((p.rot ?? 0) * Math.PI) / 180;
  const [da, ds] = p.down ?? [(p.rot ?? 0) + 90, 1];
  const d = (da * Math.PI) / 180;
  const L = p.w * srcW;
  return { ...p, cx: p.at[0] * srcW - ox, cy: p.at[1] * srcH - oy, ux: Math.cos(a) * L, uy: Math.sin(a) * L, vx: Math.cos(d) * L * ds, vy: Math.sin(d) * L * ds };
}

/**
 * Takes something out of a plain stretch of cloth (a mark that was photographed in): the hole is filled from its rim,
 * then given the weave of the cloth beside it. `hole` and `from` are [x, y, w, h] in pixels; `from` has the hole's size.
 */
export function mend(img: Raster, hole: [number, number, number, number], from: [number, number]) {
  const [hx, hy, w, h] = hole.map(Math.round);
  const [fx, fy] = from.map(Math.round);
  const feather = Math.max(4, Math.round(Math.min(w, h) * 0.06));
  for (let c = 0; c < 3; c++) {
    const v = plane(w, h);
    const at = (x: number, y: number) => TO_LIN[img.data[((y + hy) * img.w + x + hx) * img.ch + c]];
    // averages along the rim, so the weave's own noise is not dragged across
    const n = 4;
    const top = new Float32Array(w);
    const bot = new Float32Array(w);
    const lef = new Float32Array(h);
    const rig = new Float32Array(h);
    for (let x = 0; x < w; x++) {
      let a = 0;
      let b = 0;
      for (let k = 0; k < n; k++) {
        a += at(x, k);
        b += at(x, h - 1 - k);
      }
      top[x] = a / n;
      bot[x] = b / n;
    }
    for (let y = 0; y < h; y++) {
      let a = 0;
      let b = 0;
      for (let k = 0; k < n; k++) {
        a += at(k, y);
        b += at(w - 1 - k, y);
      }
      lef[y] = a / n;
      rig[y] = b / n;
    }
    const s = Math.max(3, Math.min(w, h) * 0.05);
    const T = blur({ a: top, w, h: 1 }, s).a;
    const D = blur({ a: bot, w, h: 1 }, s).a;
    const L = blur({ a: lef, w: h, h: 1 }, s).a;
    const Q = blur({ a: rig, w: h, h: 1 }, s).a;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const dt = 1 / (y + 1);
        const db = 1 / (h - y);
        const dl = 1 / (x + 1);
        const dr = 1 / (w - x);
        v.a[y * w + x] = (T[x] * dt + D[x] * db + L[y] * dl + Q[y] * dr) / (dt + db + dl + dr);
      }
    const base = blur(v, 3);
    const patch = plane(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) patch.a[y * w + x] = TO_LIN[img.data[((y + fy) * img.w + x + fx) * img.ch + c]];
    const low = blur(patch, Math.max(3, Math.min(w, h) * 0.07));
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const o = y * w + x;
        const e = Math.min(x, y, w - 1 - x, h - 1 - y) / feather;
        const k = e >= 1 ? 1 : e * e * (3 - 2 * e);
        const p = ((y + hy) * img.w + x + hx) * img.ch + c;
        const nv = Math.max(0, base.a[o] * (patch.a[o] / Math.max(1e-4, low.a[o])));
        img.data[p] = clamp(Math.round(toSrgb(TO_LIN[img.data[p]] * (1 - k) + nv * k)), 0, 255);
      }
  }
}

/**
 * Clone: covers something at an edge (a badge on a sleeve's outline) with the same edge from further along. `at` and
 * `from` are the two centres in pixels, `r` the oval's radii, `tilt` its lean and `turn` how much the edge bends between
 * the two places, both in degrees. The colour is matched along the rim.
 */
export function clone(img: Raster, at: [number, number], from: [number, number], r: [number, number], tilt = 0, turn = 0) {
  const ct = Math.cos((tilt * Math.PI) / 180);
  const st = Math.sin((tilt * Math.PI) / 180);
  const cu = Math.cos((turn * Math.PI) / 180);
  const su = Math.sin((turn * Math.PI) / 180);
  const R = Math.ceil(Math.max(r[0], r[1]) * 1.3);
  const n = 2 * R + 1;
  const src = new Float32Array(n * n * 3);
  const far = new Float32Array(n * n);
  const X = Math.round(at[0]);
  const Y = Math.round(at[1]);
  const sum = [0, 0, 0, 0, 0, 0];
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const dx = i - R;
      const dy = j - R;
      const o = j * n + i;
      far[o] = Math.hypot((dx * ct + dy * st) / r[0], (dy * ct - dx * st) / r[1]);
      if (far[o] > 1.3) continue;
      const fx = clamp(from[0] + dx * cu - dy * su, 0, img.w - 1.001);
      const fy = clamp(from[1] + dx * su + dy * cu, 0, img.h - 1.001);
      const x0 = Math.floor(fx);
      const y0 = Math.floor(fy);
      const ax = fx - x0;
      const ay = fy - y0;
      for (let c = 0; c < 3; c++) {
        const g = (x: number, y: number) => TO_LIN[img.data[(y * img.w + x) * img.ch + c]];
        src[o * 3 + c] = (g(x0, y0) * (1 - ax) + g(x0 + 1, y0) * ax) * (1 - ay) + (g(x0, y0 + 1) * (1 - ax) + g(x0 + 1, y0 + 1) * ax) * ay;
        if (far[o] > 1 && X + dx >= 0 && Y + dy >= 0 && X + dx < img.w && Y + dy < img.h) {
          sum[c] += src[o * 3 + c];
          sum[c + 3] += g(X + dx, Y + dy);
        }
      }
    }
  const gain = [0, 1, 2].map((c) => clamp(sum[c + 3] / Math.max(1e-6, sum[c]), 0.6, 1.6));
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const o = j * n + i;
      const x = X + i - R;
      const y = Y + j - R;
      if (far[o] >= 1 || x < 0 || y < 0 || x >= img.w || y >= img.h) continue;
      const e = clamp((1 - far[o]) / 0.22, 0, 1);
      const k = e * e * (3 - 2 * e);
      for (let c = 0; c < 3; c++) {
        const p = (y * img.w + x) * img.ch + c;
        img.data[p] = clamp(Math.round(toSrgb(TO_LIN[img.data[p]] * (1 - k) + src[o * 3 + c] * gain[c] * k)), 0, 255);
      }
    }
}

/**
 * Heal: an outline (pixels) is filled with the texture found `shift` away, and the tone of the rim is carried inward, so
 * the patch takes the light of the place it covers.
 */
export function heal(img: Raster, area: [number, number][], shift: [number, number]) {
  const xs = area.map((p) => p[0]);
  const ys = area.map((p) => p[1]);
  const x0 = Math.floor(Math.min(...xs)) - 2;
  const y0 = Math.floor(Math.min(...ys)) - 2;
  const w = Math.ceil(Math.max(...xs)) + 3 - x0;
  const h = Math.ceil(Math.max(...ys)) + 3 - y0;
  const inside = new Uint8Array(w * h);
  const rim = new Float32Array(w * h * 3);
  const sx = Math.round(shift[0]);
  const sy = Math.round(shift[1]);
  const g = (x: number, y: number, c: number) => img.data[(clamp(y, 0, img.h - 1) * img.w + clamp(x, 0, img.w - 1)) * img.ch + c];
  for (let j = 1; j < h - 1; j++)
    for (let i = 1; i < w - 1; i++) {
      const px = x0 + i + 0.5;
      const py = y0 + j + 0.5;
      let c = false;
      for (let a = 0, b = area.length - 1; a < area.length; b = a++) {
        const [xa, ya] = area[a];
        const [xb, yb] = area[b];
        if (ya > py !== yb > py && px < ((xb - xa) * (py - ya)) / (yb - ya) + xa) c = !c;
      }
      inside[j * w + i] = c ? 1 : 0;
    }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!inside[j * w + i]) for (let c = 0; c < 3; c++) rim[(j * w + i) * 3 + c] = g(x0 + i, y0 + j, c) - g(x0 + i + sx, y0 + j + sy, c);
  // the rim is noisy cloth: softened before it is carried inward
  const m = rim.slice();
  for (let j = 1; j < h - 1; j++)
    for (let i = 1; i < w - 1; i++) {
      const o = j * w + i;
      if (inside[o]) continue;
      for (let c = 0; c < 3; c++) {
        let s = 0;
        let k = 0;
        for (let v = -4; v <= 4; v++)
          for (let u = -4; u <= 4; u++) {
            const a = i + u;
            const b = j + v;
            if (a < 0 || b < 0 || a >= w || b >= h || inside[b * w + a]) continue;
            s += rim[(b * w + a) * 3 + c];
            k++;
          }
        m[o * 3 + c] = s / k;
      }
    }
  const om = 2 / (1 + Math.sin(Math.PI / (Math.min(w, h) + 1)));
  for (let k = 0; k < 4 * Math.max(w, h); k++)
    for (let j = 1; j < h - 1; j++)
      for (let i = 1; i < w - 1; i++) {
        const o = j * w + i;
        if (!inside[o]) continue;
        for (let c = 0; c < 3; c++) {
          const p = o * 3 + c;
          m[p] += om * ((m[p - 3] + m[p + 3] + m[p - w * 3] + m[p + w * 3]) / 4 - m[p]);
        }
      }
  const out: number[] = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (inside[j * w + i]) for (let c = 0; c < 3; c++) out.push(((y0 + j) * img.w + x0 + i) * img.ch + c, clamp(Math.round(g(x0 + i + sx, y0 + j + sy, c) + m[(j * w + i) * 3 + c]), 0, 255));
  for (let i = 0; i < out.length; i += 2) img.data[out[i]] = out[i + 1];
}

/**
 * Bridge: what lies between two rows is drawn over from the cloth above to the cloth below, following a sleeve's outline
 * (`edge`: where it is at the first row, half way and at the last). `span` = how far to reach inside and outside of it.
 */
export function bridge(img: Raster, rows: [number, number], edge: [number, number, number], span: [number, number]) {
  const y0 = Math.round(rows[0]);
  const y1 = Math.round(rows[1]);
  const H = y1 - y0;
  const [a0, am, a1] = edge;
  const g = (x: number, y: number, c: number) => {
    const u = clamp(x, 0, img.w - 1.001);
    const i = Math.floor(u);
    const p = (y * img.w + i) * img.ch + c;
    return img.data[p] * (1 - u + i) + img.data[p + img.ch] * (u - i);
  };
  const near = (x: number, y: number, c: number, dir: number, slope: number) => {
    let s = 0;
    for (let k = 0; k < 6; k++) s += g(x + dir * k * slope, y + dir * k, c);
    return s / 6;
  };
  const s0 = (am - a0) / (H / 2);
  const s1 = (a1 - am) / (H / 2);
  const out: number[] = [];
  let seed = 7;
  for (let j = 1; j < H; j++) {
    const t = j / H;
    const e = a0 * (1 - t) * (1 - 2 * t) + 4 * am * t * (1 - t) + a1 * t * (2 * t - 1);
    const q = t * t * (3 - 2 * t);
    for (let x = Math.floor(e - span[0]); x <= Math.ceil(e + span[1]); x++) {
      const d = x - e;
      const k = clamp((d + span[0]) / 12, 0, 1) * clamp((span[1] - d) / 5, 0, 1);
      seed = (seed * 16807) % 2147483647;
      const n = (seed / 2147483647 - 0.5) * 3;
      for (let c = 0; c < 3; c++) {
        const p = ((y0 + j) * img.w + x) * img.ch + c;
        const v = near(a0 + d, y0, c, -1, s0) * (1 - q) + near(a1 + d, y1, c, 1, s1) * q + n;
        out.push(p, clamp(Math.round(img.data[p] * (1 - k) + v * k), 0, 255));
      }
    }
  }
  for (let i = 0; i < out.length; i += 2) img.data[out[i]] = out[i + 1];
}

/** One repair, noted in fractions of the whole original (radii and reach in fractions of its width). */
export type Repair =
  | { hole: [number, number, number, number]; from: [number, number] }
  | { at: [number, number]; from: [number, number]; r: [number, number]; tilt?: number; turn?: number }
  | { area: [number, number][]; shift: [number, number] }
  | { rows: [number, number]; edge: [number, number, number]; span: [number, number] };

export function repair(img: Raster, m: Repair, W: number, H: number, ox: number, oy: number) {
  if ("hole" in m) mend(img, [m.hole[0] * W - ox, m.hole[1] * H - oy, m.hole[2] * W, m.hole[3] * H], [m.from[0] * W - ox, m.from[1] * H - oy]);
  else if ("at" in m) clone(img, [m.at[0] * W - ox, m.at[1] * H - oy], [m.from[0] * W - ox, m.from[1] * H - oy], [m.r[0] * W, m.r[1] * W], m.tilt, m.turn);
  else if ("area" in m) heal(img, m.area.map(([x, y]) => [x * W - ox, y * H - oy]), [m.shift[0] * W, m.shift[1] * H]);
  else bridge(img, [m.rows[0] * H - oy, m.rows[1] * H - oy], [m.edge[0] * W - ox, m.edge[1] * W - ox, m.edge[2] * W - ox], [m.span[0] * W, m.span[1] * W]);
}

/** Reads the official artwork into planes. `rgba` = pixels of the camel, its silhouette and the letters mask. */
export function readArt(camel: Raster, silhouette: Raster, letters: Raster, box: { lx: readonly [number, number]; ly: readonly [number, number] }): Art {
  const cm = plane(silhouette.w, silhouette.h);
  const ct = plane(camel.w, camel.h);
  for (let i = 0; i < cm.a.length; i++) cm.a[i] = silhouette.data[i * silhouette.ch + silhouette.ch - 1] / 255;
  for (let i = 0; i < ct.a.length; i++) {
    const p = i * camel.ch;
    ct.a[i] = (0.2126 * camel.data[p] + 0.7152 * camel.data[p + 1] + 0.0722 * camel.data[p + 2]) / 255;
    if (camel.data[p + camel.ch - 1] < 20) ct.a[i] = 0.75;
  }
  const w = box.lx[1] - box.lx[0];
  const h = box.ly[1] - box.ly[0];
  const wm = plane(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) wm.a[y * w + x] = letters.data[((y + box.ly[0]) * letters.w + x + box.lx[0]) * letters.ch + letters.ch - 1] / 255;
  return { camel: { mask: cm, thread: ct }, word: { mask: wm } };
}
