"use client";
// components/site/FloatingChat.tsx — the WhatsApp button in the corner of every page. It steps aside while one of the
// page's own large buttons is underneath it, so it never covers "Buy".

import React, { useEffect, useRef } from "react";

const LARGE = ".z-btn-primary, .z-btn-block";

export default function FloatingChat({ href }: { href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    let timer = 0;
    const look = () => {
      timer = 0;
      const r = a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      const points: [number, number][] = [[x, y], [x, r.top - 4], [x, r.bottom + 4], [r.left - 4, y], [r.right + 4, y], [r.left + 7, r.top + 7], [r.right - 7, r.top + 7], [r.left + 7, r.bottom - 7], [r.right - 7, r.bottom - 7]];
      a.toggleAttribute("data-away", points.some(([px, py]) => document.elementsFromPoint(px, py).some(e => e.matches(LARGE))));
    };
    const soon = () => { if (!timer) timer = window.setTimeout(look, 80); };
    soon();
    window.addEventListener("scroll", soon, { passive: true });
    window.addEventListener("resize", soon);
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", soon); window.removeEventListener("resize", soon); };
  }, []);
  return (
    <aside aria-label="WhatsApp"><a ref={ref} className="ft-wa" href={href} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M12 22a10 10 0 0 0 8.66-15 10 10 0 0 0-16.9 10.6L3 22l4.56-.7A10 10 0 0 0 12 22Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9.35 8.9c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.8 2.1.8 2.6.7 3.1.6.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.3-.1-.2-.2-.3-.5-.4l-1.9-.9c-.2-.1-.4-.1-.6.1-.2.2-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.5l.4-.5c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.5l-.8-2Z" fill="white" /></svg>
    </a></aside>
  );
}
