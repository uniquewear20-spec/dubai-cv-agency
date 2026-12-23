"use client";

// A desert road at night, seen over the bonnet. The page's scroll is the distance; the headlights find each sign in the
// dark, and the signs are bilingual, as they are on every road here. Drawn in perspective on a canvas, in metres.

import type { Sign } from "@/lib/showcase/khayyal-spec";

const GAP = 190, FIRST = 205;
export const signAt = (i: number) => FIRST + i * GAP;
export const LENGTH = (n: number) => signAt(n - 1) + 40;
const rng = (n: number) => () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
const bend = (s: number) => Math.sin(s * 0.0043) * 0.0005 + Math.sin(s * 0.0017 + 1.2) * 0.0004;
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

export class Road {
  target = 0; paint = "#a98a55";
  private c: CanvasRenderingContext2D; private W = 1; private H = 1; private dpr = 1; private d = 0; private t = 0; private last = 0; private raf = 0; private seen = true; private head = 0; private calm: boolean;
  private stars: [number, number, number][]; private dune: number[][]; private io: IntersectionObserver;
  constructor(private el: HTMLCanvasElement, private signs: Sign[], private latin: string, private arabic: string) {
    this.c = el.getContext("2d")!; this.calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = rng(31); this.stars = Array.from({ length: 420 }, () => [r() * 6.283, r() * r() * 0.98, 0.4 + r() * r() * 1.5]);
    this.dune = [0, 1].map((k) => { const p = [r() * 6, r() * 6, r() * 6]; return Array.from({ length: 241 }, (_, i) => { const a = (i / 240) * 6.283 * (k ? 5 : 3); return (0.5 + 0.5 * Math.sin(a + p[0])) ** 1.6 * 0.6 + (0.5 + 0.5 * Math.sin(a * 2.7 + p[1])) ** 2 * 0.3 + 0.1 * Math.sin(a * 6.1 + p[2]); }); });
    this.io = new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; if (this.seen) this.wake(); }); this.io.observe(el); this.size();
  }
  size() { const b = this.el.getBoundingClientRect(); this.W = Math.max(1, b.width); this.H = Math.max(1, b.height); this.dpr = this.slow ? 1 : Math.min(1.75, devicePixelRatio || 1); this.el.width = Math.round(this.W * this.dpr); this.el.height = Math.round(this.H * this.dpr); this.wake(); }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; this.seen = false; this.io.disconnect(); }
  wake() { if (!this.raf && this.seen) { this.last = performance.now(); this.raf = requestAnimationFrame(this.frame); } }
  private frame = (now: number) => {
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.raf = 0; if (!this.calm) this.t += dt;
    const was = this.d; this.d += (this.target - this.d) * (this.calm ? 1 : Math.min(1, dt * 7)); this.head += bend(this.d) * (this.d - was);
    const still = Math.abs(this.target - this.d) < 0.05;
    // Standing still, only the dust and the engine move: half the frames are enough.
    if (!still || this.rest++ % 2 === 0) {
      const t0 = performance.now(); this.draw(); this.cost.push(performance.now() - t0 + Math.max(0, dt * 1000 - 34));
      if (!this.slow && this.cost.length > 30) { const m = this.cost.reduce((a, v) => a + v, 0) / this.cost.length; this.cost = []; if (m > 14) { this.slow = true; this.size(); return; } }
    }
    if (this.seen && (!this.calm || !still)) this.raf = requestAnimationFrame(this.frame);
  };
  private slow = false; private cost: number[] = []; private rest = 0;
  private get f() { return Math.max(this.W * 0.92, this.H * 0.62); }
  private get hz() { return this.H * 0.47 + (this.calm ? 0 : Math.sin(this.t * 2.1) * 0.5 + Math.sin(this.d * 0.31) * 0.9); }
  /** Metres to pixels: x to the right of the road's middle, h above it, z ahead. */
  private at(x: number, h: number, z: number): [number, number] { const o = 0.5 * bend(this.d + z * 0.5) * z * z; return [this.W / 2 + (this.f * (x - 1.8 + o)) / z, this.hz + (this.f * (1.18 - h)) / z]; }
  private quad(x0: number, x1: number, z0: number, z1: number, fill: string) { const c = this.c, a = this.at(x0, 0, z0), b = this.at(x1, 0, z0), d = this.at(x1, 0, z1), e = this.at(x0, 0, z1); c.fillStyle = fill; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.fill(); }
  private lamp(z: number) { return Math.exp(-Math.max(0, z - 7) / 46) * Math.min(1, Math.max(0.15, (z - 2) / 5)); }
  private sky() {
    const { c, W, H, f } = this, hz = this.hz, g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, "#04050a"); g.addColorStop(0.7, "#0a0c14"); g.addColorStop(1, "#1b1a1f"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const turn = this.head * f; c.fillStyle = "#f3ead8";
    for (const [a, v, r] of this.stars) { const x = ((((a / 6.283) * W * 3 - turn) % (W * 3)) + W * 3) % (W * 3) - W; if (x < -4 || x > W + 4) continue; c.globalAlpha = 0.35 + 0.65 * (r / 1.9); c.fillRect(x, hz * (1 - v) * 0.98 - 6, r, r); }
    c.globalAlpha = 1;
    const mx = W * 0.77 - turn * 0.9, my = hz * 0.3, mr = Math.max(13, W * 0.014), glow = c.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 9); glow.addColorStop(0, "rgba(236,214,166,.24)"); glow.addColorStop(1, "rgba(236,214,166,0)"); c.fillStyle = glow; c.fillRect(mx - mr * 9, my - mr * 9, mr * 18, mr * 18);
    c.save(); c.beginPath(); c.arc(mx, my, mr, 0, 7); c.clip(); c.fillStyle = "#f2e3c0"; c.fillRect(mx - mr, my - mr, mr * 2, mr * 2); c.fillStyle = "#0a0c14"; c.beginPath(); c.arc(mx + mr * 0.52, my - mr * 0.24, mr * 0.96, 0, 7); c.fill(); c.restore();
    this.dune.forEach((d, k) => { const h = H * (k ? 0.05 : 0.085), w = W * (k ? 2.2 : 3), o = ((((turn * (k ? 1 : 0.94)) % w) + w) % w); c.fillStyle = k ? "#0f0e10" : "#141318"; c.beginPath(); c.moveTo(0, hz + 2); for (let x = 0; x <= W + 8; x += 8) { const u = (((x + o) % w) / w) * 240, i = Math.floor(u), q = d[i] + (d[(i + 1) % 240] - d[i]) * (u - i); c.lineTo(x, hz + 1 - q * h); } c.lineTo(W, hz + 2); c.fill(); });
  }
  private ground() {
    const { c, W, H } = this; c.fillStyle = "#0d0c0c"; c.fillRect(0, this.hz, W, H - this.hz);
    let z = 240; const mix = (a: number[], l: number) => `rgb(${a.map((v, i) => Math.round([12, 11, 12][i] + v * l)).join(",")})`;
    while (z > 1.3) {
      const n = z * 0.93, l = this.lamp((z + n) / 2), y0 = this.at(0, 0, z)[1], y1 = this.at(0, 0, n)[1], grain = 0.9 + 0.1 * Math.sin((this.d + z) * 0.9);
      const [cx] = this.at(1.8, 0, n), half = (this.f * 17) / n, g = c.createLinearGradient(cx - half, 0, cx + half, 0), lit = mix([132, 101, 62], l * grain), dark = mix([132, 101, 62], l * 0.06); g.addColorStop(0, dark); g.addColorStop(0.28, mix([132, 101, 62], l * 0.5)); g.addColorStop(0.5, lit); g.addColorStop(0.76, mix([132, 101, 62], l * 0.62)); g.addColorStop(1, dark); c.fillStyle = g; c.fillRect(0, y0 - 0.5, W, y1 - y0 + 1);
      this.quad(-5.4, 5.4, z, n, mix([74, 72, 72], l * (0.965 + 0.035 * Math.sin((this.d + z) * 2.3)))); this.quad(-5.06, -4.86, z, n, mix([225, 168, 62], l * 1.05)); this.quad(4.86, 5.06, z, n, mix([225, 168, 62], l * 1.05)); z = n;
    }
    for (let k = Math.ceil((this.d - 4) / 12); k * 12 - this.d < 150; k++) { const a = Math.max(1.5, k * 12 - this.d), b = k * 12 - this.d + 4; if (b < 1.6) continue; const l = this.lamp((a + b) / 2); this.quad(-0.09, 0.09, b, a, `rgba(240,234,220,${Math.min(1, l * 1.2 + 0.03)})`); const [x, y] = this.at(-0.0, 0.02, Math.max(1.6, k * 12 + 8 - this.d)); c.fillStyle = `rgba(255,214,120,${Math.min(1, l * 1.6)})`; const s = Math.max(1, (this.f * 0.07) / Math.max(1.6, k * 12 + 8 - this.d)); if (k * 12 + 8 - this.d > 3) c.fillRect(x - s / 2, y - s / 2, s, s * 0.6); }
    // Reflectors along the edge, and sand blowing across in the beam.
    for (let k = Math.ceil((this.d + 3) / 25); k * 25 - this.d < 200; k++) for (const s of [-6.6, 6.6]) { const q = k * 25 - this.d, l = Math.min(1, this.lamp(q) * 2.2), a = this.at(s, 0, q), b = this.at(s, 0.95, q), w = Math.max(1, (this.f * 0.1) / q); c.fillStyle = `rgba(210,204,192,${l * 0.55})`; c.fillRect(a[0] - w / 2, b[1], w, a[1] - b[1]); c.fillStyle = `rgba(255,${s > 0 ? 196 : 240},${s > 0 ? 92 : 220},${l})`; c.fillRect(a[0] - w * 0.4, b[1] + (a[1] - b[1]) * 0.1, w * 0.8, Math.max(1.4, w * 1.5)); }
    if (!this.calm) { c.lineCap = "round"; for (let i = 0; i < 26; i++) { const q = ((((i * 7.31 - this.d * 1) % 62) + 62) % 62) + 4, x = (((this.t * (3.4 + (i % 5)) + i * 5.7) % 30) + 30) % 30 - 15, l = this.lamp(q) * 0.2 * Math.max(0, 1 - Math.abs(x) / 14), a = this.at(x - 2.4, 0.05 + (i % 3) * 0.05, q + 0.8), m = this.at(x - 1, 0.16, q + 0.3), b = this.at(x + 0.6, 0.04, q); c.strokeStyle = `rgba(222,186,132,${l})`; c.lineWidth = Math.max(0.8, (this.f * 0.05) / q); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1], b[0], b[1]); c.stroke(); } }
  }
  private sign(s: Sign, z: number) {
    const { c } = this, tall = this.W < this.H * 0.9, over = s.wide || tall, w = over ? (tall ? 6.2 : 9.4) : 6.6, h = over && !tall ? 3.5 : 3.7, x = over ? (tall ? 1.8 : 0) - w / 2 : 6.9, base = over ? 5.1 : 1.5, R = Math.min(1.12, 1.5 * Math.exp(-Math.max(0, z - 16) / 52)) * Math.min(1, Math.max(0, (z - 3) / 6));
    const [px, py] = this.at(x, base + h, z), k = this.f / z / 100, g = (v: number, a = 1) => `rgba(${[v, v * 0.97, v * 0.9].map((q) => Math.round(Math.min(255, q * R))).join(",")},${a})`;
    c.save(); c.translate(px, py); c.scale(k, k); const W = w * 100, H = h * 100; c.globalAlpha = Math.min(1, Math.max(0, (215 - z) / 40));
    const post = `rgb(${[92, 90, 86].map((v) => Math.round(8 + v * R * 0.8)).join(",")})`; c.fillStyle = post; if (over) { const a = tall ? 520 : 170; c.fillRect(-a, H * 0.45, W + a * 2, 16); c.fillRect(-a, H * 0.78, W + a * 2, 12); c.fillRect(-a - 18, H * 0.4, 26, base * 100 + H); c.fillRect(W + a - 8, H * 0.4, 26, base * 100 + H); } else { c.fillRect(W * 0.2, H, 20, base * 100); c.fillRect(W * 0.8, H, 20, base * 100); }
    c.beginPath(); c.roundRect(0, 0, W, H, 26); c.fillStyle = `rgb(${[20, 58, 42].map((v) => Math.round(9 + v * R * 1.25)).join(",")})`; c.fill(); c.lineWidth = 9; c.strokeStyle = g(238); c.beginPath(); c.roundRect(15, 15, W - 30, H - 30, 16); c.stroke();
    c.fillStyle = g(250); c.textBaseline = "alphabetic"; const fit = (t: string, size: number, fam: string, weight: number, room: number) => { c.font = `${weight} ${size}px ${fam}`; const m = c.measureText(t).width; if (m > room) c.font = `${weight} ${(size * room) / m}px ${fam}`; };
    const half = W / 2 - 60; c.direction = "ltr"; c.textAlign = "left"; fit(s.name.en, 40, this.latin, 500, half + 10); c.fillText(s.name.en, 48, 84); c.direction = "rtl"; c.textAlign = "right"; fit(s.name.ar, 48, this.arabic, 600, half); c.fillText(s.name.ar, W - 48, 84);
    c.fillStyle = g(238); c.fillRect(48, 108, W - 96, 5); c.fillStyle = `rgba(${[255, 206, 110].map((q) => Math.round(q * Math.min(1, R * 1.04))).join(",")},1)`; c.direction = "ltr"; c.textAlign = "left"; fit(s.v, 176, this.latin, 600, W * 0.56); c.fillText(s.v, 44, H - 62); const nw = c.measureText(s.v).width;
    c.fillStyle = g(250); const room = W - nw - 130; c.direction = "rtl"; c.textAlign = "right"; fit(s.unit.ar, 44, this.arabic, 500, room); c.fillText(s.unit.ar, W - 48, H - 128); c.direction = "ltr"; fit(s.unit.en, 36, this.latin, 400, room); c.fillText(s.unit.en, W - 48, H - 66); c.restore();
  }
  private bonnet() {
    const { c, W, H } = this, [r, g, b] = hex(this.paint), y = H * (W < H * 0.9 ? 0.93 : 0.875), j = this.calm ? 0 : Math.sin(this.t * 31) * 0.35, s = (v: number) => `rgb(${[r, g, b].map((q) => Math.round(Math.min(255, q * v))).join(",")})`, wide = W < H * 0.9 ? 1.5 : 1, X = (u: number) => W / 2 + (u - 0.5) * W * wide;
    c.save(); c.translate(0, j); const sh = c.createLinearGradient(0, y - H * 0.05, 0, H); sh.addColorStop(0, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(0,0,0,.85)"); c.fillStyle = sh; c.fillRect(0, y - H * 0.05, W, H * 0.2);
    c.beginPath(); c.moveTo(X(0.03), H + 4); c.bezierCurveTo(X(0.1), y + H * 0.045, X(0.2), y + H * 0.006, X(0.33), y); c.bezierCurveTo(X(0.43), y - H * 0.012, X(0.57), y - H * 0.012, X(0.67), y); c.bezierCurveTo(X(0.8), y + H * 0.006, X(0.9), y + H * 0.045, X(0.97), H + 4); c.closePath();
    const p = c.createLinearGradient(0, y - 8, 0, H); p.addColorStop(0, s(0.62)); p.addColorStop(0.16, s(0.3)); p.addColorStop(1, s(0.09)); c.fillStyle = p; c.fill(); c.lineWidth = 2; c.strokeStyle = s(1.25); c.stroke();
    for (const [a, z, v] of [[0.33, 0.435, 0.75], [0.67, 0.565, 0.75], [0.475, 0.492, 0.4], [0.525, 0.508, 0.4]]) { c.strokeStyle = s(v); c.lineWidth = 2.2; c.beginPath(); c.moveTo(X(a), H + 2); c.quadraticCurveTo(X((a + z) / 2 + (a < 0.5 ? 0.012 : -0.012)), y + (H - y) * 0.45, X(z), y - H * 0.007); c.stroke(); }
    c.restore();
  }
  private draw() {
    const { c, W, H } = this; c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); this.sky(); this.ground();
    const v = c.createRadialGradient(W * 0.52, this.hz + H * 0.16, H * 0.12, W * 0.52, this.hz + H * 0.16, Math.max(W, H) * 0.62); v.addColorStop(0, "rgba(4,4,6,0)"); v.addColorStop(0.55, "rgba(4,4,6,.3)"); v.addColorStop(1, "rgba(4,4,6,.88)"); c.fillStyle = v; c.fillRect(0, this.hz, W, H - this.hz);
    for (let i = this.signs.length - 1; i >= 0; i--) { const z = signAt(i) - this.d; if (z > 2.4 && z < 215) this.sign(this.signs[i], z); }
    this.bonnet();
  }
}
