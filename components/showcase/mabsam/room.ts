"use client";

// The sounds of the treatment room, made in the browser from noise and a few tones, so a nervous patient can meet them at
// home first. Nothing plays until play is pressed, everything fades in and out, and a limiter keeps it soft.

import type { Sound } from "@/lib/showcase/mabsam-visits";

export class Room {
  private ctx: AudioContext;
  private out: GainNode;
  private noise: AudioBuffer;
  private live: { g: GainNode; nodes: AudioScheduledSourceNode[]; timer?: ReturnType<typeof setInterval> } | null = null;
  constructor() {
    this.ctx = new AudioContext();
    this.out = this.ctx.createGain();
    this.out.gain.value = 0;
    const limit = this.ctx.createDynamicsCompressor();
    limit.threshold.value = -20; limit.ratio.value = 14;
    this.out.connect(limit).connect(this.ctx.destination);
    this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate * 3, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  volume(v: number) { this.out.gain.setTargetAtTime(v * v * 1.6, this.ctx.currentTime, 0.05); }
  play(kind: Sound) {
    void this.ctx.resume();
    this.quiet();
    const c = this.ctx, g = c.createGain(), nodes: AudioScheduledSourceNode[] = [];
    g.gain.value = 0; g.gain.setTargetAtTime(1, c.currentTime, 0.18); g.connect(this.out);
    const hiss = (f: number, q: number, v: number, type: BiquadFilterType = "bandpass") => { const s = c.createBufferSource(), b = c.createBiquadFilter(), a = c.createGain(); s.buffer = this.noise; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; a.gain.value = v; s.connect(b).connect(a).connect(g); s.start(); nodes.push(s); return a.gain; };
    const tone = (f: number, v: number, type: OscillatorType = "sine", cut = 20000) => { const o = c.createOscillator(), b = c.createBiquadFilter(), a = c.createGain(); o.type = type; o.frequency.value = f; b.frequency.value = cut; a.gain.value = v; o.connect(b).connect(a).connect(g); o.start(); nodes.push(o); return { f: o.frequency, v: a.gain }; };
    const wobble = (p: AudioParam, hz: number, by: number) => { const o = c.createOscillator(), a = c.createGain(); o.frequency.value = hz; a.gain.value = by; o.connect(a).connect(p); o.start(); nodes.push(o); };
    const blip = (f: number, len: number, v: number) => { const o = c.createOscillator(), a = c.createGain(), t = c.currentTime; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + 0.012); a.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(a).connect(g); o.start(t); o.stop(t + len + 0.05); };
    const burst = (f: number, len: number, v: number) => { const s = c.createBufferSource(), b = c.createBiquadFilter(), a = c.createGain(), t = c.currentTime; s.buffer = this.noise; b.type = "bandpass"; b.frequency.value = f; b.Q.value = 0.8; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + Math.min(0.05, len / 3)); a.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(b).connect(a).connect(g); s.start(t, Math.random()); s.stop(t + len + 0.05); };
    let timer: ReturnType<typeof setInterval> | undefined;
    const every = (ms: number, f: () => void) => { f(); timer = setInterval(f, ms); };
    if (kind === "garden") { const a = hiss(2600, 0.5, 0.1); wobble(a, 0.13, 0.06); wobble(a, 0.31, 0.03); }
    if (kind === "hiss") { wobble(hiss(5600, 1.1, 0.3), 31, 0.08); hiss(1300, 0.5, 0.22); tone(6900, 0.02); }
    if (kind === "hum") { const t = tone(118, 0.34, "sawtooth", 560); wobble(t.f, 3.1, 5); wobble(t.v, 5.3, 0.06); tone(236, 0.1, "triangle"); hiss(900, 0.6, 0.05); }
    if (kind === "water") { const a = hiss(1500, 0.45, 0.4); wobble(a, 0.7, 0.08); hiss(5200, 0.6, 0.08); }
    if (kind === "whine") { const t = tone(4300, 0.045, "triangle"); wobble(t.f, 4.6, 60); wobble(t.v, 0.5, 0.015); hiss(1500, 0.5, 0.2); }
    if (kind === "turn") { const t = tone(61, 0.55, "sawtooth", 240); wobble(t.v, 2.2, 0.14); wobble(t.f, 0.4, 3); hiss(420, 0.7, 0.08); }
    if (kind === "lamp") { hiss(380, 0.7, 0.07, "lowpass"); every(3200, () => blip(1980, 0.16, 0.16)); }
    if (kind === "click") { hiss(2600, 0.5, 0.03); every(1100, () => { burst(3100, 0.035, 0.5); setTimeout(() => burst(1900, 0.03, 0.3), 70); }); }
    if (kind === "puff") { hiss(2600, 0.5, 0.03); every(2400, () => burst(2300, 0.55, 0.6)); }
    this.live = { g, nodes, timer };
  }
  quiet() {
    const l = this.live; if (!l) return;
    this.live = null; clearInterval(l.timer);
    l.g.gain.cancelScheduledValues(this.ctx.currentTime); l.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.07);
    setTimeout(() => { l.nodes.forEach((n) => { try { n.stop(); } catch { /* already stopped */ } }); l.g.disconnect(); }, 500);
  }
  close() { this.quiet(); setTimeout(() => void this.ctx.close(), 600); }
}
