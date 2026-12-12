// Desert wind, made on the fly with WebAudio (no sound files): pink noise through a muffled low-pass that slowly
// breathes, plus a thin whistle band. `set(level, gust)` fades it in or out and lets the scroll's speed raise the
// gusts. Started only from a click, as browsers require.

export type Wind = { set: (level: number, gust: number) => void; close: () => void };

export function createWind(): Wind | null {
  const AC = typeof window !== "undefined" ? window.AudioContext : undefined;
  if (!AC) return null;
  const ctx = new AC();
  const len = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  // pink noise (Paul Kellet's economy filter), softer and more natural than white
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + w * 0.099046;
    b1 = 0.963 * b1 + w * 0.2965164;
    b2 = 0.57 * b2 + w * 1.0526913;
    d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.16;
  }
  // a short cross-fade at the loop point so the loop never clicks
  const f = Math.floor(ctx.sampleRate * 0.25);
  for (let i = 0; i < f; i++) {
    const k = i / f;
    d[len - f + i] = d[len - f + i] * (1 - k) + d[i] * k;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  src.loopStart = 0.25;
  src.loopEnd = buf.duration;

  const body = ctx.createBiquadFilter();
  body.type = "lowpass";
  body.frequency.value = 480;
  body.Q.value = 0.6;
  const whistle = ctx.createBiquadFilter();
  whistle.type = "bandpass";
  whistle.frequency.value = 820;
  whistle.Q.value = 6;
  const gBody = ctx.createGain();
  const gWhistle = ctx.createGain();
  gBody.gain.value = 0;
  gWhistle.gain.value = 0;
  src.connect(body).connect(gBody).connect(ctx.destination);
  src.connect(whistle).connect(gWhistle).connect(ctx.destination);

  // the wind breathes on its own, slowly
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.06;
  const depth = ctx.createGain();
  depth.gain.value = 220;
  lfo.connect(depth).connect(body.frequency);
  const lfo2 = ctx.createOscillator();
  lfo2.frequency.value = 0.11;
  const depth2 = ctx.createGain();
  depth2.gain.value = 160;
  lfo2.connect(depth2).connect(whistle.frequency);
  src.start();
  lfo.start();
  lfo2.start();

  let closed = false;
  return {
    set(level, gust) {
      if (closed) return;
      if (ctx.state === "suspended") void ctx.resume();
      const t = ctx.currentTime;
      const g = Math.min(1, Math.max(0, gust));
      gBody.gain.setTargetAtTime(level * (0.2 + 0.28 * g), t, 0.35);
      gWhistle.gain.setTargetAtTime(level * (0.012 + 0.05 * g), t, 0.5);
      body.frequency.setTargetAtTime(440 + 820 * g, t, 0.45);
    },
    close() {
      if (closed) return;
      closed = true;
      const t = ctx.currentTime;
      gBody.gain.setTargetAtTime(0, t, 0.15);
      gWhistle.gain.setTargetAtTime(0, t, 0.15);
      setTimeout(() => void ctx.close(), 800);
    },
  };
}
