"use client";

/**
 * Runway Lookbook, rebuilt from the component the client supplied (originally GSAP + ScrollTrigger), with
 * no animation library. The looks queue in depth along a desert horizon like a caravan: smaller, softer
 * and hazier the further back they stand, each casting a long late-sun shadow on the sand. Scroll walks
 * the front look off to the right while the queue steps forward; letting go settles on the nearest look.
 * The look number rolls over and the rail beside the stage glides to the new look's pieces, each with
 * its own add-to-bag.
 *
 * Figures want cut-outs. A look can also be a photograph on a flat chroma-green ground (`keyed`): it is
 * keyed to transparency in the browser, with the green spill taken out of the edges.
 */

import * as React from "react";

export type RunwayPiece = {
  name: string;
  price: string;
  /** Card image; defaults to the look's own figure, cropped to `crop`. */
  src?: string;
  crop?: { top: number; bottom: number; x?: number };
  onAdd?: () => void;
  href?: string;
};

export type RunwayLook = { src: string; alt?: string; keyed?: boolean; pieces?: RunwayPiece[] };

export type RunwayLookbookProps = {
  looks: RunwayLook[];
  title?: string;
  blurb?: string;
  firstNumber?: number;
  ctaLabel?: string;
  onShopLook?: (index: number) => void;
  /** Scroll per look, as a fraction of the viewport height. */
  scrollPerLook?: number;
  className?: string;
  ariaLabel?: string;
};

// #region the queue (positions measured off the original, then pushed further back toward a horizon)
export function offsetOf(i: number, pos: number) {
  return i - pos;
}
const SLOTS = [
  { x: 1.3, feet: 0.94, h: 0.84, blur: 0, haze: 0, alpha: 1 },
  { x: 0.72, feet: 0.92, h: 0.8, blur: 0, haze: 0, alpha: 1 },
  { x: 0.47, feet: 0.84, h: 0.58, blur: 0.0018, haze: 0.12, alpha: 1 },
  { x: 0.33, feet: 0.775, h: 0.42, blur: 0.005, haze: 0.26, alpha: 0.96 },
  { x: 0.24, feet: 0.735, h: 0.31, blur: 0.009, haze: 0.4, alpha: 0.82 },
  { x: 0.17, feet: 0.71, h: 0.24, blur: 0.013, haze: 0.54, alpha: 0.58 },
  { x: 0.115, feet: 0.695, h: 0.19, blur: 0.017, haze: 0.66, alpha: 0.3 },
  { x: 0.07, feet: 0.686, h: 0.16, blur: 0.02, haze: 0.76, alpha: 0 },
];
const NARROW_X = [1.32, 0.62, 0.36, 0.25, 0.17, 0.11, 0.07, 0.04];
export type Pose = { x: number; y: number; scale: number; blur: number; haze: number; alpha: number; base: number };
export function pose(d: number, w: number, h: number): Pose {
  const narrow = w < 0.9 * h;
  const k = narrow ? Math.min(1, w / (0.6 * h)) : 1;
  const s = Math.max(-1, Math.min(SLOTS.length - 2, d)) + 1;
  const i = Math.min(SLOTS.length - 2, Math.floor(s));
  const t = s - i;
  const a = SLOTS[i], b = SLOTS[i + 1];
  const mix = (p: number, q: number) => p + (q - p) * t;
  const base = SLOTS[1].h * h * k;
  return {
    base,
    x: (narrow ? mix(NARROW_X[i], NARROW_X[i + 1]) : mix(a.x, b.x)) * w,
    y: mix(a.feet, b.feet) * h,
    scale: (mix(a.h, b.h) * h * k) / base,
    blur: mix(a.blur, b.blur) * h,
    haze: mix(a.haze, b.haze),
    alpha: mix(a.alpha, b.alpha),
  };
}
// #endregion

/** Keys a flat green ground out of a photograph and pulls the green spill from the edges. */
async function chromaKey(url: string): Promise<string> {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = url;
  await img.decode();
  const W = Math.min(img.naturalWidth, 1100), H = Math.round((W * img.naturalHeight) / img.naturalWidth);
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(img, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H);
  const px = d.data;
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i], gr = px[i + 1], b = px[i + 2];
    const spill = gr - Math.max(r, b);
    if (spill > 0) {
      const a = 1 - Math.min(1, Math.max(0, (spill - 28) / 60));
      px[i + 1] = Math.max(r, b) + Math.min(spill, 8);
      px[i + 3] = Math.round(255 * a);
    }
  }
  g.putImageData(d, 0, 0);
  const blob: Blob = await new Promise((res) => c.toBlob((b) => res(b!), "image/webp", 0.92));
  return URL.createObjectURL(blob);
}

function Digit({ ch, reduced }: { ch: string; reduced: boolean }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced || !ref.current) return;
    const a = ref.current.animate([{ transform: "translateY(105%)" }, { transform: "translateY(0)" }], { duration: 550, easing: "cubic-bezier(.2,.8,.2,1)" });
    return () => a.cancel();
  }, [ch, reduced]);
  return (
    <span className="rwl2-dg">
      <span ref={ref}>{ch}</span>
    </span>
  );
}

const CSS = `
.rwl2{position:relative}
.rwl2-pin{position:sticky;top:0;height:100svh;overflow:hidden;display:flex}
.rwl2-stage{position:relative;flex:1;min-width:0;overflow:hidden;
  background:linear-gradient(180deg,var(--rw-sky1,#2a1a10) 0%,var(--rw-sky2,#7c4d2c) 52%,var(--rw-sky3,#c69d80) 66.4%,var(--rw-sand1,#af7d57) 66.6%,var(--rw-sand2,#61381e) 100%)}
.rwl2-sun{position:absolute;left:22%;top:66.5%;width:46vh;height:46vh;transform:translate(-50%,-50%);border-radius:50%;
  background:radial-gradient(circle,rgb(255 214 150/.55),rgb(255 190 120/.18) 35%,transparent 68%);pointer-events:none}
.rwl2-ridge{position:absolute;left:0;right:0;top:57%;height:12%;pointer-events:none;opacity:.55}
.rwl2-haze{position:absolute;left:0;right:0;top:60%;height:14%;background:linear-gradient(180deg,transparent,rgb(240 200 150/.2),transparent);pointer-events:none;animation:rwl2-shim 6s ease-in-out infinite}
@keyframes rwl2-shim{50%{transform:translateY(2px) scaleY(1.06);opacity:.8}}
.rwl2-fig{position:absolute;left:0;top:0;width:0;height:0;will-change:transform,filter,opacity;transform-origin:0 0}
.rwl2-fig>img{position:absolute;bottom:0;left:0;width:auto;max-width:none;transform:translateX(-50%);pointer-events:none;user-select:none}
.rwl2-fig>img.rwl2-shadow{transform-origin:50% 100%;transform:translateX(-50%) skewX(-52deg) scaleY(.22);filter:brightness(0) blur(3px);opacity:.38}
.rwl2-hit{position:absolute;bottom:0;left:0;transform:translateX(-50%);background:none;border:0;padding:0;cursor:pointer}
.rwl2-hit:focus-visible{outline:2px solid var(--rw-accent,#e3b676);outline-offset:4px}
.rwl2-copy{position:absolute;left:clamp(18px,4vw,64px);top:calc(var(--rw-top,76px) + 3vh);z-index:500;max-width:min(440px,52%);pointer-events:none}
.rwl2-copy h2{margin:0 0 14px}
.rwl2-copy p{margin:0;max-width:310px}
.rwl2-foot{position:absolute;left:clamp(18px,4vw,64px);bottom:clamp(24px,5vh,48px);z-index:500;display:grid;gap:12px;justify-items:start}
.rwl2-look{margin:0;display:flex;align-items:flex-end;gap:.55em;line-height:1}
.rwl2-num{display:flex;font-variant-numeric:tabular-nums}
.rwl2-dg{display:block;overflow:hidden;height:1.15em;line-height:1.15em}
.rwl2-dg>span{display:block}
.rwl2-steps{display:flex;gap:8px}
.rwl2-steps button{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;cursor:pointer}
.rwl2-rail{position:relative;flex:none;width:24%;min-width:220px;max-width:360px;overflow:hidden}
.rwl2-card{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;padding:16px 18px;will-change:transform}
.rwl2-pic{position:relative;flex:1;min-height:0;overflow:hidden;margin:4px 14% 14px}
.rwl2-pic>img{position:absolute;left:50%;max-width:none;width:auto;pointer-events:none;user-select:none}
.rwl2-meta{display:grid;grid-template-columns:1fr auto;align-items:end;gap:4px 10px}
.rwl2-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.rwl2[data-narrow] .rwl2-rail{display:none}
.rwl2[data-narrow] .rwl2-copy{max-width:70%}
@media (prefers-reduced-motion:reduce){.rwl2-haze{animation:none}}
`;

export default function RunwayLookbook({ looks, title = "The caravan", blurb, firstNumber = 1, ctaLabel = "Shop the look", onShopLook, scrollPerLook = 0.6, className = "", ariaLabel = "Lookbook" }: RunwayLookbookProps) {
  const n = looks.length;
  const track = React.useRef<HTMLDivElement>(null);
  const stage = React.useRef<HTMLDivElement>(null);
  const rail = React.useRef<HTMLDivElement>(null);
  const figs = React.useRef<(HTMLDivElement | null)[]>([]);
  const cards = React.useRef<(HTMLDivElement | null)[]>([]);
  const [index, setIndex] = React.useState(0);
  const [narrow, setNarrow] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);
  const [srcs, setSrcs] = React.useState<string[]>(() => looks.map((l) => (l.keyed ? "" : l.src)));

  // key the green-screen looks once
  React.useEffect(() => {
    let live = true;
    const made: string[] = [];
    looks.forEach((l, i) => {
      if (!l.keyed || !l.src) return;
      chromaKey(l.src)
        .then((u) => {
          made.push(u);
          if (live) setSrcs((s) => s.map((x, j) => (j === i ? u : x)));
        })
        .catch(() => live && setSrcs((s) => s.map((x, j) => (j === i ? l.src : x))));
    });
    return () => {
      live = false;
      made.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [looks]);

  const flat = React.useMemo(() => {
    const out: { look: number; p: RunwayPiece; first: boolean }[] = [];
    looks.forEach((l, look) => (l.pieces ?? []).forEach((p, j) => out.push({ look, p, first: j === 0 })));
    return out;
  }, [looks]);

  React.useEffect(() => {
    const t = track.current!, st = stage.current!;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const red = mq.matches;
    let w = 1, h = 1, railH = 1;
    let pos = 0, target = 0, raf = 0, settle = 0, lastT = 0;
    const steps = Math.max(1, n - 1);
    const render = () => {
      for (let i = 0; i < n; i++) {
        const el = figs.current[i];
        if (!el) continue;
        const q = pose(offsetOf(i, pos), w, h);
        el.style.transform = `translate3d(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px,0) scale(${q.scale.toFixed(4)})`;
        el.style.filter = q.blur > 0.2 || q.haze > 0.01 ? `blur(${(q.blur / q.scale).toFixed(2)}px) sepia(${(q.haze * 0.55).toFixed(2)}) brightness(${(1 + q.haze * 0.35).toFixed(2)}) contrast(${(1 - q.haze * 0.35).toFixed(2)})` : "none";
        el.style.opacity = q.alpha.toFixed(3);
        el.style.visibility = q.alpha < 0.01 || q.x > w * 1.6 ? "hidden" : "visible";
        el.style.zIndex = String(Math.round(400 - offsetOf(i, pos) * 40));
      }
      // the rail glides to the front look's pieces
      const cardH = Math.max(170, railH * 0.46);
      const firsts: number[] = [];
      let y = 0;
      const tops: number[] = [];
      flat.forEach((f) => {
        if (f.first) firsts[f.look] = y;
        tops.push(y);
        y += cardH + 4;
      });
      const i0 = Math.min(n - 1, Math.floor(pos)), tt = pos - i0;
      const from = firsts[i0] ?? 0, to = firsts[Math.min(n - 1, i0 + 1)] ?? from;
      const scroll = from + (to - from) * tt;
      flat.forEach((_, k) => {
        const el = cards.current[k];
        if (!el) return;
        el.style.height = cardH + "px";
        el.style.transform = `translate3d(0,${(tops[k] - scroll).toFixed(1)}px,0)`;
      });
      const now = Math.round(pos);
      setIndex((p) => (p === now ? p : now));
    };
    const size = () => {
      w = st.clientWidth;
      h = st.clientHeight;
      railH = rail.current?.clientHeight ?? h;
      setNarrow(t.clientWidth < 760);
      const base = pose(0, w, h).base;
      for (const f of figs.current) {
        if (!f) continue;
        for (const img of Array.from(f.querySelectorAll("img"))) img.style.height = base + "px";
        const hit = f.querySelector<HTMLElement>(".rwl2-hit");
        if (hit) {
          hit.style.height = base + "px";
          hit.style.width = base * 0.3 + "px";
        }
      }
      render();
    };
    const read = () => {
      const r = t.getBoundingClientRect();
      const span = Math.max(1, r.height - innerHeight);
      target = Math.min(1, Math.max(0, -r.top / span)) * steps;
    };
    const tick = (now: number) => {
      const dt = Math.min(64, lastT ? now - lastT : 16);
      lastT = now;
      read();
      pos = red ? target : pos + (target - pos) * (1 - Math.exp(-dt / 150));
      if (Math.abs(target - pos) < 0.0005) pos = target;
      render();
      raf = requestAnimationFrame(tick);
    };
    // letting go settles on the nearest look
    const onScroll = () => {
      clearTimeout(settle);
      if (red) return;
      settle = window.setTimeout(() => {
        const r = t.getBoundingClientRect();
        const span = r.height - innerHeight;
        if (r.top > 0 || r.bottom < innerHeight) return;
        const p = Math.min(1, Math.max(0, -r.top / span)) * steps;
        const snap = Math.round(p);
        if (Math.abs(snap - p) < 0.02) return;
        scrollTo({ top: scrollY + r.top + (snap / steps) * span, behavior: "smooth" });
      }, 160);
    };
    const ro = new ResizeObserver(size);
    ro.observe(st);
    ro.observe(t);
    addEventListener("scroll", onScroll, { passive: true });
    size();
    raf = requestAnimationFrame(tick);
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, [n, flat]);

  const go = (i: number) => {
    const t = track.current;
    if (!t) return;
    const r = t.getBoundingClientRect();
    const span = r.height - innerHeight;
    const k = Math.max(0, Math.min(n - 1, i));
    scrollTo({ top: scrollY + r.top + (k / Math.max(1, n - 1)) * span, behavior: reduced ? "auto" : "smooth" });
  };

  const number = String(firstNumber + index).padStart(2, "0");
  const look = looks[index];
  return (
    <div ref={track} className={`rwl2 ${className}`} data-narrow={narrow ? "" : undefined} style={{ height: `calc(100svh * ${1 + Math.max(1, n - 1) * scrollPerLook})` }} role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      <style>{CSS}</style>
      <div className="rwl2-pin">
        <div ref={stage} className="rwl2-stage">
          <span className="rwl2-sun" aria-hidden />
          <svg className="rwl2-ridge" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden>
            <path d="M0 80 C120 40 210 62 320 50 S520 18 640 44 S860 36 1000 58 V100 H0Z" fill="rgb(97 56 30 / 0.55)" />
          </svg>
          <span className="rwl2-haze" aria-hidden />
          <div className="rwl2-copy">
            <h2 className="rwl2-title">{title}</h2>
            {blurb && <p className="rwl2-blurb">{blurb}</p>}
          </div>
          {looks.map((lk, i) => (
            <div key={i} ref={(el) => void (figs.current[i] = el)} className="rwl2-fig">
              {srcs[i] && <img className="rwl2-shadow" src={srcs[i]} alt="" aria-hidden draggable={false} />}
              {srcs[i] && <img src={srcs[i]} alt={lk.alt ?? ""} draggable={false} decoding="async" />}
              <button type="button" className="rwl2-hit" tabIndex={i === index ? -1 : 0} aria-label={`Look ${firstNumber + i}${lk.alt ? ": " + lk.alt : ""}`} onClick={() => go(i)} />
            </div>
          ))}
          <div className="rwl2-foot">
            <p className="rwl2-look" aria-hidden>
              <span>Look</span>
              <span className="rwl2-num">
                {number.split("").map((ch, i) => (
                  <Digit key={number.length + "-" + i} ch={ch} reduced={reduced} />
                ))}
              </span>
            </p>
            <div className="rwl2-steps">
              <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous look">
                ←
              </button>
              <button type="button" onClick={() => go(index + 1)} disabled={index === n - 1} aria-label="Next look">
                →
              </button>
            </div>
            {onShopLook && (
              <button type="button" className="rwl2-shop" onClick={() => onShopLook(index)}>
                {ctaLabel}
              </button>
            )}
          </div>
        </div>
        {flat.length > 0 && (
          <div ref={rail} className="rwl2-rail" aria-label={`Pieces in look ${number}`}>
            {flat.map((c, k) => {
              const crop = c.p.crop ?? { top: 0, bottom: 1 };
              const span = Math.max(0.05, crop.bottom - crop.top);
              const src = c.p.src ?? srcs[c.look];
              return (
                <div key={k} ref={(el) => void (cards.current[k] = el)} className="rwl2-card" aria-hidden={c.look !== index}>
                  <div className="rwl2-pic">
                    {src && (
                      <img
                        src={src}
                        alt=""
                        draggable={false}
                        decoding="async"
                        style={c.p.src ? { height: "100%", top: 0, transform: "translateX(-50%)", objectFit: "cover" } : { height: (100 / span).toFixed(3) + "%", top: ((-crop.top / span) * 100).toFixed(3) + "%", transform: "translateX(" + (-(crop.x ?? 0.5) * 100).toFixed(2) + "%)" }}
                      />
                    )}
                  </div>
                  <div className="rwl2-meta">
                    <span className="rwl2-pname">{c.p.name}</span>
                    {c.p.onAdd ? (
                      <button type="button" className="rwl2-add" onClick={c.p.onAdd} tabIndex={c.look === index ? 0 : -1} aria-label={`Add ${c.p.name} to bag`}>
                        +
                      </button>
                    ) : (
                      <span />
                    )}
                    <span className="rwl2-price">{c.p.price}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <p className="rwl2-sr" aria-live="polite">
          {n ? `Look ${number} of ${n}${look?.alt ? ": " + look.alt : ""}` : ""}
        </p>
      </div>
    </div>
  );
}
