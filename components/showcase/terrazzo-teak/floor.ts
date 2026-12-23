"use client";

// A terrazzo floor you finish by hand. Under the grey skin of a fresh pour lies the real mix: rubbing grinds it open,
// rubbing again brings up the shine, as it does in the workshop. Chips are thrown largest first and never overlap.

export type Recipe = { binder: string; chips: [string, string, number][]; size: number };
const rng = (n: number) => () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const make = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; };

export class Floor {
  private c: CanvasRenderingContext2D; private W = 1; private H = 1; private raw!: HTMLCanvasElement; private open!: HTMLCanvasElement; private shine!: HTMLCanvasElement;
  private a!: readonly [HTMLCanvasElement, CanvasRenderingContext2D]; private b!: readonly [HTMLCanvasElement, CanvasRenderingContext2D]; private t!: readonly [HTMLCanvasElement, CanvasRenderingContext2D];
  private grid = new Float32Array(48 * 24); private raf = 0; private last: [number, number] | null = null; private auto = 0;
  constructor(private el: HTMLCanvasElement, private mix: Recipe, private onDone: (v: number) => void) { this.c = el.getContext("2d")!; this.size(); }
  size() {
    const b = this.el.getBoundingClientRect(), k = Math.min(1.5, devicePixelRatio || 1), w = Math.round(b.width * k), h = Math.round(b.height * k); if (w < 2 || (w === this.W && h === this.H)) return;
    this.W = this.el.width = w; this.H = this.el.height = h; this.a = make(w, h); this.b = make(w, h); this.t = make(w, h); this.grid.fill(0); this.skin(); this.pour(this.mix); this.onDone(0);
  }
  stop() { cancelAnimationFrame(this.raf); cancelAnimationFrame(this.auto); }
  private get R() { return Math.max(46, Math.min(this.W * 0.075, 120)); }
  /** The skin of cement that covers everything before the first grind. */
  private skin() {
    const [c, x] = make(this.W, this.H), r = rng(5); x.fillStyle = "#9d978d"; x.fillRect(0, 0, this.W, this.H);
    for (let i = 0; i < 90; i++) { const px = r() * this.W, py = r() * this.H, s = (0.06 + r() * 0.22) * this.W, g = x.createRadialGradient(px, py, 0, px, py, s); g.addColorStop(0, r() > 0.5 ? "rgba(178,172,161,.28)" : "rgba(120,114,104,.26)"); g.addColorStop(1, "rgba(150,144,134,0)"); x.fillStyle = g; x.fillRect(px - s, py - s, s * 2, s * 2); }
    for (let i = 0; i < this.W * this.H * 0.006; i++) { x.fillStyle = r() > 0.55 ? `rgba(70,66,60,${0.08 + r() * 0.2})` : `rgba(226,221,211,${0.08 + r() * 0.2})`; x.fillRect(r() * this.W, r() * this.H, 1 + r() * 1.6, 1 + r() * 1.6); }
    // Marks of the float that levelled it.
    x.lineWidth = 1.4; for (let i = 0; i < 26; i++) { const px = r() * this.W, py = r() * this.H, s = (0.1 + r() * 0.16) * this.W; x.strokeStyle = `rgba(${r() > 0.5 ? "205,199,188" : "112,106,97"},.3)`; for (let k = 0; k < 7; k++) { x.beginPath(); x.arc(px, py + s, s + k * 5, Math.PI * (1.2 + r() * 0.05), Math.PI * (1.7 + r() * 0.08)); x.stroke(); } }
    this.raw = c;
  }
  pour(m: Recipe) {
    this.mix = m; const { W, H } = this, k = W / 1400, r = rng(1207), [c, x] = make(W, H);
    x.fillStyle = m.binder; x.fillRect(0, 0, W, H);
    for (let i = 0; i < W * H * 0.0022; i++) { x.fillStyle = r() > 0.5 ? "rgba(255,255,255,.18)" : "rgba(60,48,36,.13)"; x.fillRect(r() * W, r() * H, 1.4, 1.4); }
    const range = [[2.6, 9, 1.9], [4, 26, 2.6], [9, 74, 1.5]][m.size], S = range[1] * 2 * Math.max(0.55, k), cols = Math.ceil(W / S), cell = new Map<number, [number, number, number][]>(), total = m.chips.reduce((s, q) => s + q[2], 0) || 1;
    const fits = (px: number, py: number, s: number) => { const gx = Math.floor(px / S), gy = Math.floor(py / S); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const [a, b, d] of cell.get((gy + j) * 4096 + gx + i) ?? []) if ((a - px) ** 2 + (b - py) ** 2 < ((d + s) * (m.size === 2 ? 0.86 : 0.93)) ** 2) return false; return true; };
    const tries = m.chips.length ? [26000, 17000, 9000][m.size] : 0; void cols;
    for (let i = 0; i < tries; i++) {
      const f = 1 - i / tries, s = (range[0] + (range[1] - range[0]) * Math.pow(f, range[2]) * (0.55 + r() * 0.5)) * Math.max(0.55, k), px = r() * W, py = r() * H; if (!fits(px, py, s)) continue;
      const key = Math.floor(py / S) * 4096 + Math.floor(px / S); (cell.get(key) ?? cell.set(key, []).get(key)!).push([px, py, s]);
      let pick = r() * total, q = 0; while (q < m.chips.length - 1 && (pick -= m.chips[q][2]) > 0) q++;
      const metal = m.chips[q][1] === "Brass", [cr, cg, cb] = rgb(m.chips[q][0]), l = 0.86 + r() * 0.26, n = metal ? 4 : 5 + Math.floor(r() * 4), rot = r() * 6.28, flat = metal ? 0.35 + r() * 0.3 : 0.68 + r() * 0.32, size = metal ? Math.min(s, 11 * Math.max(0.6, k)) : s;
      const P = Array.from({ length: n }, (_, z): [number, number] => { const a = (z / n) * 6.283 + (r() - 0.5) * 0.7, d = size * (0.78 + r() * 0.3); const ex = Math.cos(a) * d, ey = Math.sin(a) * d * flat; return [px + ex * Math.cos(rot) - ey * Math.sin(rot), py + ex * Math.sin(rot) + ey * Math.cos(rot)]; });
      x.beginPath(); P.forEach(([u, v], z) => (z ? x.lineTo(u, v) : x.moveTo(u, v))); x.closePath(); x.fillStyle = `rgb(${[cr, cg, cb].map((v) => Math.min(255, Math.round(v * l))).join(",")})`; x.fill();
      if (size > 9 * k && !metal) { x.save(); x.clip(); x.lineWidth = Math.max(0.7, size * 0.05); for (let v = 0; v < 1 + r() * 3; v++) { x.strokeStyle = r() > 0.4 ? "rgba(255,255,255,.3)" : "rgba(50,36,24,.22)"; x.beginPath(); const y0 = py - size + r() * size * 2; x.moveTo(px - size, y0); x.bezierCurveTo(px - size * 0.3, y0 + (r() - 0.5) * size, px + size * 0.3, y0 + (r() - 0.5) * size * 1.4, px + size, y0 + (r() - 0.5) * size); x.stroke(); } x.restore(); }
      if (metal) { x.strokeStyle = "rgba(255,240,200,.75)"; x.lineWidth = 0.9; x.beginPath(); x.moveTo(P[0][0], P[0][1]); x.lineTo(P[1][0], P[1][1]); x.stroke(); }
    }
    // Ground open: the same mix, still dull and scratched.
    const [g, y] = make(W, H); y.filter = "saturate(.55) brightness(.92) contrast(.86)"; y.drawImage(c, 0, 0); y.filter = "none"; y.fillStyle = "rgba(214,208,197,.24)"; y.fillRect(0, 0, W, H); y.lineWidth = 0.8;
    for (let i = 0; i < W * 0.7; i++) { const px = r() * W, py = r() * H, s = 20 + r() * 60, a = r() * 6.28; y.strokeStyle = `rgba(255,255,255,${0.05 + r() * 0.12})`; y.beginPath(); y.arc(px, py, s, a, a + 0.7 + r()); y.stroke(); }
    // Polished: full colour, and a window reflected in it.
    x.globalCompositeOperation = "soft-light"; const lit = x.createLinearGradient(0, 0, W, H); lit.addColorStop(0, "rgba(255,250,238,.5)"); lit.addColorStop(0.5, "rgba(255,255,255,0)"); lit.addColorStop(1, "rgba(60,40,24,.3)"); x.fillStyle = lit; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "source-over";
    x.save(); x.filter = `blur(${Math.round(16 * k)}px)`; x.fillStyle = "rgba(255,253,246,.2)"; for (let i = 0; i < 3; i++) { x.beginPath(); const u = W * (0.5 + i * 0.13); x.moveTo(u, -20); x.lineTo(u + W * 0.1, -20); x.lineTo(u + W * 0.1 - H * 0.55, H + 20); x.lineTo(u - H * 0.55, H + 20); x.fill(); } x.restore();
    this.shine = c; this.open = g; this.draw();
  }
  private dab(x: number, y: number, force = 1) {
    const R = this.R; for (const [m, v] of [[this.a[1], 0.5], [this.b[1], 0.15]] as const) { const g = m.createRadialGradient(x, y, R * 0.15, x, y, R); g.addColorStop(0, `rgba(0,0,0,${Math.min(1, v * force)})`); g.addColorStop(0.72, `rgba(0,0,0,${Math.min(1, v * force * 0.8)})`); g.addColorStop(1, "rgba(0,0,0,0)"); m.fillStyle = g; m.fillRect(x - R, y - R, R * 2, R * 2); }
    const gx = 48 / this.W, gy = 24 / this.H; for (let j = Math.max(0, Math.floor((y - R) * gy)); j <= Math.min(23, Math.floor((y + R) * gy)); j++) for (let i = Math.max(0, Math.floor((x - R) * gx)); i <= Math.min(47, Math.floor((x + R) * gx)); i++) if (Math.hypot((i + 0.5) / gx - x, (j + 0.5) / gy - y) < R * 0.86) { const o = j * 48 + i, q = 0.13 * force; this.grid[o] = Math.min(1, this.grid[o] + q * (1 - this.grid[o] * 0.4)); }
  }
  rub(px: number, py: number, start = false) {
    const k = this.W / this.el.getBoundingClientRect().width, x = px * k, y = py * k;
    if (start || !this.last) { this.last = [x, y]; this.dab(x, y); } else { const [u, v] = this.last, d = Math.hypot(x - u, y - v), n = Math.floor(d / (this.R * 0.28)); for (let i = 1; i <= n; i++) this.dab(u + ((x - u) * i) / n, v + ((y - v) * i) / n); if (n) this.last = [x, y]; }
    this.draw(); this.onDone(this.done());
  }
  lift() { this.last = null; }
  done() { return this.grid.reduce((a, v) => a + Math.min(1, v / 0.8), 0) / this.grid.length; }
  /** The workshop finishes it, in wide even passes. */
  finish(tell: (x: number, y: number) => void, end: () => void) {
    cancelAnimationFrame(this.auto); const rows = Math.ceil(this.H / (this.R * 0.95)), t0 = performance.now(), T = 3600, k = this.W / this.el.getBoundingClientRect().width; let was = 0;
    const step = (now: number) => { const q = Math.min(1, (now - t0) / T), from = was, n = 26; was = q; for (let i = 1; i <= n; i++) { const p = (from + ((q - from) * i) / n) * rows, row = Math.min(rows - 1, Math.floor(p)), f = p - row, x = (row % 2 ? 1 - f : f) * this.W, y = (row + 0.5) * (this.H / rows); this.dab(x, y, 2.4); if (i === n) tell(x / k, y / k); } this.draw(); this.onDone(q >= 1 ? 1 : this.done()); if (q < 1) this.auto = requestAnimationFrame(step); else { this.b[1].fillStyle = "#000"; this.b[1].fillRect(0, 0, this.W, this.H); this.grid.fill(1); this.draw(); end(); } };
    this.auto = requestAnimationFrame(step);
  }
  again() { cancelAnimationFrame(this.auto); this.a[1].clearRect(0, 0, this.W, this.H); this.b[1].clearRect(0, 0, this.W, this.H); this.grid.fill(0); this.draw(); this.onDone(0); }
  private draw() {
    if (this.raf) return;
    this.raf = requestAnimationFrame(() => {
      this.raf = 0; const { c, W, H } = this, [tc, t] = this.t; c.drawImage(this.raw, 0, 0);
      for (const [m, src] of [[this.a[0], this.open], [this.b[0], this.shine]] as const) { t.globalCompositeOperation = "source-over"; t.clearRect(0, 0, W, H); t.drawImage(m, 0, 0); t.globalCompositeOperation = "source-in"; t.drawImage(src, 0, 0); c.drawImage(tc, 0, 0); }
    });
  }
}
