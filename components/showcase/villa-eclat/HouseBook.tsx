"use client";

// Villa Éclat's house book: what an agent would put in your hands after the film. The four levels by the lift's own floor
// indicator, the same views by day and at blue hour, every room in one reel, the materials, and the schedule of areas.

import Link from "next/link";
import { useState } from "react";
import { LEVELS } from "@/lib/showcase/villa-eclat";
import { Emblem, Logo } from "./Hero";
import { Light, Materials, Plans, Rule, Sheet } from "./Sections";

const HOME = "/showcase/villa-eclat/";
const PARTS = [["plans", "The lift"], ["light", "Day and night"], ["rooms", "Every room"], ["materials", "Materials"], ["schedule", "Areas"]] as const;

function Schedule() {
  const [ft, setFt] = useState(false);
  const f = (m2: number) => (ft ? `${Math.round(m2 * 10.7639).toLocaleString("en-US")} sq ft` : `${m2.toLocaleString("en-US")} m²`);
  const total = LEVELS.reduce((a, l) => a + l.rooms.reduce((b, r) => b + r.m2, 0), 0);
  return (
    <section className="ve-sec veb-areas" id="schedule" aria-labelledby="veb-a-h">
      <header className="ve-sec-head">
        <h2 id="veb-a-h">Areas</h2>
        <p>Every room and terrace, level by level. Stairs, corridors and walls make up the rest of the 2,150 m². <button type="button" className="veb-unit" onClick={() => setFt((v) => !v)}>{ft ? "Show square metres" : "Show square feet"}</button></p>
      </header>
      <div>
        {[...LEVELS].reverse().map((l) => (
          <div key={l.id}>
            <h3>{l.name}<span>{f(l.rooms.reduce((a, r) => a + r.m2, 0))}</span></h3>
            <Rule />
            <dl>{l.rooms.map((r) => <div key={r.id}><dt>{r.name}</dt><dd>{f(r.m2)}</dd></div>)}</dl>
          </div>
        ))}
      </div>
      <p className="veb-total">All together<strong>{f(total)}</strong></p>
    </section>
  );
}

export default function HouseBook() {
  return (
    <div className="ve veb">
      <header className="ve-top is-plain is-solid">
        <Link className="ve-top-menu" href={HOME}>The house</Link>
        <Link className="ve-top-word" href={HOME} aria-label="Villa Éclat, the house">Villa Éclat</Link>
        <Link className="ve-top-inq" href={`${HOME}#viewing`}>Inquire</Link>
      </header>
      <main>
        <section className="veb-cover" aria-labelledby="veb-h">
          <div className="veb-frame">
            <Emblem className="veb-em" id="veb-emblem" />
            <h1 id="veb-h">The house book</h1>
            <Rule />
            <p>Four levels, twenty-three rooms and terraces, and the hours of the day.</p>
            <nav aria-label="In this book"><ol>{PARTS.map(([id, n]) => <li key={id}><a href={`#${id}`}>{n}</a></li>)}</ol></nav>
            <p className="veb-concept">A concept by Zenith Dubai. The villa is fictional.</p>
          </div>
        </section>
        <Plans />
        <Light />
        <div id="rooms"><Sheet /></div>
        <Materials />
        <Schedule />
        <section className="veb-end">
          <p>The rest has to be seen.</p>
          <Link className="ve-btn-solid" href={`${HOME}#viewing`}>Book a private viewing</Link>
        </section>
      </main>
      <footer className="ve-foot"><Logo className="ve-foot-logo" id="veb-foot" /><p className="ve-foot-note">Villa Éclat is a fictional property, presented by Zenith Dubai as a concept website. Areas, plans and photographs are illustrative. <Link href="/showcase/">See more concept websites</Link></p></footer>
    </div>
  );
}
