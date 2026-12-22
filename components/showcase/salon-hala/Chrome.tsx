"use client";

// The frame around SALON HALA, shared by the home page and the page for each service.

import Link from "next/link";
import { useBase } from "../kit/base";

export function Logo() {
  return (
    <span className="sh-logo">
      <svg width="18" height="24" viewBox="0 0 18 24" aria-hidden>
        <path d="M1.5 23V9.5a7.5 7.5 0 0 1 15 0V23" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="9" cy="9.5" r="3" fill="none" stroke="#c6a46a" strokeWidth="1.4" />
      </svg>
      SALON HALA
    </span>
  );
}

export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;

export function Head({ len }: { len: number }) {
  const end = [32, 47, 60, 74][len];
  return (
    <svg viewBox="0 0 60 80" aria-hidden className="sh-head">
      <path d={`M17 22C16 8 44 8 43 22C44 ${end - 8} 45 ${end - 2} 46 ${end}C38 ${end + 3} 22 ${end + 3} 14 ${end}C15 ${end - 2} 16 ${end - 8} 17 22Z`} className="sh-head-hair" />
      <circle cx="30" cy="24" r="10" className="sh-head-face" />
      <path d="M9 80C10 63 20 56 30 56S50 63 51 80" className="sh-head-body" />
    </svg>
  );
}

export function Header() {
  const base = useBase("salon-hala");
  return (
    <header className="sh-bar">
      <a href={`${base}#top`} aria-label="SALON HALA, back to the top">
        <Logo />
      </a>
      <nav aria-label="Salon">
        <a href={`${base}#services`}>Services</a>
        <a href={`${base}#stylists`}>Stylists</a>
        <a href={`${base}#shop`}>Shop</a>
        <a href={`${base}#visit`}>Visit</a>
      </nav>
      <a href={`${base}#book`} className="sh-btn sh-btn-small">
        Book
      </a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="sh-footer">
      <Logo />
      <p className="sh-small">SALON HALA is a fictional salon. Stylists, prices, the diary and the photographs are illustrative and AI-generated for this concept. Nothing can be booked or bought here.</p>
      <p className="sh-small">
        <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
      </p>
    </footer>
  );
}
