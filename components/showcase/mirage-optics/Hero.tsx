"use client";

// MIRAGE OPTICS hero. Her lenses were traced from the photograph, so the tint you pick is painted into
// them: layers blended over the photo inside the lens shapes (colour, a mirror sheen, the sky they
// reflect). A glint in the lenses follows the pointer, the distant dunes shimmer in the heat, and
// scrolling pushes the camera into her lens until it fills the screen. Motion stops for reduced
// motion. One rAF loop writes CSS variables and a transform; nothing re-renders per frame.

import { useEffect, useRef, type KeyboardEvent } from "react";
import { sized } from "@/lib/showcase/media";
import { HERO, IMG, LOOKS, TINTS, type Look } from "@/lib/showcase/mirage-optics";

export const TRY = ["brown", "grey", "sky", "gold"] as const;
export type TryId = (typeof TRY)[number];

const PHOTO = sized(IMG.hero, 1600);
const SKY = sized(IMG.campaign, 1200);
const BOX = { x: 400, y: 630, w: 540, h: 340 };

function Layers({ id, on }: { id: TryId; on: boolean }) {
  return (
    <>
      {LOOKS[id].map((l: Look, i) => {
        const style = { mixBlendMode: l.blend, opacity: on ? l.op : 0, transition: "opacity .7s ease" } as const;
        if (l.kind === "box") return <rect key={i} x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill={l.fill} style={style} />;
        if (l.kind === "lens")
          return (
            <g key={i} style={style}>
              <path d={HERO.lensL} fill={l.fill} />
              <path d={HERO.lensR} fill={l.fill} />
            </g>
          );
        return <image key={i} href={SKY} x={330} y={640} width={900} height={508} className="mo-sky-refl" style={style} />;
      })}
    </>
  );
}

export function Hero({ tint, onTint }: { tint: TryId; onTint: (id: TryId) => void }) {
  const sec = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = sec.current;
    const p = pin.current;
    const sc = scene.current;
    if (!s || !p || !sc) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let live = true;
    let tx = 0, ty = 0, mx = 0, my = 0;
    let g = { lx: 0, ly: 0, lr: 0, w: 1, h: 1, top: 0 };
    const measure = () => {
      g = {
        lx: sc.offsetLeft + sc.offsetWidth * HERO.lens.cx,
        ly: sc.offsetTop + sc.offsetHeight * HERO.lens.cy,
        lr: sc.offsetWidth * HERO.lens.r,
        w: p.clientWidth,
        h: p.clientHeight,
        top: parseFloat(getComputedStyle(p).top) || 0,
      };
    };
    const ease = (a: number, b: number, x: number) => {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const frame = () => {
      raf = 0;
      const r = s.getBoundingClientRect();
      const prog = still.matches ? 0 : Math.min(1, Math.max(0, (g.top - r.top) / Math.max(1, r.height - g.h)));
      mx += (tx - mx) * 0.1;
      my += (ty - my) * 0.1;
      const z = ease(0, 0.66, prog);
      const scale = 1 + 3.2 * z * z;
      const dx = (g.w / 2 - g.lx) * z - mx * 10 * (1 - z);
      const dy = (g.h / 2 - g.ly) * z - my * 6 * (1 - z);
      sc.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      const open = ease(0.42, 0.9, prog);
      const cx = g.lx + (g.w / 2 - g.lx) * z;
      const cy = g.ly + (g.h / 2 - g.ly) * z;
      const set = (k: string, v: string) => p.style.setProperty(k, v);
      set("--p", prog.toFixed(4));
      set("--mx", mx.toFixed(3));
      set("--my", my.toFixed(3));
      set("--ix", `${cx.toFixed(1)}px`);
      set("--iy", `${cy.toFixed(1)}px`);
      set("--ir", `${(g.lr * scale * 0.94 + open * Math.hypot(g.w, g.h)).toFixed(1)}px`);
      set("--io", ease(0.3, 0.5, prog).toFixed(3));
      set("--it", ease(0.72, 0.92, prog).toFixed(3));
      if (live && (Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002)) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || still.matches) return;
      const b = p.getBoundingClientRect();
      tx = ((e.clientX - b.left) / b.width) * 2 - 1;
      ty = ((e.clientY - b.top) / b.height) * 2 - 1;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    const onResize = () => {
      measure();
      kick();
    };
    const io = new IntersectionObserver(([e]) => {
      live = e.isIntersecting;
      p.classList.toggle("is-off", !live);
      if (live) kick();
    });
    io.observe(s);
    measure();
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    p.addEventListener("pointermove", onMove);
    p.addEventListener("pointerleave", onLeave);
    still.addEventListener("change", onResize);
    document.fonts?.ready.then(onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      p.removeEventListener("pointermove", onMove);
      p.removeEventListener("pointerleave", onLeave);
      still.removeEventListener("change", onResize);
    };
  }, []);

  const t = TINTS.find((x) => x.id === tint)!;
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = TRY[(TRY.indexOf(tint) + dir + TRY.length) % TRY.length];
    onTint(next);
    e.currentTarget.querySelector<HTMLButtonElement>(`[data-tint="${next}"]`)?.focus();
  };

  return (
    <section ref={sec} className="mo-hero" aria-labelledby="mo-h1" data-tint={tint}>
      <div ref={pin} className="mo-pin">
        <div ref={scene} className="mo-scene" role="img" aria-label={`A woman in the desert wearing tortoiseshell sunglasses with gold temples; her lenses show ${t.name.toLowerCase()}`}>
          <svg viewBox={`0 0 ${HERO.w} ${HERO.h}`} preserveAspectRatio="xMidYMid meet" aria-hidden>
            <defs>
              <filter id="mo-feather" x="-5%" y="-5%" width="110%" height="110%">
                <feGaussianBlur stdDeviation="2.2" />
              </filter>
              <mask id="mo-lens" maskUnits="userSpaceOnUse" x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h}>
                <g filter="url(#mo-feather)">
                  <path d={HERO.lensL} fill="#fff" />
                  <path d={HERO.lensR} fill="#fff" />
                </g>
              </mask>
              <linearGradient id="mo-sky-top" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#cfe8ff" stopOpacity=".95" />
                <stop offset=".55" stopColor="#6aa6dc" stopOpacity=".35" />
                <stop offset="1" stopColor="#0d2440" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="mo-sky-bot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#000" stopOpacity="0" />
                <stop offset=".6" stopColor="#0b1830" stopOpacity="0" />
                <stop offset="1" stopColor="#0b1830" stopOpacity=".8" />
              </linearGradient>
              <linearGradient id="mo-gold-top" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffe2a0" />
                <stop offset=".5" stopColor="#f0a636" stopOpacity=".6" />
                <stop offset="1" stopColor="#8a5208" stopOpacity=".1" />
              </linearGradient>
              <linearGradient id="mo-gold-bot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#000" stopOpacity="0" />
                <stop offset=".6" stopColor="#3a2205" stopOpacity="0" />
                <stop offset="1" stopColor="#2a1803" stopOpacity=".7" />
              </linearGradient>
              <radialGradient id="mo-glint">
                <stop offset="0" stopColor="#fff" stopOpacity=".85" />
                <stop offset=".4" stopColor="#fff" stopOpacity=".25" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <filter id="mo-soft" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="28" />
              </filter>
              {HERO.haze.map((b, i) => (
                <g key={i}>
                  <filter id={`mo-heat-${i}`} filterUnits="userSpaceOnUse" x={b.x} y={b.y} width={b.w} height={b.h}>
                    <feTurbulence type="fractalNoise" baseFrequency="0.004 0.035" numOctaves="2" seed={7 + i}>
                      <animate attributeName="baseFrequency" dur="9s" values="0.004 0.035;0.0047 0.042;0.004 0.035" repeatCount="indefinite" />
                    </feTurbulence>
                    <feDisplacementMap in="SourceGraphic" scale="8" xChannelSelector="R" yChannelSelector="G" />
                  </filter>
                  <mask id={`mo-haze-${i}`} maskUnits="userSpaceOnUse" x={b.x} y={b.y} width={b.w} height={b.h}>
                    <rect x={b.inner[0]} y={b.inner[1]} width={b.inner[2]} height={b.inner[3]} fill="#fff" filter="url(#mo-soft)" />
                  </mask>
                </g>
              ))}
            </defs>
            <image href={PHOTO} width={HERO.w} height={HERO.h} />
            <g className="mo-haze">
              {HERO.haze.map((b, i) => (
                <svg key={i} x={b.x} y={b.y} width={b.w} height={b.h} viewBox={`${b.x} ${b.y} ${b.w} ${b.h}`}>
                  <g mask={`url(#mo-haze-${i})`}>
                    <image href={PHOTO} width={HERO.w} height={HERO.h} filter={`url(#mo-heat-${i})`} />
                  </g>
                </svg>
              ))}
            </g>
            <svg x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} viewBox={`${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}`}>
              <g mask="url(#mo-lens)">
                <image href={PHOTO} width={HERO.w} height={HERO.h} />
                {TRY.map((id) => (
                  <Layers key={id} id={id} on={tint === id} />
                ))}
                <g className="mo-glint">
                  <ellipse cx="760" cy="705" rx="70" ry="44" fill="url(#mo-glint)" />
                  <ellipse cx="482" cy="790" rx="40" ry="30" fill="url(#mo-glint)" />
                </g>
              </g>
            </svg>
          </svg>
        </div>
        <div className="mo-flare" aria-hidden />
        <div className="mo-copy">
          <div className="mo-copy-top">
            <h1 id="mo-h1">Sunglasses for desert light</h1>
            <p>Tortoiseshell and gold, made by hand and fitted in Dubai.</p>
          </div>
          <svg className="mo-word" viewBox="0 0 1000 250" aria-hidden>
            <defs>
              <linearGradient id="mo-word-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity=".6" />
                <stop offset=".75" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <mask id="mo-word-mask" maskUnits="userSpaceOnUse" x="0" y="150" width="1000" height="100">
                <rect x="0" y="150" width="1000" height="100" fill="url(#mo-word-fade)" />
              </mask>
              <filter id="mo-word-heat" filterUnits="userSpaceOnUse" x="-20" y="0" width="1040" height="170">
                <feTurbulence type="fractalNoise" baseFrequency="0.006 0.09" numOctaves="1" seed="3">
                  <animate attributeName="baseFrequency" dur="6s" values="0.006 0.09;0.0075 0.11;0.006 0.09" repeatCount="indefinite" />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" scale="12" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <text x="0" y="150" textLength="1000" lengthAdjust="spacingAndGlyphs" className="mo-word-top">
              MIRAGE
            </text>
            <g mask="url(#mo-word-mask)">
              <text x="0" y="150" textLength="1000" lengthAdjust="spacingAndGlyphs" transform="matrix(1 0 0 -1 0 300)" filter="url(#mo-word-heat)" className="mo-word-ref">
                MIRAGE
              </text>
            </g>
          </svg>
          <div className="mo-copy-bottom">
            <div className="mo-try" role="radiogroup" aria-labelledby="mo-try-h" onKeyDown={onKey}>
              <p id="mo-try-h" className="mo-try-label">
                Try her lenses in
              </p>
              <div className="mo-try-row">
                {TRY.map((id) => {
                  const x = TINTS.find((k) => k.id === id)!;
                  return (
                    <button key={id} type="button" role="radio" aria-checked={tint === id} tabIndex={tint === id ? 0 : -1} data-tint={id} onClick={() => onTint(id)}>
                      <span className="mo-try-dot" style={{ background: x.mirror ? `linear-gradient(160deg, ${x.mirror}, ${x.swatch} 55%, #1d140c)` : `linear-gradient(180deg, ${x.swatch}, #1d140c)` }} />
                      {x.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mo-hero-cta">
              <a href="#frames" className="mo-btn">
                Shop the frames
              </a>
              <a href="#finder" className="mo-link">
                Find your frame
              </a>
            </div>
          </div>
        </div>
        <div className="mo-iris" aria-hidden>
          <div className="mo-iris-copy">
            <p className="mo-iris-big">Behind a category 3 lens, only 8 to 18 percent of the light gets through.</p>
            <p>None of the ultraviolet does. Every MIRAGE lens blocks UV up to 400 nanometres.</p>
          </div>
        </div>
        <p className="mo-cue" aria-hidden>
          Scroll into the lens
        </p>
      </div>
      <p className="mo-sr">Behind a category 3 lens, only 8 to 18 percent of the light gets through, and every MIRAGE lens blocks UV up to 400 nanometres.</p>
    </section>
  );
}
