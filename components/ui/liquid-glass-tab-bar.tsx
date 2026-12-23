"use client";

// Liquid Glass Tab Bar: a floating glass tab bar whose lens is a drop of glass. The lens springs between
// tabs, stretches with its own speed, follows a finger dragged along the bar and magnifies the icons
// under it. The bar refracts the page behind it: where the browser supports SVG filters on backdrops
// (Chromium), the edges bend the content like a lens rim; elsewhere it falls back to frosted glass.
// Built from the shadcn-style component the client supplied, generalised to any number of tabs and
// restyled through CSS variables.

import Link from "next/link";
import { useEffect, useId, useRef, type ReactNode } from "react";

export type GlassTab = {
  label: string;
  icon: ReactNode;
  /** A link target; without one the tab is a button that calls `onSelect`. */
  href?: string;
  badge?: number;
};

export interface LiquidGlassTabBarProps {
  tabs: GlassTab[];
  /** Current tab, or -1 for none (the lens rests on the nearest tab it last visited). */
  active: number;
  onSelect?: (index: number) => void;
  /** Slide the bar away while the page scrolls down; it returns on the way up. */
  hideOnScroll?: boolean;
  ariaLabel?: string;
  className?: string;
}

const CSS = `
.lgt2{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));z-index:65;transform:translate(-50%,0);transition:transform .55s cubic-bezier(.2,.7,.1,1),opacity .4s;
  --lg-ink:#f7ebde;--lg-dim:rgb(247 235 222/.55);--lg-tint:rgb(36 22 14/.42);--lg-rim:rgb(255 246 232/.55);--lg-accent:#e3b676;-webkit-tap-highlight-color:transparent}
.lgt2.is-away{transform:translate(-50%,calc(100% + 30px))}
.lgt2-bar{position:relative;display:block;height:64px;border-radius:32px;background:var(--lg-tint);touch-action:pan-y;user-select:none;
  backdrop-filter:blur(16px) saturate(170%) brightness(1.04);-webkit-backdrop-filter:blur(16px) saturate(170%) brightness(1.04);
  box-shadow:0 18px 40px -12px rgb(10 6 4/.55),0 2px 6px rgb(10 6 4/.3),inset 0 1px 0 rgb(255 255 255/.16),inset 0 -1px 0 rgb(0 0 0/.25),inset 0 0 0 1px rgb(255 240 220/.08)}
.lgt2.is-bend .lgt2-bar{backdrop-filter:var(--lg-bend) blur(10px) saturate(170%) brightness(1.04)}
.lgt2-row{position:absolute;inset:0;display:flex}
.lgt2-item{all:unset;position:relative;flex:1;display:grid;place-items:center;height:64px;cursor:pointer;color:var(--lg-dim);transition:color .3s}
.lgt2-item:focus-visible{outline:2px solid var(--lg-accent);outline-offset:-6px;border-radius:28px}
.lgt2-item svg{width:22px;height:22px;display:block}
.lgt2-badge{position:absolute;top:11px;left:calc(50% + 6px);min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:var(--lg-accent);color:#150f0d;font:700 9.5px/16px system-ui,sans-serif;text-align:center}
.lgt2-lens{position:absolute;top:-5px;left:0;height:74px;border-radius:37px;pointer-events:none;will-change:transform,width;
  box-shadow:0 10px 22px -10px rgb(10 6 4/.6),inset 0 0 0 1.5px var(--lg-rim),inset 0 2px 1px -1px rgb(255 255 255/.95),inset 0 -2px 1px -1px rgb(255 255 255/.5),
  inset 3px 0 3px -2px rgb(227 182 118/.65),inset -3px 0 3px -2px rgb(150 190 255/.45)}
.lgt2-clip{position:absolute;inset:0;border-radius:inherit;overflow:hidden;background:linear-gradient(180deg,rgb(255 255 255/.16),rgb(255 255 255/.04) 45%,rgb(255 255 255/.1));
  backdrop-filter:blur(2px) saturate(140%) brightness(1.12);-webkit-backdrop-filter:blur(2px) saturate(140%) brightness(1.12)}
.lgt2-mag{position:absolute;left:0;top:0;height:64px;display:flex;transform-origin:0 0}
.lgt2-mag .lgt2-item{color:var(--lg-ink);flex:none;filter:drop-shadow(0 0 6px rgb(255 240 220/.45))}
.lgt2-mag .lgt2-badge{display:none}
.lgt2-lbl{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);font:600 9px/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;opacity:0;transition:opacity .25s}
.lgt2-mag .lgt2-item.is-on .lgt2-lbl{opacity:1}
.lgt2-mag .lgt2-item.is-on svg{transform:translateY(-5px)}
.lgt2-mag .lgt2-item svg{transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.lgt2-glare{position:absolute;inset:0;border-radius:inherit;background:radial-gradient(120% 70% at 50% -10%,rgb(255 255 255/.5),transparent 55%);opacity:.55;mix-blend-mode:screen}
@media (prefers-reduced-motion:reduce){.lgt2,.lgt2-item,.lgt2-lbl,.lgt2-mag .lgt2-item svg{transition:none}}
`;

/** A displacement map for a capsule: strongest at the rim, pushing the backdrop inward like a lens edge. */
function capsuleMap(w: number, h: number, edge = 16) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const img = g.createImageData(w, h);
  const r = h / 2;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      // distance from the capsule edge, and the outward normal
      const cx = Math.min(Math.max(x + 0.5, r), w - r);
      const dx = x + 0.5 - cx, dy = y + 0.5 - r;
      const dist = Math.hypot(dx, dy);
      const d = r - dist;
      let ox = 0, oy = 0;
      if (d > 0 && d < edge && dist > 0) {
        const s = Math.pow(1 - d / edge, 2);
        ox = (-dx / dist) * s;
        oy = (-dy / dist) * s;
      }
      const i = (y * w + x) * 4;
      img.data[i] = 128 + ox * 127;
      img.data[i + 1] = 128 + oy * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  g.putImageData(img, 0, 0);
  return c.toDataURL();
}

export function LiquidGlassTabBar({ tabs, active, onSelect, hideOnScroll = true, ariaLabel = "Main", className = "" }: LiquidGlassTabBarProps) {
  const uid = useId().replace(/:/g, "");
  const nav = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const mag = useRef<HTMLDivElement>(null);
  const feImg = useRef<SVGFEImageElement>(null);
  const target = useRef(Math.max(0, active));
  const n = tabs.length;

  useEffect(() => {
    if (active >= 0) target.current = active;
  }, [active]);

  useEffect(() => {
    const b = bar.current!, l = lens.current!, m = mag.current!, root = nav.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = b.clientWidth, slot = W / Math.max(1, n);
    const lensW = () => Math.min(slot + 14, 96);

    // refraction for browsers that take SVG filters on backdrops
    const chromium = typeof (window as unknown as { chrome?: unknown }).chrome !== "undefined";
    const bend = () => {
      if (!chromium || !feImg.current || W < 40) return;
      const url = capsuleMap(Math.round(W), 64);
      feImg.current.setAttribute("href", url);
      feImg.current.setAttribute("width", String(Math.round(W)));
      root.style.setProperty("--lg-bend", `url(#${uid}-bend)`);
      root.classList.add("is-bend");
    };
    bend();

    let x = (target.current + 0.5) * slot, v = 0, drag: number | null = null, last = performance.now(), raf = 0;
    const paint = () => {
      const lw = lensW();
      const sx = 1 + Math.min(0.34, Math.abs(v) / 2600), sy = 1 - Math.min(0.16, Math.abs(v) / 5200);
      const L = x - lw / 2;
      l.style.width = lw + "px";
      l.style.transform = `translate3d(${L.toFixed(2)}px,0,0) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
      // the icons under the lens, magnified about its centre
      const k = 1.16;
      m.style.width = W + "px";
      m.style.transform = `translate(${(x - L).toFixed(2)}px, ${32 + 5}px) scale(${k}) translate(${(-x).toFixed(2)}px, -32px)`;
      for (let i = 0; i < m.children.length; i++) {
        const it = m.children[i] as HTMLElement;
        it.style.width = slot + "px";
        it.classList.toggle("is-on", Math.abs((i + 0.5) * slot - x) < slot * 0.5);
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const goal = drag ?? (target.current + 0.5) * slot;
      if (reduce && drag === null) {
        x = goal;
        v = 0;
      } else if (drag !== null) {
        const nx = x + (goal - x) * (1 - Math.exp(-dt * 30));
        v = (nx - x) / Math.max(dt, 0.001);
        x = nx;
      } else {
        // a spring with a little overshoot, like the original
        const a = -380 * (x - goal) - 24 * v;
        v += a * dt;
        x += v * dt;
      }
      paint();
      raf = Math.abs(x - goal) > 0.05 || Math.abs(v) > 0.5 || drag !== null ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const ro = new ResizeObserver(() => {
      W = b.clientWidth;
      slot = W / Math.max(1, n);
      if (W < 40) return;
      x = drag ?? (target.current + 0.5) * slot;
      bend();
      paint();
    });
    ro.observe(b);
    paint();

    // drag along the bar: the lens follows, release snaps to the nearest tab and selects it
    // a tap is left to the link itself; only a real drag takes the pointer
    let downX: number | null = null;
    const local = (e: PointerEvent) => Math.min(W - slot / 2, Math.max(slot / 2, e.clientX - b.getBoundingClientRect().left));
    const down = (e: PointerEvent) => {
      downX = e.clientX;
    };
    const move = (e: PointerEvent) => {
      if (downX === null) return;
      if (drag === null && Math.abs(e.clientX - downX) > 8) {
        b.setPointerCapture(e.pointerId);
        drag = local(e);
        kick();
      }
      if (drag !== null) drag = local(e);
    };
    const up = (e: PointerEvent) => {
      downX = null;
      if (drag === null) return;
      const i = Math.min(n - 1, Math.max(0, Math.floor(drag / slot)));
      drag = null;
      if (b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId);
      target.current = i;
      kick();
      navigator.vibrate?.(8);
      b.querySelectorAll<HTMLElement>(".lgt2-row:not(.lgt2-mag) .lgt2-item")[i]?.click();
    };
    b.addEventListener("pointerdown", down);
    b.addEventListener("pointermove", move);
    b.addEventListener("pointerup", up);
    b.addEventListener("pointercancel", up);
    const onSel = () => kick();
    root.addEventListener("lgt2:go", onSel);

    // hide while scrolling down
    let lastY = scrollY;
    const onScroll = () => {
      if (!hideOnScroll) return;
      const y = scrollY, d = y - lastY;
      if (Math.abs(d) < 6) return;
      root.classList.toggle("is-away", d > 0 && y > 240);
      lastY = y;
    };
    addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      b.removeEventListener("pointerdown", down);
      b.removeEventListener("pointermove", move);
      b.removeEventListener("pointerup", up);
      b.removeEventListener("pointercancel", up);
      root.removeEventListener("lgt2:go", onSel);
      removeEventListener("scroll", onScroll);
    };
  }, [n, hideOnScroll, uid]);

  // a tab change from outside (navigation) sets the lens moving
  useEffect(() => {
    nav.current?.dispatchEvent(new Event("lgt2:go"));
  }, [active]);

  const item = (t: GlassTab, i: number, copy: boolean) => {
    const inner = (
      <>
        {t.icon}
        {copy && <span className="lgt2-lbl">{t.label}</span>}
        {!copy && !!t.badge && <span className="lgt2-badge">{t.badge}</span>}
      </>
    );
    if (copy)
      return (
        <span key={i} className="lgt2-item">
          {inner}
        </span>
      );
    const props = {
      className: "lgt2-item",
      "aria-label": t.badge ? `${t.label}, ${t.badge}` : t.label,
      "aria-current": i === active ? ("page" as const) : undefined,
      onClick: () => {
        target.current = i;
        nav.current?.dispatchEvent(new Event("lgt2:go"));
        onSelect?.(i);
      },
    };
    return t.href ? (
      <Link key={i} href={t.href} {...props}>
        {inner}
      </Link>
    ) : (
      <button key={i} type="button" {...props}>
        {inner}
      </button>
    );
  };

  return (
    <nav ref={nav} className={`lgt2 ${className}`} aria-label={ariaLabel} style={{ width: `min(${n * 74}px, calc(100vw - 28px))` }}>
      <style>{CSS}</style>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <filter id={`${uid}-bend`} x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feImage ref={feImg} x="0" y="0" height="64" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="26" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={bar} className="lgt2-bar">
        <div className="lgt2-row">{tabs.map((t, i) => item(t, i, false))}</div>
        <div ref={lens} className="lgt2-lens" aria-hidden>
          <div className="lgt2-clip">
            <div ref={mag} className="lgt2-row lgt2-mag">
              {tabs.map((t, i) => item(t, i, true))}
            </div>
            <span className="lgt2-glare" />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default LiquidGlassTabBar;
