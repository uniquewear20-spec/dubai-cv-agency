// lib/agent/interview/voice-engine.ts — server only. The interviewers' voice: Supertonic 3 (Supertone Inc.), a neural
// text-to-speech model that runs here on the processor, with ONNX Runtime. No outside service, no key, no fee; nothing
// that is said leaves the server except as sound. The files are in vendor/voice (their licences too).
//
// The engine is called directly (vendor/voice/onnxruntime_binding.node) rather than through its npm package. One line
// of speech takes about a third of its own length to make; the work is cut into steps so that other requests get their turn.

import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import type { IvLang } from "./types";

export const RATE = 44_100;
/** Quality against speed: the number of refining steps. */
const STEPS = 6;

interface Session { loadModel(file: string, o: object): void | Promise<void>; run(feeds: Record<string, Tensor>, fetches: Record<string, null>, o: object): Record<string, Tensor> }
interface Binding { initOrtOnce(level: number, tensor: unknown, main: boolean): void; InferenceSession: new () => Session }

class Tensor {
  readonly location = "cpu";
  constructor(readonly type: string, readonly data: Float32Array | BigInt64Array, readonly dims: readonly number[]) {}
}
const f32 = (data: Float32Array, ...dims: number[]) => new Tensor("float32", data, dims);

interface Engine { dur: Session; enc: Session; vec: Session; voc: Session; chars: Int16Array; voices: Float32Array }

async function open(): Promise<Engine> {
  // Written out one by one, so that the build knows which files this route needs.
  const lib = path.join(process.cwd(), "vendor/voice/libonnxruntime.so.1");
  const binding = path.join(process.cwd(), "vendor/voice/onnxruntime_binding.node");
  statSync(lib);
  const m = { exports: {} as Binding };
  process.dlopen(m as unknown as NodeJS.Module, binding);
  m.exports.initOrtOnce(3, Tensor, true);
  const load = async (file: string) => {
    statSync(file);
    const s = new m.exports.InferenceSession();
    await s.loadModel(file, { intraOpNumThreads: 1, interOpNumThreads: 1, graphOptimizationLevel: "all" });
    await breathe();
    return s;
  };
  const bytes = (file: string) => { const b = readFileSync(file); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
  return {
    dur: await load(path.join(process.cwd(), "vendor/voice/duration_predictor.onnx")),
    enc: await load(path.join(process.cwd(), "vendor/voice/text_encoder.onnx")),
    vec: await load(path.join(process.cwd(), "vendor/voice/vector_estimator.onnx")),
    voc: await load(path.join(process.cwd(), "vendor/voice/vocoder.onnx")),
    chars: new Int16Array(bytes(path.join(process.cwd(), "vendor/voice/chars.i16"))),
    voices: new Float32Array(bytes(path.join(process.cwd(), "vendor/voice/voices.f32"))),
  };
}

const breathe = () => new Promise<void>(r => setImmediate(r));
let engine: Promise<Engine> | null = null;
/** Loads the voice (about a second), once per server. */
export const warm = (): Promise<Engine> => (engine ??= open().catch(e => { engine = null; throw e; }));

/** The text as the model reads it: decomposed letters, plain punctuation, between language marks. */
function marked(text: string, lang: IvLang): string {
  let t = text.normalize("NFKD").replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]+/gu, "").replace(/[–‑—]/g, "-").replace(/[_[\]|/#→←\\]/g, " ")
    .replace(/[“”«»]/g, '"').replace(/[‘’´`]/g, "'").replace(/@/g, " at ").replace(/ ([,.!?;:'])/g, "$1").replace(/"{2,}/g, '"').replace(/'{2,}/g, "'").replace(/\s+/g, " ").trim();
  if (!/[.!?;:,'")\]}…؟،]$/.test(t)) t += ".";
  return `<${lang}>${t}</${lang}>`;
}

function noise(n: number, seed: number): Float32Array {
  let a = seed >>> 0;
  const rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = Math.sqrt(-2 * Math.log(Math.max(1e-10, rnd()))) * Math.cos(2 * Math.PI * rnd());
  return x;
}

const seedOf = (s: string) => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0)!; h = Math.imul(h, 16777619); } return h >>> 0; };

/** One line of speech, mono at 44.1 kHz. `voice`: 0 to 9. The same line always sounds the same. */
export async function speak(text: string, lang: IvLang, voice: number, speed = 1): Promise<Float32Array> {
  const e = await warm();
  const s = marked(text, lang), n = s.length;
  const ids = new Tensor("int64", BigInt64Array.from({ length: n }, (_, i) => BigInt(Math.max(0, e.chars[s.charCodeAt(i)]))), [1, n]);
  const mask = f32(new Float32Array(n).fill(1), 1, 1, n);
  const style = f32(e.voices.slice(voice * 12_800, (voice + 1) * 12_800), 1, 50, 256);
  const pace = f32(e.voices.slice(128_000 + voice * 128, 128_000 + (voice + 1) * 128), 1, 8, 16);
  const secs = (e.dur.run({ text_ids: ids, style_dp: pace, text_mask: mask }, { duration: null }, {}).duration.data as Float32Array)[0] / speed;
  const emb = e.enc.run({ text_ids: ids, style_ttl: style, text_mask: mask }, { text_emb: null }, {}).text_emb;
  await breathe();
  const L = Math.floor((secs * RATE + 3071) / 3072);
  let x: Float32Array = noise(144 * L, seedOf(`${voice}:${s}`));
  const whole = f32(new Float32Array(L).fill(1), 1, 1, L), total = f32(Float32Array.of(STEPS), 1);
  for (let k = 0; k < STEPS; k++) {
    x = e.vec.run({ noisy_latent: f32(x, 1, 144, L), text_emb: emb, style_ttl: style, text_mask: mask, latent_mask: whole, current_step: f32(Float32Array.of(k), 1), total_step: total }, { denoised_latent: null }, {}).denoised_latent.data as Float32Array;
    await breathe();
  }
  const wav = e.voc.run({ latent: f32(x, 1, 144, L) }, { wav_tts: null }, {}).wav_tts.data as Float32Array;
  return wav.slice(0, Math.floor(secs * RATE));
}

/** 44.1 kHz floats to 22.05 kHz, 8 bits µ-law: a sixth of the size, still clear speech. */
export function packed(x: Float32Array): Uint8Array {
  // A short low-pass before every second sample is dropped.
  const h = [-0.0036, 0, 0.0195, 0, -0.0706, 0, 0.3048, 0.5, 0.3048, 0, -0.0706, 0, 0.0195, 0, -0.0036];
  const n = x.length >> 1, out = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    let v = 0;
    for (let k = 0; k < h.length; k++) v += h[k] * (x[2 * i + k - 7] ?? 0);
    const s = v < 0 ? 0x80 : 0, m = Math.min(1, Math.abs(v));
    out[i] = s | Math.round((Math.log1p(255 * m) / Math.log(256)) * 127);
  }
  return out;
}
export const PACKED_RATE = RATE / 2;
