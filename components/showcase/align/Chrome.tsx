"use client";

// The frame around ALIGN, and the physios' diary, shared by the home page and the page for each area.

import Link from "next/link";
import { PHYSIOS, type PhysioId } from "@/lib/showcase/align";
import { useBase } from "../kit/base";

export function Logo() {
  return (
    <span className="al-logo">
      <svg width="16" height="26" viewBox="0 0 16 26" aria-hidden>
        <circle cx="8" cy="3.5" r="3" fill="currentColor" />
        <rect x="6" y="8" width="4" height="4" rx="1.4" fill="currentColor" />
        <rect x="6" y="13.5" width="4" height="4" rx="1.4" fill="currentColor" />
        <rect x="6" y="19" width="4" height="4" rx="1.4" fill="#2546d6" />
      </svg>
      ALIGN
    </span>
  );
}

export const noSub = () => () => {};

export const dubaiDay = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

export const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

export const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Free starts for a physio on a day: 08:00 to 20:00, with taken slots drawn from a seed. */
export function free(who: PhysioId, day: string, wd: number, mins: number) {
  if (!(PHYSIOS[who].days as readonly number[]).includes(wd)) return [];
  const h = hash(`${who}|${day}`);
  const out: number[] = [];
  for (let t = 8 * 60; t + mins <= 20 * 60; t += 30) {
    const slot = (t - 480) / 30;
    if ((h >> (slot % 24)) & 1) continue;
    out.push(t);
  }
  return out;
}

export function Header() {
  const base = useBase("align");
  return (
    <header className="al-bar">
      <a href={`${base}#top`} aria-label="ALIGN, back to the top">
        <Logo />
      </a>
      <nav aria-label="Clinic">
        <a href={`${base}#finder`}>Where it hurts</a>
        <a href={`${base}#treatments`}>Treatments</a>
        <a href={`${base}#first`}>Your first visit</a>
        <a href={`${base}#visit`}>Visit</a>
      </nav>
      <a href={`${base}#finder`} className="al-btn al-btn-small">
        Book
      </a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="al-footer">
      <Logo />
      <p className="al-small">ALIGN is a fictional clinic. Its physiotherapists, prices and photographs are illustrative and AI-generated for this concept. Nothing on this page is medical advice.</p>
      <p className="al-small">
        <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
      </p>
    </footer>
  );
}
