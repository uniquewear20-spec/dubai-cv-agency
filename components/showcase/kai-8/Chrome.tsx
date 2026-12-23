"use client";

// The frame around KAI 8: the mark, the bar, the menu sheet, the notice and the footer, shared by every page.

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { NAV } from "@/lib/showcase/kai-8";
import { useBase } from "../kit/base";
import { useDialog, useReveal } from "../kit/hooks";

export function Mark({ size = 26 }: { size?: number }) {
  // The counter seen from above: an L of hinoki with one red seat.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="k8-mark">
      <path d="M5 21h17V6h5v20H5z" fill="currentColor" />
      <circle cx="13" cy="15" r="2.6" className="k8-mark-dot" />
    </svg>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`k8-rv ${className}`}>
      {children}
    </div>
  );
}

export function Bar({ onMenu }: { onMenu: () => void }) {
  const base = useBase("kai-8");
  const [active, setActive] = useState(-1);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(NAV.findIndex((n) => n.id === e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const on = () => {
      setSolid(scrollY > innerHeight * 0.7);
      if (scrollY < innerHeight * 0.5) setActive(-1);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", on);
    };
  }, []);
  return (
    <header className={`k8-bar${solid ? " is-solid" : ""}`}>
      <a href={`${base}#top`} className="k8-logo" aria-label="KAI 8, back to the top">
        <Mark />
        <span>KAI 8</span>
      </a>
      <nav className="k8-seatnav" aria-label="Chapters">
        <ol>
          {NAV.map((n, i) => (
            <li key={n.id}>
              <a href={`${base}#${n.id}`} aria-current={i === active ? "true" : undefined} className={i <= active ? "is-past" : undefined}>
                <span className="k8-dot" aria-hidden />
                <span className="k8-tip">{n.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <span className="k8-seatnav-now" aria-hidden>
          {active >= 0 ? NAV[active].label : "Eight seats"}
        </span>
      </nav>
      <a href={`${base}#seats`} className="k8-btn k8-btn-bar">
        Reserve
      </a>
      <button type="button" className="k8-menu-btn" onClick={onMenu}>
        Menu
      </button>
    </header>
  );
}

export function Sheet({ open, close }: { open: boolean; close: () => void }) {
  const base = useBase("kai-8");
  const box = useDialog(open, close);
  if (!open) return null;
  return (
    <div className="k8-sheet" role="dialog" aria-modal="true" aria-label="Menu" ref={box}>
      <div className="k8-sheet-top">
        <span className="k8-logo">
          <Mark />
          <span>KAI 8</span>
        </span>
        <button type="button" className="k8-menu-btn" onClick={close} data-autofocus>
          Close
        </button>
      </div>
      <ol className="k8-sheet-nav">
        {NAV.map((n, i) => (
          <li key={n.id}>
            <a href={`${base}#${n.id}`} onClick={close}>
              <span className="k8-sheet-n">{i + 1}</span>
              {n.label}
            </a>
          </li>
        ))}
        <li>
          <Link href="/showcase/kai-8/season/" onClick={close}>
            <span className="k8-sheet-n" />
            What the month brings
          </Link>
        </li>
      </ol>
      <a href="/showcase/" className="k8-sheet-foot">
        All concept websites
      </a>
    </div>
  );
}

export function Notice({ open, close, summary }: { open: boolean; close: () => void; summary: string }) {
  const box = useDialog(open, close);
  if (!open) return null;
  return (
    <div className="k8-modal" role="dialog" aria-modal="true" aria-labelledby="k8-notice-h">
      <button type="button" className="k8-scrim" aria-label="Close" tabIndex={-1} onClick={close} />
      <div className="k8-modal-box" ref={box}>
        <Mark size={36} />
        <h2 id="k8-notice-h">Your seats would be held now</h2>
        {summary && <p className="k8-modal-sum">{summary}</p>}
        <p>KAI 8 is a concept website by Zenith Dubai. The counter is invented, so nothing was booked and no card was asked for.</p>
        <div className="k8-modal-actions">
          <button type="button" className="k8-btn" onClick={close} data-autofocus>
            Back to the counter
          </button>
          <Link href="/" className="k8-btn k8-btn-line">
            Want a website like this?
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const base = useBase("kai-8");
  return (
    <footer className="k8-footer">
      <div className="k8-footer-top">
        <span className="k8-logo">
          <Mark />
          <span>KAI 8</span>
        </span>
        <p>Eight seats, one counter, two sittings a night.</p>
      </div>
      <nav aria-label="Footer">
        {NAV.map((n) => (
          <a key={n.id} href={`${base}#${n.id}`}>
            {n.label}
          </a>
        ))}
        <Link href="/showcase/kai-8/season/">What the month brings</Link>
      </nav>
      <p className="k8-footer-note">KAI 8 is a fictional restaurant. The menu, prices, address and photographs are illustrative and AI-generated for this concept.</p>
      <p className="k8-footer-note">
        <a href="/showcase/">Concept, design and build by Zenith Dubai</a>
      </p>
    </footer>
  );
}
