"use client";

// Hair you can touch: a head of hair seen from behind, drawn strand by strand on a canvas. One set of strands answers to
// six services: it is cut at a line, blown about, painted, braided, massaged and glossed. The ring of light across the
// crown is the salon's own name, a hala.

export type Mode = "cut" | "blow" | "colour" | "braid" | "scalp" | "gloss";
export type RGB = [number, number, number];
type Strand = { i: number; u: number; j: number; k: number; lay: 0 | 1 | 2; w: number; from: number; g?: CanvasGradient };
type Bit = { x: number; y: number; l: number; vx: number; vy: number; a: number; va: number; age: number; c: string };

const SEG = 12;
const rng = (n: number) => () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

export class Hair {
  len = 0.76; wave = 0; curl = 0; braid = 0; tight = 0; glow = 1; tint: RGB | null = null;
  private at = { len: 0.76, wave: 0, curl: 0, braid: 0, tight: 0, glow: 1 };
  private c: CanvasRenderingContext2D; private W = 1; private H = 1; private dpr = 1; private s: Strand[] = []; private raf = 0; private t = 0; private last = 0; private dirty = true; private seen = true;
  private paint: Float32Array; private bits: Bit[] = []; private rings: { x: number; y: number; t: number }[] = [];
  private p = { x: 0, y: 0, on: 0, to: 0 }; private calm: boolean; private io: IntersectionObserver;
  constructor(private el: HTMLCanvasElement, private mode: Mode) {
    this.c = el.getContext("2d")!;
    this.calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = rng(77), N: [0 | 1 | 2, number][] = el.clientWidth < 420 ? [[0, 80], [1, 110], [2, 150]] : [[0, 120], [1, 170], [2, 250]];
    for (const [lay, n] of N) for (let i = 0; i < n; i++) this.s.push({ i: 0, u: Math.max(-1, Math.min(1, ((i + r() * 0.9) / n) * 2 - 1)), j: r() * 2 - 1, k: r(), lay, w: (lay === 0 ? 3.6 : lay === 1 ? 2.3 : 1.35) * (0.8 + r() * 0.5), from: lay === 2 ? r() * r() * 0.55 : r() * 0.2 });
    // Neighbours overlap in a different order each time, as hair does.
    this.s.sort((a, b) => a.lay - b.lay || a.k - b.k); this.s.forEach((x, i) => { x.i = i; });
    this.paint = new Float32Array(this.s.length * SEG * 4);
    this.io = new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; if (this.seen) this.wake(); });
    this.io.observe(el); this.size();
  }
  size() {
    const b = this.el.getBoundingClientRect(); this.W = Math.max(1, b.width); this.H = Math.max(1, b.height); this.dpr = this.thin ? 1 : Math.min(2, devicePixelRatio || 1); this.g0 = null;
    this.el.width = Math.round(this.W * this.dpr); this.el.height = Math.round(this.H * this.dpr); this.dirty = true; this.kept = false; this.wake();
  }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; this.seen = false; this.io.disconnect(); }
  touch() { this.dirty = true; this.wake(); }
  pointer(x: number, y: number, on: boolean) { this.p.x = x; this.p.y = y; this.p.to = on ? 1 : 0; if (this.mode === "gloss") this.dirty = true; this.wake(); }
  press(x: number, y: number) { if (!this.calm) this.rings.push({ x, y, t: this.t }); this.glow = Math.min(1.75, this.glow + 0.05); this.wake(); }
  /** Where the tips are, in pixels from the top. */
  tips() { return this.H * this.len; }
  /** Cutting: the pieces below the line fall. */
  cut(to: number) {
    const was = this.len; this.len = to;
    if (to < was - 0.004 && !this.calm) for (let i = 0; i < Math.min(26, (was - to) * 420); i++) { const s = this.s[Math.floor(Math.random() * this.s.length)], x = this.x(s, 1, this.H * was); this.bits.push({ x, y: this.H * to + Math.random() * 8, l: 10 + Math.random() * Math.min(60, (was - to) * this.H * 2), vx: (Math.random() - 0.5) * 60, vy: 20 + Math.random() * 60, a: (Math.random() - 0.5) * 0.4, va: (Math.random() - 0.5) * 5, age: 0, c: `rgba(${this.tone(s, 0.95, ...this.xy(s, 0.95)).map(Math.round).join(",")},.95)` }); }
    this.touch();
  }
  brush(x: number, y: number, c: RGB, r = 34) {
    this.s.forEach((s, i) => { if (s.lay === 0) return; for (let k = 0; k < SEG; k++) { const [px, py] = this.xy(s, (k + 0.5) / SEG); const d = Math.hypot(px - x, (py - y) * 0.7); if (d < r) this.lay(i, k, c, 0.5 * (1 - d / r) + 0.12); } });
    this.touch();
  }
  private lay(i: number, k: number, c: RGB, a: number) { const o = (i * SEG + k) * 4, P = this.paint, was = P[o + 3], n = Math.min(1, was + a * (1 - was * 0.35)), t = n ? Math.min(1, a / Math.max(a, n) + (was ? 0 : 1)) : 1; for (let q = 0; q < 3; q++) P[o + q] = was ? P[o + q] + (c[q] - P[o + q]) * t : c[q]; P[o + 3] = n; }
  pattern(kind: "none" | "roots" | "all" | "balayage", c: RGB) {
    this.paint.fill(0);
    if (kind !== "none") this.s.forEach((s, i) => { for (let k = 0; k < SEG; k++) { const f = (k + 0.5) / SEG; const a = kind === "all" ? 0.94 : kind === "roots" ? Math.max(0, 1 - f * 3.4) : (s.k > 0.36 || Math.abs(s.u) > 0.72 ? 1 : 0.12) * Math.max(0, Math.min(1, (f - 0.3 - s.j * 0.12) * 2.1)); if (a > 0.02) { const o = (i * SEG + k) * 4; this.paint.set([c[0], c[1], c[2], a], o); } } });
    this.touch();
  }
  painted() { let n = 0, m = 0; this.s.forEach((s, i) => { if (s.lay === 0) return; for (let k = 0; k < SEG; k++) { m++; if (this.paint[(i * SEG + k) * 4 + 3] > 0.3) n++; } }); return n / m; }

  private get U() { return Math.min(this.W, this.H * 0.74); }
  private g0: { U: number; cx: number; y0: number; rx: number; ry: number; sk: number } | null = null;
  private geo() { if (this.g0) return this.g0; const U = this.U, y0 = this.H * 0.12; return (this.g0 = { U, cx: this.W / 2, y0, rx: U * 0.225, ry: U * 0.3, sk: y0 + U * 0.345 }); }
  private x(s: Strand, f: number, end: number) {
    const { U, cx, rx, sk } = this.geo(), A = this.at, long = Math.max(0, (end - sk) / this.H);
    const vol = 1 + A.curl * 0.12 + A.wave * 0.1 - (s.lay === 0 ? 0.05 : 0);
    let x = cx + s.u * rx * vol * (1 + 0.1 * f - Math.sin(f * Math.PI) * 0.09 * Math.min(1, long * 3)) + s.j * 5 * f;
    x += A.wave * Math.sin(f * (5 + long * 11) - s.u * 1.1 - s.j * 0.35) * U * 0.028 * Math.min(1, f * 2.2);
    if (A.curl) { const e = Math.max(0, f - 0.62) / 0.38; x -= A.curl * s.u * rx * 0.34 * e * e; x += A.curl * s.u * rx * 0.2 * Math.sin(Math.min(1, f / 0.7) * Math.PI); }
    return x;
  }
  /** A point on a strand, f from 0 at the root to 1 at the tip. */
  private xy(s: Strand, f: number): [number, number] {
    const { U, cx, y0, rx, sk } = this.geo(), A = this.at, endAll = this.H * A.len, end = endAll + s.j * 5 + s.k * (A.wave + 0.2) * 10 - (s.lay === 0 ? 6 : 0);
    const cut = 0.34, g = Math.min(1, A.braid * 5);
    let x: number, y: number;
    if (f < cut) {
      const q = s.from + (1 - s.from) * (f / cut), a = (q * Math.PI) / 2, vol = 1 + A.curl * 0.12 + A.wave * 0.1 - (s.lay === 0 ? 0.05 : 0);
      x = cx + s.u * rx * (0.1 + 0.9 * Math.sin(a)) * vol; y = y0 + (sk - y0) * (1 - Math.cos(a)) + Math.abs(s.u) * 5;
    } else { const q = (f - cut) / (1 - cut); x = this.x(s, q, end); y = sk + (end - sk) * q; }
    if (g > 0.001) { const nape = sk + U * 0.12, a = y0 + (sk - y0) * (0.56 + 0.36 * Math.abs(s.u)), q = Math.max(0, Math.min(1, (y - a) / (nape - a))), e = q * q * (3 - 2 * q), yE = this.plaitEnd(), tail = Math.max(0, Math.min(1, (y - yE) / (U * 0.1))); x += (cx + s.u * U * (y > yE && yE > nape ? 0.02 + 0.034 * Math.sin(tail * 2.3) : 0.044) - x) * e * g; }
    if (!this.calm) {
      const q = Math.max(0, (y - y0) / this.H); if (s.lay === 2) x += Math.sin(this.t * 0.7 + s.u * 1.6 + q * 4) * 3.2 * q * q * 2 * (1 - g * 0.6);
      if (this.mode === "blow" && this.p.on > 0.01) { const dx = x - this.p.x, dy = y - this.p.y, way = cx + s.u * rx >= this.p.x ? 1 : -1, d = Math.exp(-(dx * dx + dy * dy * 0.5) / (U * U * 0.03)); x += way * d * U * 0.095 * this.p.on * Math.min(1, q * 3) * (0.8 + 0.4 * Math.sin(this.t * 17 + s.k * 9)); y -= d * U * 0.03 * this.p.on; }
      for (const r of this.rings) { const age = this.t - r.t, d = Math.hypot(x - r.x, y - r.y), w = d - age * 190; x += Math.sin(w / 13) * Math.exp(-(w * w) / 2600) * Math.exp(-age * 1.3) * 9 * (x > r.x ? 1 : -1); }
    }
    return [x, y];
  }
  private base: RGB = [30, 19, 15];
  /** On a slow machine: fewer, slightly wider strands, and no swaying at rest. */
  private thin = false; private cost: number[] = []; private rest = 0;
  private tone(s: Strand, f: number, x: number, y: number): RGB {
    const { U, cx, y0, ry } = this.geo(), i = s.i, k = Math.min(SEG - 1, Math.floor(f * SEG)), o = (i * SEG + k) * 4, a = this.paint[o + 3];
    let c = this.base; if (a) c = mix(c, [this.paint[o], this.paint[o + 1], this.paint[o + 2]], a);
    const side = Math.abs(x - cx) / (U * 0.26);
    const b = (0.52 + 0.5 * Math.cos(Math.min(1.25, side) * 1.25)) * (1 + s.j * 0.2) * [0.5, 0.82, 1.06][s.lay];
    const G = this.at.glow, gloss = this.mode === "gloss" && this.p.on > 0.01;
    const hy = gloss ? this.p.y + side * side * U * 0.03 : y0 + ry * (0.46 + 0.2 * side * side), ring = Math.exp(-(((y - hy) / (ry * 0.15)) ** 2)), low = Math.exp(-(((y - (y0 + ry * 2.05 + side * side * 18)) / (ry * 0.4)) ** 2)) * 0.34;
    const near = gloss ? 0.35 + 1.15 * Math.exp(-(((x - this.p.x) / (U * 0.14)) ** 2)) : 1;
    const h = (ring * 0.62 * near + low) * G * (0.55 + s.k * 0.75) * (s.lay === 0 ? 0.25 : 1);
    const hi: RGB = this.tint ? mix([214, 178, 134], this.tint, 0.55) : a > 0.3 ? mix(c, [255, 244, 224], 0.6) : [206, 164, 120];
    const out: RGB = [c[0] * b, c[1] * b, c[2] * b];
    if (this.tint) { out[0] += this.tint[0] * 0.1; out[1] += this.tint[1] * 0.1; out[2] += this.tint[2] * 0.1; }
    return [Math.min(255, out[0] + hi[0] * h * 0.72), Math.min(255, out[1] + hi[1] * h * 0.72), Math.min(255, out[2] + hi[2] * h * 0.72)];
  }
  /** Where the braided part stops. */
  private plaitEnd() { const { U, sk } = this.geo(), A = this.at, top = sk + U * 0.115, h = U * (0.044 - A.tight * 0.013); return A.braid > 0.02 ? top + Math.floor(Math.max(2, (this.H * A.len - U * 0.085 - top) / h) * A.braid) * h : 0; }
  private wake() { if (!this.raf && this.seen) { this.last = performance.now(); this.raf = requestAnimationFrame(this.frame); } }
  private frame = (now: number) => {
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.t += dt; this.raf = 0;
    let moving = false;
    for (const k of ["len", "wave", "curl", "braid", "tight", "glow"] as const) { const d = this[k] - this.at[k]; if (Math.abs(d) > 0.0008) { this.at[k] += this.calm ? d : d * Math.min(1, dt * (k === "len" ? 16 : 6)); moving = true; } else this.at[k] = this[k]; }
    const dp = this.p.to - this.p.on; if (Math.abs(dp) > 0.004) { this.p.on += dp * Math.min(1, dt * 8); moving = true; } else this.p.on = this.p.to;
    if (moving) this.dirty = true;
    this.rings = this.rings.filter((r) => this.t - r.t < 3.2);
    const busy = moving || this.bits.length > 0 || this.rings.length > 0 || this.p.on > 0.01;
    // At rest only the top layer sways, a few pixels in a second, so one frame in three is enough.
    if (busy || this.dirty || this.rest++ % 3 === 0) {
      const t0 = performance.now(); this.draw(dt, !busy && !this.dirty);
      if (!this.thin) { this.cost.push(performance.now() - t0 + Math.max(0, dt * 1000 - 30)); if (this.cost.length > 7) { const m = this.cost.reduce((a, v) => a + v, 0) / this.cost.length; this.cost = []; if (m > 16) { this.thin = true; this.size(); return; } } }
    }
    if (this.seen && (busy || (!this.calm && !this.thin))) this.raf = requestAnimationFrame(this.frame);
  };
  private figure() {
    const c = this.c, { U, cx, sk } = this.geo(), H = this.H, W = this.W, n = sk + U * 0.02;
    const skin = c.createLinearGradient(cx - U * 0.13, 0, cx + U * 0.13, 0); skin.addColorStop(0, "#8d5d40"); skin.addColorStop(0.45, "#c08d69"); skin.addColorStop(1, "#8a5a3e");
    c.fillStyle = skin; c.beginPath(); c.moveTo(cx - U * 0.12, n - U * 0.12); c.bezierCurveTo(cx - U * 0.105, n + U * 0.08, cx - U * 0.1, n + U * 0.12, cx - U * 0.2, n + U * 0.24); c.lineTo(cx + U * 0.2, n + U * 0.24); c.bezierCurveTo(cx + U * 0.1, n + U * 0.12, cx + U * 0.105, n + U * 0.08, cx + U * 0.12, n - U * 0.12); c.fill();
    const robe = c.createLinearGradient(0, n, 0, H); robe.addColorStop(0, "#ead9bb"); robe.addColorStop(0.45, "#d3b98d"); robe.addColorStop(1, "#a98a5a");
    c.fillStyle = robe; c.beginPath(); c.moveTo(cx - U * 0.135, n + U * 0.15); c.bezierCurveTo(cx - U * 0.3, n + U * 0.24, cx - U * 0.46, n + U * 0.24, cx - U * 0.5, n + U * 0.46); c.lineTo(Math.min(0, cx - U * 0.56), H); c.lineTo(Math.max(W, cx + U * 0.56), H); c.lineTo(cx + U * 0.5, n + U * 0.46); c.bezierCurveTo(cx + U * 0.46, n + U * 0.24, cx + U * 0.3, n + U * 0.24, cx + U * 0.135, n + U * 0.15); c.quadraticCurveTo(cx, n + U * 0.25, cx - U * 0.135, n + U * 0.15); c.fill();
    c.strokeStyle = "rgba(110,75,52,.2)"; c.lineWidth = 1.4;
    for (const [a, b, d] of [[-0.42, -0.36, 0.7], [-0.33, -0.3, 0.9], [0.42, 0.37, 0.7], [0.31, 0.29, 0.95]]) { c.beginPath(); c.moveTo(cx + U * a, n + U * 0.36); c.quadraticCurveTo(cx + U * (a + b) * 0.5, n + U * 0.6, cx + U * b, n + U * d); c.stroke(); }
  }
  private strand(s: Strand) {
    const c = this.c, N = 17, P: [number, number][] = []; for (let i = 0; i <= N; i++) P.push(this.xy(s, i / N));
    if (this.dirty || !s.g) { const a = P[0][1], b = P[N][1]; s.g = c.createLinearGradient(0, a, 0, Math.max(a + 1, b)); let was = -1; for (let i = 0; i <= 12; i++) { const f = i / 12, [x, y] = this.xy(s, f), q = Math.max(was, Math.min(1, Math.max(0, (y - a) / Math.max(1, b - a)))); was = q; s.g.addColorStop(q, `rgb(${this.tone(s, f, x, y).map(Math.round).join(",")})`); } }
    c.strokeStyle = s.g; c.lineWidth = s.w * (this.U / 560 + 0.25) * (this.thin ? 1.7 : 1); c.beginPath(); c.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < N; i++) c.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2);
    c.lineTo(P[N][0], P[N][1]); c.stroke();
  }
  private plait() {
    const c = this.c, { U, cx, sk } = this.geo(), A = this.at, top = sk + U * 0.115, end = this.H * A.len - U * 0.085, h = U * (0.044 - A.tight * 0.013), all = Math.max(2, (end - top) / h), n = Math.floor(all * A.braid);
    if (A.braid < 0.02) return;
    // Below the hands the hair is still loose: it leaves the last turn narrow and falls open.
    if (A.braid <= 0.97) { const y = top + (n - 0.9) * h, w = U * 0.074, sway = Math.sin(this.t * 0.7 + (y / this.H) * 4) * 3 * (n / all), x = cx + sway, long = this.H * A.len - y;
      for (let k = 0; k < 58; k++) { const q = ((k * 37) % 58) / 28.5 - 1, j = Math.sin(k * 12.9), b = (0.5 + 0.62 * Math.cos(q * 1.35)) * (0.84 + 0.2 * Math.sin(k * 5.3)), l = long * (0.985 + j * 0.015), g = c.createLinearGradient(0, y, 0, y + long), f = (v: number, e: number) => `rgb(${this.base.map((z, i) => Math.round(z * b * v + [206, 164, 120][i] * e * b)).join(",")})`; g.addColorStop(0, f(0.6, 0)); g.addColorStop(0.42, f(1.25, 0.15)); g.addColorStop(1, f(0.9, 0.02)); c.strokeStyle = g; c.lineWidth = Math.max(1.4, w * 0.075); c.beginPath(); c.moveTo(x + q * w * 0.2, y); c.bezierCurveTo(x + q * w * 0.55, y + l * 0.24, x + q * w * 0.98, y + l * 0.42, x + q * w * 0.8 + j * 2, y + l); c.stroke(); } }
    for (let i = -1; i < n; i++) {
      const side = i % 2 ? 1 : -1, tp = (1 - 0.42 * (i / all)) * (1 - A.tight * 0.16), w = U * 0.076 * tp, y = top + i * h, sway = Math.sin(this.t * 0.7 + (y / this.H) * 4) * 3 * (i / all), x0 = cx + side * w * 0.1 + sway, y0 = y - h * 0.75, x1 = cx - side * w * 0.42 + sway, y1 = y + h * 1.35;
      const C = (q: number): [number, number] => [cx + side * w * (0.1 + 1.95 * q) + sway, y + h * (-0.5 + 0.55 * q)];
      const [ox, oy] = C(1.04), [ix, iy] = C(-0.1);
      c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(ox, oy, x1, y1); c.quadraticCurveTo(ix, iy, x0, y0); c.fillStyle = "#120b08"; c.fill();
      for (let q = 0; q <= 1; q += 0.055) { const [qx, qy] = C(q), b = 0.5 + 0.75 * Math.sin(Math.min(1, q * 0.95 + 0.05) * Math.PI), g = c.createLinearGradient(x0, y0, x1, y1), jit = 0.86 + 0.28 * (((i * 7 + q * 100) | 0) % 5) / 4; const f = (v: number, l: number) => `rgb(${this.base.map((z, e) => Math.min(255, Math.round(z * b * v * jit + [206, 164, 120][e] * l * b * jit))).join(",")})`; g.addColorStop(0, f(0.5, 0)); g.addColorStop(0.42, f(1.35, 0.36)); g.addColorStop(0.6, f(1.2, 0.2)); g.addColorStop(1, f(0.45, 0)); c.strokeStyle = g; c.lineWidth = Math.max(1, w * 0.1); c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(qx, qy, x1, y1); c.stroke(); }
    }
    if (A.braid > 0.97) { const y = top + n * h - h * 0.1, w = U * 0.052, sway = Math.sin(this.t * 0.7 + (y / this.H) * 4) * 3, long = this.H * A.len - y;
      for (let q = -1; q <= 1; q += 0.055) { const j = Math.sin(q * 91), x = cx + sway, l = long * (0.86 - q * q * 0.3 + j * 0.08), b = 0.62 + 0.6 * Math.cos(q * 1.3) + j * 0.12, g = c.createLinearGradient(0, y, 0, y + long); g.addColorStop(0, `rgb(${this.base.map((z) => Math.round(z * b)).join(",")})`); g.addColorStop(0.4, `rgb(${this.base.map((z, e) => Math.round(z * b * 1.3 + [206, 164, 120][e] * 0.16 * b)).join(",")})`); g.addColorStop(1, `rgb(${this.base.map((z) => Math.round(z * b)).join(",")})`); c.strokeStyle = g; c.lineWidth = Math.max(1.2, w * 0.075); c.beginPath(); c.moveTo(x + q * w * 0.36, y); c.bezierCurveTo(x + q * w * 0.95, y + l * 0.35, x + q * w * 0.95, y + l * 0.6, x + q * w * 0.5 + j * 2, y + l); c.stroke(); }
      c.fillStyle = "#c6a46a"; c.beginPath(); c.roundRect(cx - w / 2 + sway, y, w, U * 0.022, 5); c.fill(); }
  }
  private cap() {
    const c = this.c, { cx, y0, rx, sk } = this.geo(), cap = rx * (0.95 - Math.min(1, this.at.braid * 5) * 0.13);
    c.fillStyle = "#0d0806"; c.beginPath(); c.ellipse(cx, sk, cap, (sk - y0) * 0.97, 0, Math.PI, Math.PI * 2); c.ellipse(cx, sk, cap, (sk - y0) * (0.24 - Math.min(1, this.at.braid * 5) * 0.17), 0, 0, Math.PI); c.fill();
  }
  /** Everything under the top layer, kept as one picture for as long as nothing but the sway moves. */
  private under: HTMLCanvasElement | null = null; private kept = false;
  private draw(dt: number, still = false) {
    const c = this.c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.el.width, this.el.height); c.lineCap = "round"; c.lineJoin = "round";
    if (still && this.at.braid < 0.02) {
      if (!this.kept) {
        const u = (this.under ??= document.createElement("canvas")); u.width = this.el.width; u.height = this.el.height;
        this.c = u.getContext("2d")!; this.c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); this.c.lineCap = "round"; this.c.lineJoin = "round";
        this.figure(); this.cap(); for (const s of this.s) if (s.lay < 2 && (!this.thin || s.i % 2 === 0)) this.strand(s);
        this.c = c; this.kept = true;
      }
      c.drawImage(this.under!, 0, 0); c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const s of this.s) if (s.lay === 2 && (!this.thin || s.i % 2 === 0)) this.strand(s);
      return;
    }
    this.kept = false; c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.figure(); this.cap();
    const { U, sk } = this.geo();
    const b = this.at.braid, top = sk + U * 0.115, h = U * (0.044 - this.at.tight * 0.013), n = b > 0.02 ? Math.floor(Math.max(2, (this.H * this.at.len - U * 0.085 - top) / h) * b) : 0;
    // Where the braid already is, the loose hair is inside it.
    if (n) { c.save(); c.beginPath(); c.rect(0, 0, this.W, top + h * 0.25); c.clip(); }
    for (const s of this.s) if (!this.thin || s.i % 2 === 0) this.strand(s);
    if (n) { c.restore(); this.plait(); }
    this.dirty = this.mode === "gloss" && this.p.on > 0.01 && this.p.on < 1;
    this.bits = this.bits.filter((b) => b.y < this.H + 80 && b.age < 3);
    for (const b of this.bits) { b.age += dt; b.vy += 620 * dt; b.x += b.vx * dt + Math.sin(b.age * 9 + b.l) * 0.7; b.y += b.vy * dt * 0.62; b.a += b.va * dt; c.save(); c.translate(b.x, b.y); c.rotate(b.a); c.strokeStyle = b.c; c.lineWidth = 1.7; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(U * 0.008, b.l / 2, 0, b.l); c.stroke(); c.restore(); }
  }
}
