"use client";

// The frame around CLOUDLINE: the mark, the bar and the footer, shared by the home page and the five villa pages.

import Link from "next/link";
import type { ReactNode } from "react";
import { useBase } from "../kit/base";
import { useReveal, useScrolledPast } from "../kit/hooks";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`cl-rv ${className}`}>
      {children}
    </div>
  );
}

export function Mark({ size = 28 }: { size?: number }) {
  // A ridge with a line of cloud below it.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="cl-mark">
      <path d="M3 19l8-10 5 6 4-4 9 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M3 25h26" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
    </svg>
  );
}

export function Bar() {
  const base = useBase("cloudline");
  const solid = useScrolledPast(0.85);
  return (
    <header className={`cl-bar${solid ? " is-solid" : ""}`}>
      <a href={`${base}#top`} className="cl-logo" aria-label="CLOUDLINE, back to the top">
        <Mark />
        <span>CLOUDLINE</span>
      </a>
      <p className="cl-bar-where">Jebel Jais, Ras Al Khaimah</p>
      <a href={`${base}#viewing`} className="cl-btn cl-btn-small">
        Book a viewing
      </a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="cl-footer">
      <span className="cl-logo">
        <Mark />
        <span>CLOUDLINE</span>
      </span>
      <p>Five villas on a ridge of Jebel Jais, Ras Al Khaimah.</p>
      <p className="cl-small">CLOUDLINE is a fictional development. Villas, plots, prices, availability and photographs are illustrative and AI-generated for this concept.</p>
      <p className="cl-small">
        <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
      </p>
    </footer>
  );
}
