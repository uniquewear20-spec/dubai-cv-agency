"use client";

// Small parts every NOMAD page uses: pictures from this site's own set, icons, and the hooks that move things.
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { ALL_VIEWS, aspectOf, pic, picSet, widthsOf } from "@/lib/showcase/nomad/photos";

export const BASE = "/showcase/nomad";

/** A photograph from the list in photos.ts, in the sizes it was made in. `cut` = the piece without its ground. */
export function Pic({ view, cut = false, sizes, className, eager = false, zoom = false, alt, style, draggable }: { view: string; cut?: boolean; sizes: string; className?: string; eager?: boolean; zoom?: boolean; alt?: string; style?: CSSProperties; draggable?: boolean }) {
  const ws = widthsOf(view, cut);
  const w = ws[Math.min(1, ws.length - 1)];
  const known = !cut && ALL_VIEWS[view]?.ground !== "green";
  return (
    // eslint-disable-next-line @next/next/no-img-element -- finished files in three sizes, made at build time
    <img
      className={className}
      src={pic(view, w, cut)}
      srcSet={picSet(view, cut, zoom)}
      sizes={sizes}
      alt={alt ?? ALL_VIEWS[view]?.alt ?? ""}
      width={known ? w : undefined}
      height={known ? Math.round(w / aspectOf(view)) : undefined}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      style={style}
      draggable={draggable}
    />
  );
}

const PATHS: Record<string, string> = {
  search: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.3 15.3 20 20",
  bag: "M5.5 8.5h13l1 11.5h-15zM9 8.5V7a3 3 0 0 1 6 0v1.5",
  heart: "M12 19.5S4.5 15 4.5 9.4A3.9 3.9 0 0 1 12 7.6a3.9 3.9 0 0 1 7.5 1.8C19.5 15 12 19.5 12 19.5Z",
  user: "M12 4.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5ZM5 20c.6-3.7 3.3-5.5 7-5.5s6.4 1.8 7 5.5",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  left: "M14.5 5.5 8 12l6.5 6.5",
  right: "M9.5 5.5 16 12l-6.5 6.5",
  home: "M4.5 11 12 5l7.5 6v8.5h-5v-5h-5v5h-5z",
  shop: "M4.5 9.5h15l-1-4.5h-13zM5.5 9.5V20h13V9.5M9.5 20v-5h5v5",
  filter: "M4 7h16M7 12h10M10 17h4",
  expand: "M5 9.5V5h4.5M19 9.5V5h-4.5M5 14.5V19h4.5M19 14.5V19h-4.5",
  ruler: "M3.5 15.5 15.5 3.5l5 5-12 12zM7 12l2 2M10 9l2 2M13 6l2 2",
  check: "M5 12.5 10 17.5 19.5 7",
  play: "M8 5.5v13l11-6.5z",
  pause: "M8 5.5v13M16 5.5v13",
};
export function Icon({ name, fill = false }: { name: keyof typeof PATHS | string; fill?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name] ?? ""} />
    </svg>
  );
}

/** A slow line, or a visitor who asked their browser to save data: heavy extras come smaller. */
export function isThrifty() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string; downlink?: number } }).connection;
  return !!c && (!!c.saveData || /2g|3g/.test(c.effectiveType ?? "") || (c.downlink ?? 10) < 1.6);
}

/** Calm: the visitor's system asks for less motion, or they switched it off in the footer. */
export function isCalm() {
  if (typeof window === "undefined") return false;
  return document.documentElement.dataset.nmCalm === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches;
}
export function useCalm() {
  const [calm, set] = useState(false);
  useEffect(() => {
    const read = () => set(isCalm());
    read();
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", read);
    addEventListener("nomad:calm", read);
    return () => {
      mq.removeEventListener("change", read);
      removeEventListener("nomad:calm", read);
    };
  }, []);
  return calm;
}

/**
 * Runs `step` once per frame while the element is near the screen. `step` gets the seconds since the last frame, the time,
 * and how far the element has travelled through its pinned stretch (0..1).
 */
export function useStage(ref: RefObject<HTMLElement | null>, step: (dt: number, t: number, p: number) => void, on = true) {
  const fn = useRef(step);
  useEffect(() => {
    fn.current = step;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || !on) return;
    let raf = 0;
    let last = 0;
    let seen = false;
    const tick = (now: number) => {
      raf = 0;
      if (!seen) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      const r = el.getBoundingClientRect();
      const len = Math.max(1, r.height - innerHeight);
      fn.current(dt, now / 1000, Math.min(1, Math.max(0, -r.top / len)));
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        last = 0;
        if (seen && !raf) raf = requestAnimationFrame(tick);
      },
      { rootMargin: "12% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      seen = false;
    };
  }, [ref, on]);
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Adds `is-in` when the element first comes into view. */
export function useIn<T extends HTMLElement>(margin = "0px 0px -14% 0px") {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (isCalm()) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return ref;
}
