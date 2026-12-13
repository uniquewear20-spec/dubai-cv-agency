import { CAMEL_IMG, LOCKUP, WORDMARK_IMG as WM } from "@/lib/showcase/nomad-brand";
import type { Mark } from "@/lib/showcase/nomad";

const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = src;
  });

/**
 * The official camel (and wordmark, for the full signature) stitched into a cut-out figure: each mark is the exact
 * master silhouette filled with its thread colour, set on the cloth with a soft contact shadow. Marks are fractions
 * of the figure. Returns a new image URL, or the original if anything fails.
 */
export async function stitchOnto(url: string, marks: Mark[]): Promise<string> {
  try {
    const [base, camel, letters] = await Promise.all([load(url), load(CAMEL_IMG.mask), load(WM.letters)]);
    const W = base.naturalWidth, H = base.naturalHeight;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d");
    if (!g) return url;
    g.drawImage(base, 0, 0);
    const LW = WM.lx[1] - WM.lx[0], LH = WM.ly[1] - WM.ly[0];
    const camelW = LOCKUP.camelW * LW, camelH = (camelW * CAMEL_IMG.h) / CAMEL_IMG.w, gap = LOCKUP.gap * LW;
    for (const m of marks) {
      const lock = m.kind !== "camel";
      const bw = lock ? LW : CAMEL_IMG.w, bh = lock ? camelH + gap + LH : CAMEL_IMG.h;
      const s = (m.w * W) / bw;
      const mw = Math.max(1, Math.round(bw * s)), mh = Math.max(1, Math.round(bh * s));
      const t = document.createElement("canvas");
      t.width = mw;
      t.height = mh;
      const tg = t.getContext("2d");
      if (!tg) continue;
      if (lock) {
        tg.drawImage(camel, ((LW - camelW) / 2) * s, 0, camelW * s, camelH * s);
        tg.drawImage(letters, -WM.lx[0] * s, (camelH + gap - WM.ly[0]) * s, WM.w * s, WM.h * s);
      } else tg.drawImage(camel, 0, 0, mw, mh);
      tg.globalCompositeOperation = "source-in";
      tg.fillStyle = m.thread ?? (m.tone === "ink" ? "#3f2c1e" : "#cbbb98");
      tg.fillRect(0, 0, mw, mh);
      const px = mw / 34;
      g.save();
      g.translate(m.x * W, m.y * H);
      g.rotate(((m.rot ?? 0) * Math.PI) / 180);
      g.globalAlpha = m.alpha ?? 0.92;
      g.shadowColor = "rgba(0, 0, 0, 0.55)";
      g.shadowBlur = 1.2 * px;
      g.shadowOffsetY = 0.8 * px;
      g.drawImage(t, -mw / 2, -mh / 2);
      g.restore();
    }
    const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, "image/webp", 0.92));
    return blob ? URL.createObjectURL(blob) : url;
  } catch {
    return url;
  }
}
