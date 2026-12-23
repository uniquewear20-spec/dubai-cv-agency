"use client";

// The frame around SEVEN KNOTS: the mark, the bar and the footer, shared by the home page and the yacht pages.

import Link from "next/link";
import type { ReactNode } from "react";
import { useBase } from "../kit/base";
import { useReveal } from "../kit/hooks";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`sk-rv ${className}`}>
      {children}
    </div>
  );
}

export function Logo() {
  return (
    <span className="sk-logo">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="1" opacity=".5" />
        <path d="M12 4l2.4 8L12 20l-2.4-8z" fill="#2bb3b1" />
      </svg>
      SEVEN KNOTS
    </span>
  );
}

export function Header() {
  const base = useBase("seven-knots");
  return (
    <header className="sk-bar">
      <a href={`${base}#top`} aria-label="SEVEN KNOTS, back to the top">
        <Logo />
      </a>
      <nav aria-label="Charter">
        <a href={`${base}#fleet`}>The yachts</a>
        <a href={`${base}#plan`}>Plan your day</a>
        <a href={`${base}#aboard`}>On board</a>
        <a href={`${base}#night`}>Overnight</a>
      </nav>
      <a href={`${base}#plan`} className="sk-btn sk-btn-small">
        Get a quote
      </a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="sk-footer">
      <Logo />
      <p className="sk-small">SEVEN KNOTS is a fictional charter company. The yachts, rates and chart are illustrative, and the photographs are AI-generated for this concept. The chart is not for navigation.</p>
      <p className="sk-small">
        <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
      </p>
    </footer>
  );
}
