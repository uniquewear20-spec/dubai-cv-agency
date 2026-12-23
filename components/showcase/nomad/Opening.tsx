"use client";

// The home page's opening. A real page underneath (photograph, wordmark, headline, links) that works on its own; where the
// graphics card can draw it, the same scene comes alive and the scroll plays one whole day: see opening-gl.ts.
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LAYERS, SCENES, layer, pic } from "@/lib/showcase/nomad/photos";
import { Word } from "./brand";
import { createOpening, type Opening as Scene, type PlateGeo } from "./opening-gl";
import { BASE, Pic, clamp, ease, isCalm, isThrifty, lerp, useStage } from "./ui";

// Where the parts of the two photographs lie, measured on the pictures themselves (crest line, caravan, length of the legs).
const WIDE: PlateGeo = { ratio: 16 / 9, land: [0, 0.6333, 1, 0.3667], walk: [0.4461, 0.6201, 0.3059, 0.1549], crest: 0.7304, slope: 0.13, legs: 0.045, inside: { ratio: 16 / 9, focus: [0.4, 0.5] } };
const TALL: PlateGeo = { ratio: 9 / 16, land: [0, 0.5061, 1, 0.4939], walk: [0.308, 0.5131, 0.3899, 0.085], crest: 0.5767, slope: 0.0505, legs: 0.0245, inside: { ratio: 16 / 9, focus: [0.4, 0.5] } };

const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    i.decoding = "async";
    i.onload = () => (i.decode ? i.decode().then(() => ok(i), () => ok(i)) : ok(i));
    i.onerror = () => no(new Error(src));
    i.src = src;
  });
const pick = (ws: readonly number[], need: number) => ws.find((w) => w >= need * 0.86) ?? ws[ws.length - 1];

/** Where the wordmark stands: left, top, px per unit (its sheet is 2001 x 242). It keeps its height above the crest. */
function place(w: number, h: number): [number, number, number] {
  const tall = w / h < 0.8;
  const width = tall ? w * 0.9 : Math.min(w * 0.86, h * 1.62);
  const k = width / 2001;
  const plate = Math.max(w / (tall ? TALL : WIDE).ratio, h) * 1.012;
  return [(w - width) / 2, h - plate * (tall ? 0.503 : 0.342) - 228 * k, k];
}

/** `wide` and `tall`: a glimpse of the two photographs, sent with the page itself (see lib/showcase/nomad/make.ts) */
export default function Opening({ wide, tall }: { wide?: string; tall?: string }) {
  const sec = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  const born = useRef(0);
  const p = useRef(0);
  const ptr = useRef([0, 0, 0, 0]);
  const slow = useRef({ n: 0, sum: 0, dpr: 0 });
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el || isCalm()) return;
    let gone = false;
    const make = async () => {
      const w = innerWidth;
      const h = innerHeight;
      const tall = w / h < 0.8;
      const key = tall ? "desert-crest-tall" : "desert-crest";
      const geo = tall ? TALL : WIDE;
      const dpr = Math.min(devicePixelRatio || 1, tall ? 2.25 : 1.75);
      const less = isThrifty() ? 0.55 : 1;
      const across = Math.max(w, h * geo.ratio) * dpr * less;
      const inside = Math.max(w, (h * 16) / 9) * dpr * less;
      try {
        const [land, walk, word, ins] = await Promise.all([
          load(layer(key, "land", pick(LAYERS[key].land, across))),
          load(layer(key, "walk", pick(LAYERS[key].walk, across * geo.walk[2]))),
          load(`${BASE}/brand/nomad-letters-field.png`),
          load(pic("campaign-blue-hour", pick([1600, 2560], inside))),
        ]);
        if (gone) return;
        const s = createOpening(el, { land, walk, word, inside: ins }, geo);
        if (!s) return;
        scene.current = s;
        born.current = 0;
        slow.current = { n: 0, sum: 0, dpr };
        setLive(true);
      } catch {
        /* the still opening stays */
      }
    };
    // the photograph and the words come first; the scene follows once the page is quiet
    const id = window.setTimeout(make, 60);
    let shape = innerWidth / innerHeight < 0.8;
    const turned = () => {
      const now = innerWidth / innerHeight < 0.8;
      if (now === shape) return;
      shape = now;
      scene.current?.free();
      scene.current = null;
      setLive(false);
      // a canvas gives its context once, so a turned phone keeps the still opening until the next visit
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      ptr.current[0] = e.clientX / innerWidth - 0.5;
      ptr.current[1] = e.clientY / innerHeight - 0.5;
    };
    addEventListener("resize", turned);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      gone = true;
      clearTimeout(id);
      removeEventListener("resize", turned);
      removeEventListener("pointermove", move);
      scene.current?.free();
      scene.current = null;
    };
  }, []);

  useStage(sec, (dt, t, target) => {
    const s = scene.current;
    p.current += (target - p.current) * (1 - Math.exp(-dt * 9));
    if (Math.abs(target - p.current) < 0.0002) p.current = target;
    const v = p.current;
    const a = first.current;
    if (a) {
      const k = ease(0.05, 0.15, v);
      a.style.opacity = String(1 - k);
      a.style.transform = `translate3d(0,${(-k * 26).toFixed(1)}px,0)`;
      a.style.visibility = k > 0.99 ? "hidden" : "visible";
    }
    if (!s) return;
    const el = canvas.current!;
    const w = el.clientWidth;
    const h = el.clientHeight;
    if (!w || !h) return;
    if (!born.current) born.current = t;
    const age = t - born.current;
    const rise = 1 - Math.pow(1 - clamp(age / 2.6), 3);
    const q = ptr.current;
    q[2] += (q[0] - q[2]) * Math.min(1, dt * 4);
    q[3] += (q[1] - q[3]) * Math.min(1, dt * 4);
    const word = place(w, h);
    const tall = w / h < 0.8;
    word[1] += (1 - rise) * h * (tall ? 0.16 : 0.2);
    const ecl = ease(0.15, 0.42, v);
    const push = clamp((v - 0.47) / 0.4);
    const e = push * push * (3 - 2 * push);
    const need = Math.hypot(w / 2 / (101.6 * word[2]), h / 2 / (84.6 * word[2])) * 1.05;
    const zoom = Math.exp(Math.log(need) * e);
    const ox = word[0] + 568.4 * word[2];
    const oy = word[1] + 120.1 * word[2];
    const slide = ease(0, 0.75, push);
    s.draw({
      w,
      h,
      dpr: slow.current.dpr,
      t: t % 600,
      word,
      day: ease(0, 0.15, v) * (1 - ease(0.2, 0.42, v)),
      ecl,
      zoom,
      c: [lerp(ox, w / 2, slide), lerp(oy, h / 2, slide)],
      inside: ease(0.04, 0.95, push),
      glow: clamp(age / 2.2) * (0.94 + 0.06 * Math.sin(t * 0.9)),
      walk: 0.085 * ease(0, 0.6, v) + 0.035 * (1 - Math.exp(-age / 26)),
      ptr: [q[2], q[3]],
    });
    // a slow machine gets fewer pixels rather than fewer frames
    const m = slow.current;
    if (age > 1.5 && m.n >= 0) {
      m.sum += dt;
      if (++m.n === 45) {
        if (m.sum / 45 > 0.026 && m.dpr > 0.8) m.dpr = Math.max(0.75, m.dpr * 0.72);
        else if (m.dpr <= 0.8) m.n = -1;
        if (m.n > 0) m.n = 0;
        m.sum = 0;
      }
    }
  });

  return (
    <section className="nm-open" ref={sec} data-live={live ? "1" : undefined} aria-label="NOMAD">
      <div className="nm-open-pin" style={{ "--wide": wide, "--tall": tall } as CSSProperties}>
        <picture className="nm-open-still">
          <source media="(max-aspect-ratio: 4/5)" srcSet={[840, 1600].map((w) => `${pic("desert-crest-tall", w)} ${w}w`).join(", ")} sizes="100vw" />
          <img src={pic("desert-crest", 1600)} srcSet={[1600, 2560].map((w) => `${pic("desert-crest", w)} ${w}w`).join(", ")} sizes="max(100vw, 178vh)" alt={SCENES["desert-crest"].alt} fetchPriority="high" decoding="async" />
        </picture>
        <Word className="nm-open-word" sun />
        <canvas ref={canvas} aria-hidden="true" />
        <div className="nm-open-shade" aria-hidden="true" />
        <div className="nm-open-first" ref={first}>
          <h1>Clothes for one whole day in the desert</h1>
          <p>Cold at first light, forty degrees at noon, wind after dark. Twenty-six pieces, made to be put on and taken off as the light moves.</p>
          <div className="nm-row">
            <Link href={`${BASE}/shop/`} className="nm-btn">
              Shop the range
            </Link>
            <a href="#hours" className="nm-btn nm-btn-line">
              Follow the day
            </a>
          </div>
        </div>
      </div>
      <div className="nm-open-night">
        <Pic view="campaign-blue-hour" sizes="100vw" />
      </div>
      <div className="nm-open-second">
        <h2>Then the light goes, and it gets cold.</h2>
        <p>The Dune Knit with the Shamal Scarf; the Liwa Cropped Hoodie with the Wadi Wide Cargo.</p>
        <div className="nm-row">
          <Link href={`${BASE}/lookbook/`} className="nm-btn">
            See the campaign
          </Link>
          <Link href={`${BASE}/shop/?hour=night`} className="nm-btn nm-btn-line">
            Shop the night
          </Link>
        </div>
      </div>
    </section>
  );
}
