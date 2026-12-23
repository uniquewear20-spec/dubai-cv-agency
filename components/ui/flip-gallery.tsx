"use client";

/**
 * The client-supplied Flip Gallery (21st.dev), rebuilt for NOMAD and taken further:
 * - any content per picture (`render`), so product views keep their crops and embroidered marks while they fly;
 * - the autoplay ring is a real control: it plays or pauses the slideshow, and once you pick a view yourself the
 *   slideshow stops and the ring turns into a position gauge;
 * - swipe on the viewer, arrow keys, Home and End while the gallery has focus; Enter or a tap on the viewer opens it
 *   (`onOpen`, the product page's zoom);
 * - a rail that sizes itself to the number of pictures (one column beside the viewer on wide screens, one row under it
 *   on phones), and an external `paused` switch for when something covers the gallery.
 *
 * As in the original, every picture lives for good in one layer over the layout, so nothing reloads or blanks: a swap
 * is a GSAP Flip in which the viewer's picture shrinks into the slot the chosen one leaves while the chosen one grows
 * into the viewer, both at once, and the caption rolls over between them.
 */

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

gsap.registerPlugin(Flip, useGSAP);

export type FlipItem = { src: string; alt: string; title: string; note?: string };

type Props = {
  items: FlipItem[];
  /** Seconds each picture stays before the slideshow moves on. 0 turns it off. */
  interval?: number;
  /** How long a swap takes, in seconds. */
  duration?: number;
  className?: string;
  /** What each frame shows; defaults to the picture covering the frame. */
  render?: (i: number) => ReactNode;
  /** Told the index now in the viewer. */
  onChange?: (i: number) => void;
  /** The viewer was tapped, clicked or entered. */
  onOpen?: (i: number) => void;
  /** Holds the slideshow, e.g. while a layer covers the gallery. */
  paused?: boolean;
  label?: string;
  /** The viewer's label for assistive technology, e.g. "Zoom in". */
  openLabel?: string;
};

type View = { active: number; slots: number[] };
const RING = 2 * Math.PI * 15; // the ring's circumference: radius 15 in a 36 box
const QUERY = "(prefers-reduced-motion: reduce)";
// the system setting, or a site's own switch marking <html data-nm-calm="1"> (announced with a "nomad:calm" event)
const subscribe = (cb: () => void) => {
  const m = matchMedia(QUERY);
  m.addEventListener("change", cb);
  addEventListener("nomad:calm", cb);
  return () => {
    m.removeEventListener("change", cb);
    removeEventListener("nomad:calm", cb);
  };
};
const lessMotion = () => matchMedia(QUERY).matches || document.documentElement.dataset.nmCalm === "1";
const framesOf = (root: HTMLElement) => gsap.utils.toArray<HTMLElement>("[data-frame]", root);
const placeOf = (root: HTMLElement, i: number, v: View) => root.querySelector<HTMLElement>(i === v.active ? "[data-viewer]" : `[data-slot="${v.slots.indexOf(i)}"]`);

export function FlipGallery({ items, interval = 5, duration = 0.9, className = "", render, onChange, onOpen, paused = false, label = "Gallery", openLabel = "Open" }: Props) {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const count = items.length;
  const reduced = useSyncExternalStore(subscribe, lessMotion, () => false);
  const [view, setView] = useState<View>(() => ({ active: 0, slots: items.map((_, i) => i).slice(1) }));
  const [shown, setShown] = useState(0); // the caption's picture, which changes mid-roll
  const [auto, setAuto] = useState(interval > 0);
  const placed = useRef(view);
  const { active, slots } = view;
  const playing = auto && !reduced && count > 1;

  // every frame sits on its place; again whenever the layout changes size
  const settle = useCallback(() => {
    const r = root.current;
    if (!r) return;
    framesOf(r).forEach((f, i) => {
      const to = placeOf(r, i, placed.current);
      if (to) Flip.fit(f, to, { scale: false });
    });
  }, []);
  useEffect(() => {
    settle();
    const ro = new ResizeObserver(settle);
    ro.observe(root.current!);
    // pictures can change the layout once fonts and styles settle
    const t = setTimeout(settle, 400);
    return () => {
      ro.disconnect();
      clearTimeout(t);
    };
  }, [settle]);

  const show = useCallback(
    (target: number, manual = true) => {
      const to = ((target % count) + count) % count;
      if (manual) setAuto(false);
      if (to === active || busy.current) return;
      setView((v) => ({ active: to, slots: v.slots.map((s) => (s === to ? v.active : s)) }));
    },
    [active, count],
  );

  useEffect(() => {
    onChange?.(view.active);
  }, [view.active, onChange]);

  // the swap: both pictures fly at once, the caption rolls over in between
  useEffect(() => {
    const r = root.current;
    if (!r || placed.current.active === view.active) return;
    const from = placed.current.active;
    placed.current = view;
    const fs = framesOf(r);
    const lines = caption.current ? gsap.utils.toArray<HTMLElement>(".fg-line > span", caption.current) : [];
    if (reduced) {
      settle();
      queueMicrotask(() => setShown(view.active));
      return;
    }
    busy.current = true;
    gsap.set(fs, { zIndex: 1 });
    gsap.set(fs[view.active], { zIndex: 3 });
    gsap.set(fs[from], { zIndex: 2 });
    const fromTo = placeOf(r, from, view), toTo = placeOf(r, view.active, view);
    if (fromTo) Flip.fit(fs[from], fromTo, { scale: false, duration, ease: "power3.inOut" });
    if (toTo)
      Flip.fit(fs[view.active], toTo, {
        scale: false,
        duration,
        ease: "power3.inOut",
        onComplete: () => {
          busy.current = false;
        },
      });
    else busy.current = false;
    const tl = gsap
      .timeline()
      .to(lines, { yPercent: -110, duration: 0.28, ease: "power2.in", stagger: 0.04 })
      .add(() => setShown(view.active))
      .fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "power3.out", stagger: 0.07, immediateRender: false }, "+=0.12");
    return () => {
      tl.kill();
    };
  }, [view, duration, settle, reduced]);

  // the ring: a countdown while the slideshow plays, the position in the set when it does not
  const timer = useRef<gsap.core.Tween | null>(null);
  const hold = useRef({ hover: false, away: false, paused });
  const apply = useCallback(() => {
    const h = hold.current;
    if (h.hover || h.away || h.paused) timer.current?.pause();
    else timer.current?.resume();
  }, []);
  useGSAP(
    () => {
      const el = ring.current;
      if (!el) return;
      if (!playing) {
        gsap.to(el, { strokeDashoffset: RING * (1 - (active + 1) / count), duration: reduced ? 0 : 0.6, ease: "power3.out" });
        return;
      }
      timer.current = gsap.fromTo(el, { strokeDashoffset: RING }, { strokeDashoffset: 0, duration: interval, ease: "none", delay: duration * 0.6, onComplete: () => show(active + 1, false) });
      apply();
      return () => {
        timer.current?.kill();
        timer.current = null;
      };
    },
    { dependencies: [active, playing, interval, show, count, reduced], revertOnUpdate: true },
  );
  useEffect(() => {
    hold.current.paused = paused;
    apply();
  }, [paused, apply]);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      hold.current.away = !e.isIntersecting;
      apply();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [apply]);
  const hover = (on: boolean) => {
    hold.current.hover = on;
    apply();
  };

  // a swipe on the viewer steps through; a tap (or Enter) opens it
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const down = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
    swiped.current = false;
  };
  const up = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swiped.current = true;
      show(active + (dx < 0 ? 1 : -1));
    }
  };
  const keys = (e: React.KeyboardEvent) => {
    const go = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: count - 1 }[e.key];
    if (go === undefined || (e.target as HTMLElement).closest("input,select,textarea")) return;
    e.preventDefault();
    show(go);
  };

  const nudge = (slot: number, on: boolean) => {
    const r = root.current;
    const inner = r && framesOf(r)[slots[slot]]?.firstElementChild;
    if (inner && !reduced) gsap.to(inner, { scale: on ? 1.06 : 1, duration: 0.7, ease: "power3.out" });
  };

  if (!count) return null;
  const it = items[shown] ?? items[0];
  const pad = (v: number) => String(v).padStart(2, "0");

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={keys}
      onPointerEnter={() => hover(true)}
      onPointerLeave={() => hover(false)}
      onFocus={() => hover(true)}
      onBlur={() => hover(false)}
      className={`fg${slots.length ? "" : " fg-single"} ${className}`}
      style={{ ["--fg-n" as string]: Math.max(1, slots.length) }}
    >
      <button
        type="button"
        data-viewer
        data-cursor={onOpen ? "Zoom" : undefined}
        className="fg-viewer"
        aria-label={`${openLabel}: ${items[active].alt}`}
        onPointerDown={down}
        onPointerUp={up}
        onClick={() => {
          if (swiped.current) return;
          onOpen?.(active);
        }}
      />

      {slots.length > 0 && (
        <ul className="fg-rail" aria-label="Other views">
          {slots.map((i, k) => (
            <li key={k}>
              <button type="button" data-slot={k} className="fg-slot" onClick={() => show(i)} onPointerEnter={() => nudge(k, true)} onPointerLeave={() => nudge(k, false)} aria-label={`Show ${items[i].title}`} />
            </li>
          ))}
        </ul>
      )}

      <div className="fg-bar">
        <div ref={caption} className="fg-cap">
          <p className="fg-line fg-title">
            <span>{it.title}</span>
          </p>
          {it.note && (
            <p className="fg-line fg-note">
              <span>{it.note}</span>
            </p>
          )}
        </div>
        {count > 1 && (
          <div className="fg-ctrl">
            <button type="button" className="fg-step" onClick={() => show(active - 1)}>
              Prev
            </button>
            <button
              type="button"
              className="fg-ring"
              onClick={() => setAuto((a) => !a)}
              disabled={reduced}
              aria-pressed={playing}
              aria-label={`${pad(active + 1)}/${pad(count)}, ${playing ? "pause" : "play"} the slideshow`}
              title={playing ? "Pause" : "Play"}
            >
              <svg viewBox="0 0 36 36" aria-hidden="true">
                <circle cx="18" cy="18" r="15" className="fg-ring-track" />
                <circle ref={ring} cx="18" cy="18" r="15" className="fg-ring-fill" strokeDasharray={RING} strokeDashoffset={RING} />
              </svg>
              <span aria-hidden="true">
                {pad(active + 1)}
                <i>/{pad(count)}</i>
              </span>
            </button>
            <button type="button" className="fg-step" onClick={() => show(active + 1)}>
              Next
            </button>
          </div>
        )}
      </div>

      <div aria-hidden="true" className="fg-layer">
        {items.map((t, i) => (
          <div key={t.src + i} data-frame className="fg-frame">
            <div className="fg-frame-in">
              {render ? (
                render(i)
              ) : (
                // eslint-disable-next-line @next/next/no-img-element -- any source
                <img src={t.src} alt="" />
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="nm-vh" aria-live="polite">
        {items[active].title}, {active + 1} of {count}.
      </p>
    </section>
  );
}

export default FlipGallery;
