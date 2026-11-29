"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "./Hero";
import { Availability, Coast, Design, FilmHero, Intro, Line, More, Residence, Services, Wide } from "./Landing";
import { Light, Materials, Plans, Rule, Sheet, Viewing } from "./Sections";

const PAGES = [
  { id: "residence", name: "Residence" },
  { id: "rooms", name: "Every room" },
  { id: "design", name: "Design" },
  { id: "availability", name: "Availability" },
  { id: "services", name: "Services" },
  { id: "coast", name: "The coast" },
  { id: "viewing", name: "Contact" },
];

function Menu({ onClose }: { onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", key);
    box.current?.querySelector<HTMLElement>("button")?.focus();
    return () => removeEventListener("keydown", key);
  }, [onClose]);
  return (
    <div className="ve-menu" role="dialog" aria-modal="true" aria-label="Menu" ref={box}>
      <button className="ve-menu-x" onClick={onClose}>Close</button>
      <nav aria-label="The house">
        <ul className="ve-menu-big">
          {PAGES.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} onClick={onClose}>{p.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      <Rule className="ve-menu-rule" />
    </div>
  );
}

export default function VillaEclat() {
  const [menu, setMenu] = useState(false);
  // Over the film the header is only its two words; past it, a paper bar with the name in the middle.
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > innerHeight * 0.85);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <div className="ve">
      <header className={`ve-top is-plain${solid ? " is-solid" : ""}`}>
        <button className="ve-top-menu" onClick={() => setMenu(true)} aria-haspopup="dialog">
          <span aria-hidden className="ve-top-bars"><i /><i /></span>
          Menu
        </button>
        <a className="ve-top-word" href="#top" aria-label="Villa Éclat, back to the top">Villa Éclat</a>
        <a className="ve-top-inq" href="#viewing">Inquire</a>
      </header>
      {menu && <Menu onClose={() => setMenu(false)} />}
      <main>
        <FilmHero />
        <Intro />
        <Line />
        <Wide k="day" alt="Villa Éclat from the beach by day" />
        <Residence />
        <Sheet />
        <Design />
        <Materials />
        <Light />
        <Availability />
        <Plans />
        <Services />
        <Coast />
        <More />
        <Viewing />
      </main>
      <footer className="ve-foot ve-foot-grid">
        <div>
          <Logo className="ve-foot-logo" id="ve-em-foot" />
        </div>
        <ul>
          {PAGES.map((p) => (
            <li key={p.id}><a href={`#${p.id}`}>{p.name}</a></li>
          ))}
        </ul>
        <div>
          <p>Viewings by private appointment.</p>
          <a href="#viewing">Request a viewing</a>
        </div>
        <p className="ve-foot-note">
          Villa Éclat is a fictional property. This is a concept website designed and built by Zenith Dubai; the photographs and films are generated, and nothing here is for sale. <a href="/showcase/">See more concept websites</a>
        </p>
      </footer>
    </div>
  );
}
