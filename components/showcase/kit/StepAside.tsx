"use client";
// components/showcase/kit/StepAside.tsx — the fixed "Concept website" tag fades while something a visitor may want to
// press is underneath it, and comes back as soon as the page moves on. It never blocks a button.

import { useEffect } from "react";

const PRESS = "a,button,input,select,textarea,summary,label,[role=button]";
const drawn = (e: Element | null): boolean => {
  for (let a = e; a && a !== document.documentElement; a = a.parentElement) {
    const s = getComputedStyle(a);
    if (s.visibility === "hidden" || Number(s.opacity) < 0.1) return false;
  }
  return true;
};

export default function StepAside({ tag }: { tag: string }) {
  useEffect(() => {
    let timer = 0;
    const under = (el: HTMLElement): boolean => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      for (const x of [4, 0.25 * r.width, 0.5 * r.width, 0.75 * r.width, r.width - 4].map(d => r.left + d)) for (const y of [2, 0.25 * r.height, 0.5 * r.height, 0.75 * r.height, r.height - 2].map(d => r.top + d)) for (const e of document.elementsFromPoint(x, y)) {
        if (el.contains(e)) continue;
        const p = e.closest(PRESS);
        if (!p || p.contains(el)) continue;
        const q = p.getBoundingClientRect();
        // A picture or a stage that is one large link isn't in the way of anything.
        if (q.width * q.height < window.innerWidth * window.innerHeight * 0.3 && drawn(p)) return true;
      }
      return false;
    };
    const look = () => {
      timer = 0;
      const el = document.querySelector<HTMLElement>(tag);
      if (!el) return;
      const away = document.activeElement !== el && under(el);
      el.style.transition = "opacity .18s";
      el.style.opacity = away ? "0" : "";
      el.style.pointerEvents = away ? "none" : "";
    };
    const soon = () => { if (!timer) timer = window.setTimeout(look, 90); };
    soon();
    const later = window.setTimeout(look, 1500);
    window.addEventListener("scroll", soon, { passive: true });
    window.addEventListener("resize", soon);
    return () => { window.clearTimeout(timer); window.clearTimeout(later); window.removeEventListener("scroll", soon); window.removeEventListener("resize", soon); };
  }, [tag]);
  return null;
}
