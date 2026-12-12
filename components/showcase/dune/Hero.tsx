"use client";

// The DUNE hero: a three-shot scroll film. A horizon at dusk with DUNE rising behind the dunes like the sun;
// a flare off the gold arm of the E that opens on the man in the hoodie, the wordmark now behind him; a push
// into the camel on his chest that resolves into the emblem itself, then the collection. Scroll scrubs it
// both ways. The phone gets its own photographs, framing and type. Reduced motion gets one still frame.

import Link from "next/link";
import { useEffect, useRef } from "react";
import { HERO_DESKTOP, HERO_PHONE, type SceneCfg } from "@/lib/showcase/dune-hero";
import { CAMEL_IMG, LOCKUP, WORDMARK as W, WORDMARK_STYLE } from "@/lib/showcase/dune-brand";
const W_ = W;
import { sized } from "@/lib/showcase/media";
import { Img } from "../kit/Img";
import { Camel, Wordmark } from "./Brand";
import { BASE, Magnetic } from "./Chrome";
import { HeroGL, cover, imageToScreen, type Frame, type Layer } from "./heroGL";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (t: number) => t * t * (3 - 2 * t);

// The wordmark texture: letters in red, the gold arm in green, with room around it for the glow.
const PAD = 60;
const TEX_W = W.w + PAD * 2;
const TEX_H = 104 + PAD * 2;
// the sun setting inside the D: the flare blooms from here
const ARM = [(PAD + 37) / TEX_W, (PAD + 46) / TEX_H] as const;

function wordTexture() {
  const c = document.createElement("canvas");
  const k = 2400 / TEX_W;
  c.width = 2400;
  c.height = Math.round(TEX_H * k);
  const g = c.getContext("2d")!;
  g.setTransform(k, 0, 0, k, PAD * k, PAD * k);
  g.lineWidth = W.stroke;
  g.lineCap = "butt";
  g.lineJoin = "miter";
  g.miterLimit = 8;
  g.strokeStyle = "#ff0000";
  const shape = WORDMARK_STYLE === "facet" ? W.facet : W.mono;
  const at = (x: number, d: string, clip = false) => {
    g.save();
    g.translate(x, 0);
    if (clip) {
      g.beginPath();
      g.rect(0, 0, 80, 100);
      g.clip();
    }
    g.stroke(new Path2D(d));
    g.restore();
  };
  at(0, shape.d);
  at(216, shape.u);
  at(436, W.n, true);
  if (WORDMARK_STYLE === "cut") g.clearRect(-10, 45, 650, 10);
  at(656, W.e);
  at(656, W.arm);
  g.globalCompositeOperation = "lighter";
  g.strokeStyle = g.fillStyle = "#00ff00";
  g.lineWidth = 3;
  g.stroke(new Path2D(W.horizon));
  g.fill(new Path2D(W.sun));
  return c;
}

/** The lockup and the camel alone for the shader: the client's camel PNG laid over black, so the red channel
 *  carries its exact silhouette and its stitch texture; the wordmark is drawn in white below it. */
async function patchTextures(): Promise<[HTMLCanvasElement, HTMLCanvasElement]> {
  const img = new Image();
  img.src = CAMEL_IMG.src;
  await img.decode();
  const one = (lockup: boolean) => {
    const W = 1400;
    const { w: LW, camelW, gap } = LOCKUP.vertical;
    const camelX = (LW - camelW) / 2;
    const camelH = (camelW * CAMEL_IMG.h) / CAMEL_IMG.w;
    const boxW = lockup ? LW : CAMEL_IMG.w, boxH = lockup ? camelH + gap + 104 : CAMEL_IMG.h;
    const pad = 0.08 * boxW;
    const k = W / (boxW + pad * 2);
    const c = document.createElement("canvas");
    c.width = W;
    c.height = Math.round((boxH + pad * 2) * k);
    const g = c.getContext("2d")!;
    g.fillStyle = "#000";
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = g.strokeStyle = "#fff";
    if (lockup) {
      g.drawImage(img, (pad + camelX) * k, pad * k, camelW * k, camelH * k);
      g.setTransform(k, 0, 0, k, pad * k, (pad + camelH + gap) * k);
      g.lineWidth = W_.stroke;
      g.lineCap = "butt";
      g.lineJoin = "miter";
      const shape = WORDMARK_STYLE === "facet" ? W_.facet : W_.mono;
      const at = (x: number, d: string, clip = false) => {
        g.save();
        g.translate(x, 0);
        if (clip) {
          g.beginPath();
          g.rect(0, 0, 80, 100);
          g.clip();
        }
        g.stroke(new Path2D(d));
        g.restore();
      };
      at(0, shape.d);
      at(216, shape.u);
      at(436, W_.n, true);
      at(656, W_.e);
      at(656, W_.arm);
      g.lineWidth = 3;
      g.stroke(new Path2D(W_.horizon));
      g.fill(new Path2D(W_.sun));
    } else {
      g.drawImage(img, pad * k, pad * k, CAMEL_IMG.w * k, CAMEL_IMG.h * k);
    }
    return c;
  };
  return [one(true), one(false)];
}

type Loaded = { tex: WebGLTexture | null; mask: WebGLTexture | null; aspect: number; horizon: number };

export function Hero() {
  const sec = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const horizon = useRef<HTMLDivElement>(null);
  const tagA = useRef<HTMLParagraphElement>(null);
  const tagB = useRef<HTMLParagraphElement>(null);
  const tagC = useRef<HTMLParagraphElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLSpanElement>(null);
  const chapters = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const s = sec.current!, st = stage.current!, cv = canvas.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia("(max-width: 760px)").matches;
    const cfg = phone ? HERO_PHONE : HERO_DESKTOP;
    const { cut } = cfg;

    let gl: HeroGL | null = null;
    if (HeroGL.supported())
      try {
        gl = new HeroGL(cv);
      } catch {
        gl = null;
      }
    if (!gl || reduce) s.classList.add("is-static");
    if (gl) s.classList.add("has-gl");

    // textures: the first scene first, the rest once it has landed
    const loaded: (Loaded | null)[] = cfg.scenes.map(() => null);
    const url = (sc: SceneCfg) => (sc.src ? (phone ? sized(sc.src, 1600) : sc.src) : "");
    let firstReady = !cfg.scenes[0].src;
    const load = (i: number) => {
      const u = url(cfg.scenes[i]);
      if (!gl || !u) return Promise.resolve();
      const maxW = phone ? 1600 : Math.min(3840, Math.ceil(innerWidth * Math.min(devicePixelRatio || 1, 1.75) * 1.25));
      return gl
        .load(u, maxW)
        .then((r) => {
          loaded[i] = r;
        })
        .catch(() => {});
    };
    let alive = true;
    if (gl) {
      gl.setWord(wordTexture());
      patchTextures()
        .then(([lk, cm]) => {
          if (!alive) return;
          gl.setPatch(0, lk);
          gl.setPatch(1, cm);
        })
        .catch(() => {});
      const first = reduce ? 1 : 0;
      load(first).then(() => {
        firstReady = true;
        cfg.scenes.forEach((_, i) => i !== first && load(i));
      });
    }

    // sizing
    let w = 1, h = 1;
    const size = () => {
      w = st.clientWidth || innerWidth;
      h = st.clientHeight || innerHeight;
      gl?.resize(w, h, Math.min(devicePixelRatio || 1, phone ? 1.5 : 1.75));
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(st);

    // pointer: a few pixels of parallax between the photograph and the type
    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      ptr.tx = e.clientX / innerWidth - 0.5;
      ptr.ty = e.clientY / innerHeight - 0.5;
    };
    addEventListener("pointermove", onMove, { passive: true });

    // the opening: horizon line, the camel draws, DUNE, then the frame opens from the horizon
    const seen = (() => {
      try {
        return sessionStorage.getItem("dune-intro") === "1";
      } catch {
        return false;
      }
    })();
    const t0 = performance.now();
    const holdUntil = reduce ? 0 : seen ? 250 : 1900;
    let openAt = reduce ? 0 : -1;
    const openFor = seen ? 800 : 1400;
    if (!reduce) {
      root.classList.add("du-intro");
      intro.current?.classList.add(seen ? "is-quick" : "is-play");
    } else intro.current?.remove();

    // scene camera at local progress u
    const camOf = (i: number, u: number, extra = 1): [number, number, number, number] => {
      const sc = cfg.scenes[i];
      const [z0, z1, z2] = sc.zoom;
      const settle = 0.22;
      const z = (u < settle ? lerp(z0, z1, ease(u / settle)) : lerp(z1, z2, ease((u - settle) / (1 - settle)))) * extra;
      const base = i === 0 && loaded[0] && !sc.tilt ? loaded[0].horizon : sc.focus[1];
      const fy = sc.tilt ? lerp(sc.tilt[0], sc.tilt[1], ease(u)) : base;
      return [sc.focus[0] + ptr.x * 0.012, fy + ptr.y * 0.008, z, 1 + (z - 1) * (sc.word?.depth ?? 1)];
    };
    const layerOf = (i: number, u: number, wordY: number, vis: number, extra = 1): Layer => {
      const sc = cfg.scenes[i];
      const aspect = loaded[i]?.aspect ?? sc.aspect;
      const cam = camOf(i, u, extra);
      const ww = (sc.word?.w ?? 0.5) * (TEX_W / 722);
      const wh = (ww * aspect) / (TEX_W / TEX_H);
      return {
        tex: loaded[i]?.tex ?? null,
        mask: loaded[i]?.mask ?? null,
        cov: cover(w / h, aspect),
        cam,
        word: [sc.word?.x ?? 0.5, wordY, ww, wh],
        key: [sc.key[0], sc.key[1], sc.word ? vis : 0],
        fx: [sc.heat, sc.sand, loaded[i]?.horizon ?? sc.horizon],
        patch: sc.patch && sc.src ? [sc.patch.x, sc.patch.y, sc.patch.w, ((sc.patch.rot ?? 0) * Math.PI) / 180] : [0, 0, 0, 0],
        patchKind: sc.patch?.kind === "camel" ? 1 : 0,
        aspect,
      };
    };
    const screenOf = (l: Layer, px: number, py: number, text = false): [number, number] =>
      imageToScreen(l.cov, l.cam[0], l.cam[1], text ? l.cam[3] : l.cam[2], px, py);

    const set = (el: HTMLElement | null, k: number) => el?.style.setProperty("--k", k.toFixed(3));
    const [f0, f1] = cut.flare, [q0, q1] = cut.push;
    const sc0 = cfg.scenes[0], sc1 = cfg.scenes[1];

    let p = 0, raf = 0, visible = true, last = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const dt = Math.min(64, now - (last || now));
      last = now;
      const t = (now - t0) / 1000;

      // scroll progress, eased so the film glides rather than steps
      const r = s.getBoundingClientRect();
      const span = Math.max(1, r.height - innerHeight);
      const target = s.classList.contains("is-static") ? 0.5 : clamp(-r.top / span);
      p = reduce ? target : p + (target - p) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - p) < 0.0002) p = target;
      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;

      // the opening
      const since = now - t0;
      if (openAt < 0 && since > holdUntil && (firstReady || since > 4500)) {
        openAt = now;
        intro.current?.classList.add("is-out");
        try {
          sessionStorage.setItem("dune-intro", "1");
        } catch {
          /* private mode */
        }
      }
      const ap = openAt < 0 ? 0 : reduce ? 1 : ease(clamp((now - openAt) / openFor));
      if (openAt > 0 && ap >= 1 && root.classList.contains("du-intro")) {
        root.classList.remove("du-intro");
        intro.current?.remove();
      }
      const typeIn = 1 - smooth(clamp((ap - 0.55) / 0.45));

      // which shots are on screen
      const u0 = ramp(p, ...cut.scenes[0]), u1 = ramp(p, ...cut.scenes[1]), u2 = ramp(p, ...cut.scenes[2]);
      const rise = ease(ramp(p, 0, 0.27));
      const hz0 = loaded[0]?.horizon ?? sc0.horizon;
      const y0 = loaded[0] ? lerp(hz0 + 0.075, Math.max(0.11, hz0 - 0.15), rise) : lerp(sc0.word!.y[0], sc0.word!.y[1], rise);
      const vis1 = smooth(ramp(p, lerp(f0, f1, 0.5), f1)) * (1 - ramp(p, q0, q0 + 0.04));
      // the second shot may carry no wordmark (the client's campaign photograph speaks for itself)
      const y1 = sc1.word ? lerp(sc1.word.y[0], sc1.word.y[1], u1) : 0.5;
      let a: Layer, b: Layer | null = null, mix = 0, flare = 0, push = 0;
      if (p < f0) a = layerOf(0, u0, y0, 1);
      else if (p < f1) {
        const m = ramp(p, f0, f1);
        a = layerOf(0, u0, y0, 1);
        b = layerOf(1, u1, y1, vis1);
        mix = smooth(ramp(m, 0.42, 0.62));
        flare = Math.pow(Math.sin(Math.PI * m), 1.3);
      } else if (p < q0) a = layerOf(1, u1, y1, vis1);
      else if (p < q1) {
        const m = ramp(p, q0, q1);
        a = layerOf(1, u1, y1, vis1, 1 + 1.7 * m * m);
        b = layerOf(2, u2, 0.5, 0);
        mix = smooth(ramp(m, 0.45, 0.82));
        push = Math.sin(Math.PI * m);
      } else a = layerOf(2, u2, 0.5, 0);

      // the flare blooms from the gold arm of the E in the first shot
      const l0 = layerOf(0, u0, y0, 1);
      const armX = l0.word[0] - l0.word[2] / 2 + ARM[0] * l0.word[2];
      const armY = l0.word[1] - l0.word[3] / 2 + ARM[1] * l0.word[3];
      const fp = screenOf(l0, armX, armY, true);
      const hy = screenOf(l0, 0.5, hz0)[1];
      const dark = ramp(p, 0.84, 0.97) * 0.9;

      if (gl) {
        const f: Frame = {
          a,
          b,
          mix,
          flare,
          flarePos: [fp[0], fp[1]],
          push,
          dark,
          aperture: ap,
          apertureY: clamp(hy, 0.2, 0.8),
          exposure: lerp(0.7, 1, ap),
          grain: phone ? 0.035 : 0.045,
          time: t,
        };
        gl.render(f);
      }

      // type and chrome, in step with the film
      const hor = horizon.current;
      if (hor) hor.style.transform = `translate3d(0, ${(clamp(hy, 0.1, 0.9) * h).toFixed(1)}px, 0)`;
      const outA = ramp(p, 0.19, 0.27);
      set(tagA.current, Math.max(typeIn, outA));
      set(tagB.current, Math.max(clamp(typeIn * 1.25), ramp(p, 0.21, 0.29)));
      set(tagC.current, Math.max(1 - ramp(p, 0.42, 0.5), ramp(p, 0.58, 0.64)));
      const draw = ramp(p, 0.8, 0.95);
      // the drawn emblem sits exactly on the embroidered camel of the last shot
      const sc2 = cfg.scenes[2];
      if (end.current && sc2.patch && loaded[2]) {
        const l2 = layerOf(2, u2, 0.5, 0);
        const half = (sc2.patch.w * 0.862) / 2;
        const a2 = screenOf(l2, sc2.patch.x - half, sc2.patch.y), b2 = screenOf(l2, sc2.patch.x + half, sc2.patch.y);
        const c2 = screenOf(l2, sc2.patch.x, sc2.patch.y);
        end.current.style.left = (c2[0] * w).toFixed(1) + "px";
        end.current.style.top = (c2[1] * h).toFixed(1) + "px";
        end.current.style.width = ((b2[0] - a2[0]) * w).toFixed(1) + "px";
      }
      if (end.current) {
        end.current.style.setProperty("--draw", draw.toFixed(3));
        end.current.style.setProperty("--k", (1 - ramp(p, 0.78, 0.86)).toFixed(3));
        end.current.style.setProperty("--w1", ramp(p, 0.84, 0.88).toFixed(3));
        end.current.style.setProperty("--w2", ramp(p, 0.87, 0.91).toFixed(3));
        end.current.style.setProperty("--w3", ramp(p, 0.9, 0.94).toFixed(3));
      }
      if (bar.current) bar.current.style.setProperty("--k", Math.max(typeIn, flare * 0.8, push * 0.6).toFixed(3));
      if (cue.current) cue.current.style.opacity = (1 - Math.max(typeIn, ramp(p, 0, 0.05))).toFixed(3);
      if (chapters.current) {
        const ch = p < (f0 + f1) / 2 ? 0 : p < (q0 + q1) / 2 ? 1 : 2;
        chapters.current.dataset.on = String(ch);
        chapters.current.style.setProperty("--p", p.toFixed(4));
      }
    };
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "120px" });
    io.observe(s);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", onMove);
      root.classList.remove("du-intro");
      gl?.dispose();
    };
  }, []);

  const still = HERO_DESKTOP.scenes[1];
  return (
    <section id="du-hero" className="du-hero" ref={sec} aria-labelledby="du-hero-h">
      <div className="du-hero-stage" ref={stage} data-cursor="Scroll">
        <div className="du-hero-still" aria-hidden>
          {still.src && <Img src={still.src} alt="" eager sizes="100vw" widths={[1200, 1600]} />}
        </div>
        <canvas className="du-hero-gl" ref={canvas} aria-hidden />
        <h1 id="du-hero-h" className="du-sr">
          DUNE. More than clothing. It’s a mindset. Built for those who go further.
        </h1>
        <Wordmark className="du-hero-word-static" width="100%" />

        <div className="du-hero-horizon" ref={horizon} aria-hidden>
          <p className="du-tag du-tag-a" ref={tagA}>
            More than clothing.
          </p>
          <p className="du-tag du-tag-b" ref={tagB}>
            It’s a mindset.
          </p>
        </div>
        <p className="du-tag du-tag-c" ref={tagC} aria-hidden>
          <span>Built for those</span>
          <span>who go further.</span>
        </p>
        <div className="du-hero-end" ref={end} aria-hidden>
          <Camel className="du-hero-camel" size="100%" draw />
          <p className="du-tag-d">
            <span style={{ opacity: "var(--w1)" }}>Performance</span>
            <i style={{ opacity: "var(--w2)" }}>/</i>
            <span style={{ opacity: "var(--w2)" }}>Luxury</span>
            <i style={{ opacity: "var(--w3)" }}>/</i>
            <span style={{ opacity: "var(--w3)" }}>Heritage</span>
          </p>
        </div>

        <div className="du-hero-bar" ref={bar}>
          <Magnetic>
            <Link className="du-cta du-cta-main" href={`${BASE}/shop`} data-cursor="Shop">
              <span>Explore the collection</span>
              <i aria-hidden />
            </Link>
          </Magnetic>
          <span className="du-hero-cue" ref={cue} aria-hidden>
            Scroll
          </span>
          <Magnetic>
            <Link className="du-cta" href={`${BASE}/about`} data-cursor="Discover">
              <span>Discover DUNE</span>
              <i aria-hidden />
            </Link>
          </Magnetic>
        </div>
        <ol className="du-hero-chapters" ref={chapters} data-on="0" aria-hidden>
          <li>Horizon</li>
          <li>Further</li>
          <li>Emblem</li>
        </ol>

        <div className="du-intro" ref={intro} aria-hidden>
          <span className="du-intro-line" />
          <Camel className="du-intro-camel" size="100%" draw />
          <Wordmark className="du-intro-word" width="100%" />
        </div>
      </div>
      <a href="#du-collection" className="du-hero-skip">
        Skip to the collection
      </a>
    </section>
  );
}
