"use client";

// The frame around SAHRA STABLES ESTATE: the mark, the bar and the footer, shared by the home page and the stables.

import Link from "next/link";
import { useBase } from "../kit/base";

export function Logo() {
  return (
    <span className="ss-logo">
      <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden>
        <path d="M2 20h22M4 20V9l9-6 9 6v11" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9 20v-6a4 4 0 0 1 8 0v6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      SAHRA
    </span>
  );
}

export function Header() {
  const base = useBase("sahra-stables");
  return (
    <header className="ss-bar">
      <a href={`${base}#top`} aria-label="SAHRA STABLES ESTATE, back to the top">
        <Logo />
      </a>
      <nav aria-label="Estate">
        <a href={`${base}#estate`}>The estate</a>
        <a href={`${base}#house`}>The house</a>
        <a href={`${base}#stables`}>Stables and arena</a>
        <a href={`${base}#around`}>Around</a>
      </nav>
      <a href={`${base}#visit`} className="ss-btn ss-btn-small">
        Arrange a visit
      </a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="ss-footer">
      <Logo />
      <p className="ss-small">SAHRA STABLES ESTATE is fictional. The estate, plans, sizes and sale are illustrative, and the photographs are AI-generated for this concept. Drive times are approximate.</p>
      <p className="ss-small">
        <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
      </p>
    </footer>
  );
}
