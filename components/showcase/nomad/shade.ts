"use client";

// Shading for embroidery laid over a photograph. A mark is drawn from the master files, so on its own it is flat:
// the same brightness across a fold as on the crest of it. This reads the cloth under the mark and makes a
// soft-light map from it (mid-grey where the cloth is at its average light, darker in its folds and shadows,
// lighter where it catches the light), which the mark lays over its thread so the stitches sink into the folds
// and rise with the light, as real embroidery does.

import { sized } from "@/lib/showcase/media";

const images = new Map<string, Promise<HTMLImageElement>>();
const maps = new Map<string, Promise<string>>();

function load(src: string): Promise<HTMLImageElement> {
  const url = sized(src, 1200);
  let p = images.get(url);
  if (!p) {
    p = new Promise((res, rej) => {
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.decoding = "async";
      im.onload = () => res(im);
      im.onerror = rej;
      im.src = url;
    });
    images.set(url, p);
    p.catch(() => images.delete(url));
  }
  return p;
}

/**
 * The shading map for a region of a photograph, as a PNG data URL. `box` is the region's centre and size as fractions
 * of the photograph's width (x, w) and height (y, h).
 */
export function shadeMap(src: string, box: { x: number; y: number; w: number; h: number }, size = 160): Promise<string> {
  const key = `${src}|${box.x.toFixed(4)}|${box.y.toFixed(4)}|${box.w.toFixed(4)}|${box.h.toFixed(4)}`;
  let p = maps.get(key);
  if (p) return p;
  p = load(src).then((im) => {
    const W = im.naturalWidth, H = im.naturalHeight;
    const sx = (box.x - box.w / 2) * W, sy = (box.y - box.h / 2) * H, sw = box.w * W, sh = box.h * H;
    const ow = size, oh = Math.max(8, Math.round((size * sh) / Math.max(1, sw)));
    const c = document.createElement("canvas");
    c.width = ow;
    c.height = oh;
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(im, sx, sy, sw, sh, 0, 0, ow, oh);
    const d = g.getImageData(0, 0, ow, oh);
    const px = d.data;
    const n = ow * oh;
    const lum = new Float32Array(n);
    let mean = 0;
    for (let i = 0, k = 0; k < n; i += 4, k++) {
      const l = 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2];
      lum[k] = l;
      mean += l;
    }
    mean /= n;
    const span = mean + 14;
    for (let i = 0, k = 0; k < n; i += 4, k++) {
      const t = Math.max(-1, Math.min(1, (lum[k] - mean) / span));
      const v = Math.round(128 + t * 112);
      px[i] = px[i + 1] = px[i + 2] = v;
      px[i + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    return c.toDataURL("image/png");
  });
  maps.set(key, p);
  p.catch(() => maps.delete(key));
  return p;
}
