"use client";

// The frame around Mews 22: the mark, the bar and the footer, shared by the home page and the particulars.

import Link from "next/link";
import { NAV } from "@/lib/showcase/mews-22";
import { useBase } from "../kit/base";

export function Mark({ size = 30 }: { size?: number }) {
  // A mews front: an arched door beside carriage doors.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="mw-mark">
      <path d="M4 28V9h24v19" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 28v-8a3 3 0 0 1 6 0v8" fill="currentColor" />
      <rect x="17" y="17" width="8" height="11" fill="currentColor" />
      <circle cx="10" cy="7" r="1.6" className="mw-mark-w" />
      <circle cx="15" cy="6" r="1.6" className="mw-mark-w" />
      <circle cx="21" cy="7" r="1.6" className="mw-mark-w" />
    </svg>
  );
}

export function Bar() {
  const base = useBase("mews-22");
  return (
    <header className="mw-bar">
      <a href={`${base}#top`} className="mw-logo" aria-label="Mews 22, back to the top">
        <Mark />
        <span>Mews 22</span>
      </a>
      <nav aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`${base}#${n.id}`}>
            {n.label}
          </a>
        ))}
      </nav>
      <a href={`${base}#viewing`} className="mw-btn mw-btn-small">
        Book a viewing
      </a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mw-footer">
      <span className="mw-logo">
        <Mark />
        <span>Mews 22</span>
      </span>
      <p className="mw-small">Mews 22 is a fictional house. The rooms, price, particulars and photographs are illustrative and AI-generated for this concept. Stamp duty rates are those published for England.</p>
      <p className="mw-small">
        <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
      </p>
    </footer>
  );
}
