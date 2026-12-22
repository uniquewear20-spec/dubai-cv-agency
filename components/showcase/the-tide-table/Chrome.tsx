"use client";

// The frame around The Tide Table: the mark, the bar, the menu sheet, the notice and the footer, shared by every page.

import Link from "next/link";
import { useEffect, useRef } from "react";
import { NAV } from "@/lib/showcase/the-tide-table";
import { useBase } from "../kit/base";
import { useDialog, useReveal } from "../kit/hooks";

export function Mark({ size = 30 }: { size?: number }) {
  // A pier running out into three lines of water.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="tt-mark">
      <path d="M6 4v15M12 4v15M6 9h6M6 14h6" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M2 22c3-2 5-2 8 0s5 2 8 0 5-2 8 0 3 2 4 1M2 27c3-2 5-2 8 0s5 2 8 0 5-2 8 0 3 2 4 1" stroke="currentColor" strokeWidth="1.8" fill="none" className="tt-mark-sea" />
    </svg>
  );
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`tt-rv ${className}`}>
      {children}
    </div>
  );
}

/** The bar carries a line of water that fills from left to right as you read down the page. */
export function Bar({ onMenu, sunset }: { onMenu: () => void; sunset: string }) {
  const base = useBase("the-tide-table");
  const line = useRef<SVGPathElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const p = max > 0 ? scrollY / max : 0;
        line.current?.style.setProperty("stroke-dashoffset", String(1 - p));
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
    };
  }, []);
  return (
    <header className="tt-bar">
      <a href={`${base}#top`} className="tt-logo" aria-label="The Tide Table, back to the top">
        <Mark />
        <span>The Tide Table</span>
      </a>
      <nav className="tt-nav" aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`${base}#${n.id}`}>
            {n.label}
          </a>
        ))}
      </nav>
      <a href={`${base}#book`} className="tt-sun-pill">
        <span>Sunset today</span>
        <strong>{sunset || "…"}</strong>
      </a>
      <button type="button" className="tt-menu-btn" onClick={onMenu}>
        Menu
      </button>
      <svg className="tt-tide" viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden>
        <path d="M0 6 Q 25 0 50 6 T 100 6 T 150 6 T 200 6 T 250 6 T 300 6 T 350 6 T 400 6 T 450 6 T 500 6 T 550 6 T 600 6 T 650 6 T 700 6 T 750 6 T 800 6 T 850 6 T 900 6 T 950 6 T 1000 6" className="tt-tide-bg" pathLength={1} />
        <path ref={line} d="M0 6 Q 25 0 50 6 T 100 6 T 150 6 T 200 6 T 250 6 T 300 6 T 350 6 T 400 6 T 450 6 T 500 6 T 550 6 T 600 6 T 650 6 T 700 6 T 750 6 T 800 6 T 850 6 T 900 6 T 950 6 T 1000 6" className="tt-tide-fg" pathLength={1} />
      </svg>
    </header>
  );
}

export function Sheet({ open, close }: { open: boolean; close: () => void }) {
  const base = useBase("the-tide-table");
  const box = useDialog(open, close);
  if (!open) return null;
  return (
    <div className="tt-sheet" role="dialog" aria-modal="true" aria-label="Menu" ref={box}>
      <div className="tt-sheet-top">
        <span className="tt-logo">
          <Mark />
          <span>The Tide Table</span>
        </span>
        <button type="button" className="tt-menu-btn" onClick={close} data-autofocus>
          Close
        </button>
      </div>
      <nav className="tt-sheet-nav">
        {NAV.map((n) => (
          <a key={n.id} href={`${base}#${n.id}`} onClick={close}>
            {n.label}
          </a>
        ))}
      </nav>
      <a href="/showcase/" className="tt-sheet-foot">
        All concept websites
      </a>
    </div>
  );
}

export function Notice({ text, close }: { text: string | null; close: () => void }) {
  const box = useDialog(text !== null, close);
  if (text === null) return null;
  return (
    <div className="tt-modal" role="dialog" aria-modal="true" aria-labelledby="tt-notice-h">
      <button type="button" className="tt-scrim" aria-label="Close" tabIndex={-1} onClick={close} />
      <div className="tt-modal-box" ref={box}>
        <Mark size={40} />
        <h2 id="tt-notice-h">Your table would be on the pier</h2>
        {text && <p className="tt-modal-sum">{text}</p>}
        <p>The Tide Table is a concept website by Zenith Dubai. The restaurant is invented, so no table was booked and no fish was set aside. The sunset time was real.</p>
        <div className="tt-modal-actions">
          <button type="button" className="tt-btn" onClick={close} data-autofocus>
            Back to the pier
          </button>
          <Link href="/" className="tt-btn tt-btn-line">
            Want a website like this?
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const base = useBase("the-tide-table");
  return (
    <footer className="tt-footer">
      <span className="tt-logo">
        <Mark />
        <span>The Tide Table</span>
      </span>
      <nav aria-label="Footer">
        {NAV.map((n) => (
          <a key={n.id} href={`${base}#${n.id}`}>
            {n.label}
          </a>
        ))}
      </nav>
      <p className="tt-footer-note">The Tide Table is a fictional restaurant. The menu, prices, catch and photographs are illustrative and AI-generated for this concept; sunset times are calculated for Dubai.</p>
      <p className="tt-footer-note">
        <a href="/showcase/">Concept, design and build by Zenith Dubai</a>
      </p>
    </footer>
  );
}
