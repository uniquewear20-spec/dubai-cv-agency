"use client";

// The frame around LANTERN CAPITAL, shared by the home page and the page for each service.

import Link from "next/link";
import { useBase } from "../kit/base";

export function Lantern({ glow = 1, size = 22 }: { glow?: number; size?: number }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 20 28" aria-hidden className="lc-lantern">
      <path d="M10 1v3M6 4h8l1 3H5z" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 7h10l-1 15H6z" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5.8 8h8.4l-.9 13H6.7z" fill="#f3c86a" style={{ opacity: glow }} />
      <path d="M4 22h12v3H4z" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="lc-logo">
      <Lantern size={16} />
      Lantern Capital
    </span>
  );
}

export function Header() {
  const base = useBase("lantern-capital");
  return (
    <header className="lc-bar">
      <a href={`${base}#top`} aria-label="LANTERN CAPITAL, back to the top">
        <Logo />
      </a>
      <nav aria-label="Firm">
        <a href={`${base}#services`}>Services</a>
        <a href={`${base}#how`}>How we work</a>
        <a href={`${base}#profile`}>Risk profile</a>
        <a href={`${base}#firm`}>The firm</a>
      </nav>
      <a href={`${base}#contact`} className="lc-btn lc-btn-small">
        Request a meeting
      </a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="lc-footer">
      <Logo />
      <p className="lc-small">LANTERN CAPITAL is a fictional firm. It is not regulated, holds no money and gives no financial advice. Its services, fees and photographs are illustrative and AI-generated for this concept.</p>
      <p className="lc-small">
        <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
      </p>
    </footer>
  );
}
