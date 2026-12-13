"use client";

// Cut-outs made in the browser. The campaign figures and studio pieces are photographed on a green ground; this
// keys the green to transparency and crops the result to the subject, so a figure stands with its soles on the
// bottom edge. The ground is found by colour (green to teal hues with real chroma, so black cloth is never taken
// for it) and flooded in from the frame's edges, so nothing inside the figure is cut. Results are cached.

const cache = new Map<string, Promise<KeyedImage>>();

export type KeyedImage = { url: string; w: number; h: number };

/** Resized copy of a Higgsfield still, so the browser never decodes the full 4K file just to key it. */
export function sizedHF(url: string, w: number): string {
  if (!/cloudfront\.net\/.+_min\.webp$/.test(url)) return url;
  return `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(url)}&w=${w}&q=90`;
}

const hueOf = (r: number, g: number, b: number, C: number, mx: number) => (mx === g ? 60 * ((b - r) / C + 2) : mx === b ? 60 * ((r - g) / C + 4) : 60 * (((g - b) / C + 6) % 6));

function key(px: Uint8ClampedArray, W: number, H: number) {
  const N = W * H;
  // the ground's own hue, read from a band round the frame (green grounds drift from lime to teal)
  const hs: number[] = [];
  const band = Math.max(2, Math.round(W * 0.03));
  for (let y = 0; y < H; y += 2)
    for (let x = 0; x < W; x += 2) {
      if (x > band && x < W - band && y > band && y < H - band) continue;
      const i = (y * W + x) * 4, r = px[i], g = px[i + 1], b = px[i + 2];
      const mx = Math.max(r, g, b), C = mx - Math.min(r, g, b);
      if (C > 18) hs.push(hueOf(r, g, b, C, mx));
    }
  hs.sort((a, b) => a - b);
  const lo = hs.length ? Math.max(55, hs[Math.floor(hs.length * 0.05)] - 12) : 75;
  const hi = hs.length ? Math.min(215, hs[Math.floor(hs.length * 0.95)] + 12) : 195;
  const sc = new Float32Array(N);
  for (let p = 0, i = 0; p < N; p++, i += 4) {
    const r = px[i], g = px[i + 1], b = px[i + 2];
    const mx = r > g ? (r > b ? r : b) : g > b ? g : b;
    const mn = r < g ? (r < b ? r : b) : g < b ? g : b;
    const C = mx - mn;
    if (C < 8 || mx === r) continue;
    const h = hueOf(r, g, b, C, mx);
    const hw = h < lo - 12 ? 0 : h < lo ? (h - lo + 12) / 12 : h <= hi ? 1 : h < hi + 12 ? (hi + 12 - h) / 12 : 0;
    const cw = C <= 14 ? 0 : C >= 36 ? 1 : (C - 14) / 22;
    sc[p] = hw * cw;
  }
  // flood the ground in from the frame's edges
  const bg = new Uint8Array(N);
  const q = new Int32Array(N);
  let qh = 0, qt = 0;
  const push = (p: number) => {
    if (!bg[p] && sc[p] > 0.3) {
      bg[p] = 1;
      q[qt++] = p;
    }
  };
  for (let x = 0; x < W; x++) {
    push(x);
    push((H - 1) * W + x);
  }
  for (let y = 0; y < H; y++) {
    push(y * W);
    push(y * W + W - 1);
  }
  while (qh < qt) {
    const p = q[qh++], x = p % W;
    if (x > 0) push(p - 1);
    if (x < W - 1) push(p + 1);
    if (p >= W) push(p - W);
    if (p < N - W) push(p + W);
  }
  // pockets of ground the flood could not reach (between an arm and the body) when they are unmistakably green
  for (let p = 0; p < N; p++) if (!bg[p] && sc[p] > 0.85) bg[p] = 1;
  // a 3 px band round the ground, where green light spills onto the subject's edge
  let near = bg;
  for (let k = 0; k < 3; k++) {
    const nx = new Uint8Array(N);
    for (let p = 0; p < N; p++) {
      if (near[p]) {
        nx[p] = 1;
        continue;
      }
      const x = p % W;
      nx[p] = (x > 0 && near[p - 1]) || (x < W - 1 && near[p + 1]) || (p >= W && near[p - W]) || (p < N - W && near[p + W]) ? 1 : 0;
    }
    near = nx;
  }
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let p = 0, i = 0; p < N; p++, i += 4) {
    const x = p % W, y = (p / W) | 0;
    let a: number;
    if (bg[p]) a = 1 - Math.min(1, sc[p] * 1.6);
    else {
      const near = (x > 0 && bg[p - 1]) || (x < W - 1 && bg[p + 1]) || (y > 0 && bg[p - W]) || (y < H - 1 && bg[p + W]);
      a = near ? 1 - sc[p] * 0.7 : 1;
    }
    if (a < 1 || near[p]) {
      // despill the edge: green never brighter than the stronger of red and blue
      const m = px[i] > px[i + 2] ? px[i] : px[i + 2];
      if (px[i + 1] > m) px[i + 1] = m;
      // and the teal of a blue-green ground pulled back towards red
      if (sc[p] > 0.2 && px[i + 2] > px[i]) px[i + 2] = (px[i + 2] + px[i]) >> 1;
    }
    // the shadowed green floor round the feet: too dark for the key, still plainly green. Gone, and any green tint
    // left on the soles pulled back to neutral
    // (dark cloth with a faint green cast is kept whole and only neutralised, never punched through)
    const mx = px[i] > px[i + 2] ? px[i] : px[i + 2];
    const gd = px[i + 1] - mx;
    if (gd > Math.max(y > H * 0.7 ? 10 : 18, px[i + 1] * 0.25)) a = 0;
    else if (y > H * 0.7 && gd > 0) px[i + 1] = mx;
    px[i + 3] = a <= 0 ? 0 : a >= 1 ? 255 : Math.round(a * 255);
  }
  // thin leftovers round the feet (a cable, a strip of floor tape, a grey ghost of the ground) are narrower than any
  // shoe: an opening of the matte over the bottom of the frame takes them away and keeps the outline of the soles
  const top = Math.floor(H * 0.78), rows = H - top, r = Math.max(2, Math.round(H * 0.0028));
  let m = new Uint8ClampedArray(W * rows);
  for (let q = 0; q < W * rows; q++) m[q] = px[(top * W + q) * 4 + 3];
  const pass = (src: Uint8ClampedArray, horiz: boolean, lo: boolean) => {
    const out = new Uint8ClampedArray(src.length);
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < W; x++) {
        let v = lo ? 255 : 0;
        for (let k = -r; k <= r; k++) {
          const xx = horiz ? x + k : x, yy = horiz ? y : y + k;
          if (xx < 0 || xx >= W || yy < 0 || yy >= rows) continue;
          const s = src[yy * W + xx];
          if (lo ? s < v : s > v) v = s;
        }
        out[y * W + x] = v;
      }
    return out;
  };
  m = pass(pass(pass(pass(m, true, true), false, true), true, false), false, false);
  for (let q = 0; q < W * rows; q++) {
    const i = (top * W + q) * 4 + 3;
    if (m[q] < px[i]) px[i] = m[q];
  }
  // and the specks left standing on their own there (the dots of a broken tape line): any small island that does
  // not reach up to the legs goes
  const lab = new Uint8Array(W * rows), minArea = Math.round((H * 0.012) ** 2), stack: number[] = [], comp: number[] = [];
  const on = (q: number) => px[(top * W + q) * 4 + 3] >= 8;
  for (let q0 = 0; q0 < W * rows; q0++) {
    if (lab[q0] || !on(q0)) continue;
    comp.length = 0;
    let reachesTop = false;
    lab[q0] = 1;
    stack.push(q0);
    while (stack.length) {
      const c = stack.pop()!;
      comp.push(c);
      const cx = c % W, cy = (c / W) | 0;
      if (cy === 0) reachesTop = true;
      if (cx > 0 && !lab[c - 1] && on(c - 1)) { lab[c - 1] = 1; stack.push(c - 1); }
      if (cx < W - 1 && !lab[c + 1] && on(c + 1)) { lab[c + 1] = 1; stack.push(c + 1); }
      if (cy > 0 && !lab[c - W] && on(c - W)) { lab[c - W] = 1; stack.push(c - W); }
      if (cy < rows - 1 && !lab[c + W] && on(c + W)) { lab[c + W] = 1; stack.push(c + W); }
    }
    if (!reachesTop && comp.length < minArea) for (const c of comp) px[(top * W + c) * 4 + 3] = 0;
  }
  for (let p = 0, i = 3; p < N; p++, i += 4) {
    if (px[i] <= 140) continue;
    const x = p % W, y = (p / W) | 0;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  return x1 < 0 ? null : { x0, y0, x1, y1 };
}

/**
 * Keys `src` and crops to the subject with a small margin (none below it). `maxH` caps the working height.
 * Returns an object URL to a transparent WebP, and its size.
 */
export function keyGreen(src: string, maxH = 1500, pad = 0.012): Promise<KeyedImage> {
  const k = `${src}|${maxH}|${pad}`;
  const hit = cache.get(k);
  if (hit) return hit;
  const job = (async () => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.src = sizedHF(src, Math.round(maxH * 0.75));
    await img.decode();
    const s = Math.min(1, maxH / img.naturalHeight);
    const W = Math.round(img.naturalWidth * s), H = Math.round(img.naturalHeight * s);
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(img, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H);
    const box = key(d.data, W, H);
    g.putImageData(d, 0, 0);
    let out: HTMLCanvasElement = c;
    if (box) {
      const p = Math.round(pad * H);
      const bx = Math.max(0, box.x0 - p), by = Math.max(0, box.y0 - p);
      const bw = Math.min(W, box.x1 + p + 1) - bx, bh = Math.min(H, box.y1 + 1) - by;
      out = document.createElement("canvas");
      out.width = bw;
      out.height = bh;
      out.getContext("2d")!.drawImage(c, bx, by, bw, bh, 0, 0, bw, bh);
    }
    const blob: Blob = await new Promise((res, rej) => out.toBlob((b) => (b ? res(b) : rej(new Error("toBlob"))), "image/webp", 0.92));
    return { url: URL.createObjectURL(blob), w: out.width, h: out.height };
  })();
  cache.set(k, job);
  job.catch(() => cache.delete(k));
  return job;
}

/** A transparent 1 x 1 pixel, shown until a cut-out is ready. */
export const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
