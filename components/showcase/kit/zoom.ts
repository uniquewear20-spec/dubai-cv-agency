// A closer look at one cell of a 2x2 grid image, cut from the same file: fx and fy are the centre of the look as
// fractions of the cell, k its size as a fraction of the cell's shorter side, r its width over its height.
export function zoom(src: string, fx: number, fy: number, k: number, r = 1): string {
  if (!src.startsWith("crop:")) return src;
  const [url, box] = src.split("#");
  const [W, H, x, y, w, h] = box.split(",").map(Number);
  const side = k * Math.min(w, h);
  const cw = Math.min(w, r >= 1 ? side : side * r), ch = Math.min(h, r >= 1 ? side / r : side);
  const cx = Math.min(x + w - cw, Math.max(x, x + fx * w - cw / 2)), cy = Math.min(y + h - ch, Math.max(y, y + fy * h - ch / 2));
  return `${url}#${W},${H},${[cx, cy, cw, ch].map(Math.round).join(",")}`;
}
