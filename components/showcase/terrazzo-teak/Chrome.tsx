"use client";

// The frame around TERRAZZO & TEAK and its band of drawn terrazzo, shared by the home page and the page for each project.

import Link from "next/link";
import { useMemo } from "react";
import { useBase } from "../kit/base";

/** Irregular chips scattered from a seed: the same seed always gives the same terrazzo. */
export function chipsFor(seed: number, colors: string[], h: number, n: number) {
  let s = seed;
  const r = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  return Array.from({ length: n }, () => {
    const cx = r() * 1200, cy = r() * h, size = 3 + r() * r() * 16, k = 4 + Math.floor(r() * 3), rot = r() * Math.PI;
    const pts = Array.from({ length: k }, (_, i) => {
      const a = rot + (i / k) * Math.PI * 2, rr = size * (0.55 + r() * 0.6);
      return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr * 0.8).toFixed(1)}`;
    }).join(" ");
    return { pts, fill: colors[Math.floor(r() * colors.length)] };
  });
}

/** A strip of terrazzo in the given colours. */
export function Terrazzo({ seed, colors, h = 90, n = 160, className = "" }: { seed: number; colors: string[]; h?: number; n?: number; className?: string }) {
  const chips = useMemo(() => chipsFor(seed, colors, h, n), [seed, colors, h, n]);
  return (
    <svg viewBox={`0 0 1200 ${h}`} preserveAspectRatio="xMidYMid slice" className={`tt2-terrazzo ${className}`} aria-hidden>
      <rect width="1200" height={h} fill="#efe8dc" />
      {chips.map((c, i) => (
        <polygon key={i} points={c.pts} fill={c.fill} />
      ))}
    </svg>
  );
}

export function Logo() {
  return (
    <span className="tt2-logo">
      Terrazzo <em>&amp;</em> Teak
    </span>
  );
}

export const BRAND = ["#5b6236", "#9a5a2b", "#b89552", "#d9cbb3", "#ffffff"];

export function Header() {
  const base = useBase("terrazzo-teak");
  return (
    <header className="tt2-bar">
      <a href={`${base}#top`} aria-label="TERRAZZO & TEAK, back to the top">
        <Logo />
      </a>
      <nav aria-label="Studio">
        <a href={`${base}#projects`}>Projects</a>
        <a href={`${base}#quiz`}>Style quiz</a>
        <a href={`${base}#estimate`}>Budget</a>
        <a href={`${base}#process`}>How we work</a>
      </nav>
      <a href={`${base}#studio`} className="tt2-btn tt2-btn-small">
        Start a project
      </a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="tt2-footer">
      <Terrazzo seed={7} colors={BRAND} h={50} n={150} className="tt2-band" />
      <div className="tt2-footer-in">
        <Logo />
        <p className="tt2-small">TERRAZZO &amp; TEAK is a fictional studio. Its projects, prices and photographs are illustrative and AI-generated for this concept.</p>
        <p className="tt2-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </div>
    </footer>
  );
}
