"use client";

// Mews 22's sale particulars, as the agent would hand them to you on the cobbles: a card that unfolds into four panels
// with the house, the plans to scale, the street and the costs. It folds, and it prints on one landscape sheet. Under
// it, two things buyers in England always ask about: what stays in the house, and how long until the keys.

import Link from "next/link";
import { useState } from "react";
import { FACTS, IMG, PARTICULARS, ROOMS, STATIONS, gbp, stampDuty } from "@/lib/showcase/mews-22";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { Bar, Footer, Mark } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

const PRICE = 4_250_000;
const FITTINGS = [
  { t: "Stays", d: "In the price", l: ["The range cooker and the marble island", "Every bookshelf, and the ladder", "The front door, its knocker and its two keys", "The freestanding bath", "The wisteria, which would not come anyway"] },
  { t: "Goes", d: "With the owners", l: ["The drawing-room chandelier", "The bistro table in the courtyard", "The pictures, though their hooks stay"] },
  { t: "Ask", d: "Open to an offer", l: ["Curtains and shutters, made for these windows", "The desk in the study, which was built in the room"] },
];
const ROAD = [
  { w: "Day 1", t: "Your offer is accepted", d: "The agent writes to both sides and takes the house off the market." },
  { w: "Weeks 1 to 8", t: "Solicitors and surveyors", d: "Searches, a survey, and questions about the lane and the boundary. This is the slow part." },
  { w: "Exchange", t: "You sign, and pay a tenth", d: `The deposit is usually 10 percent, ${gbp(PRICE / 10)}. After this, nobody can walk away for free.` },
  { w: "Completion", t: "The keys", d: "Often two weeks after exchange. The balance moves in the morning and the house is yours by lunch." },
  { w: "14 days later", t: "Stamp duty is due", d: `${gbp(stampDuty(PRICE, false, false).total)} at this price for a main home. Your solicitor pays it for you.` },
];

/* the plans, in metres, to one scale */
const M = 19;
const R = ({ x, y, w, h, n, s }: { x: number; y: number; w: number; h: number; n: string; s?: string }) => (
  <g>
    <rect x={x * M} y={y * M} width={w * M} height={h * M} className="mwp-room" />
    <text x={(x + w / 2) * M} y={(y + h / 2) * M + (s ? -2 : 3)} textAnchor="middle">{n}</text>
    {s && <text x={(x + w / 2) * M} y={(y + h / 2) * M + 10} textAnchor="middle" className="s">{s}</text>}
  </g>
);
function Plans() {
  return (
    <svg viewBox="-6 -20 206 372" className="mwp-plans" role="img" aria-label="Ground and first floor plans, to scale">
      <text x="0" y="-7" className="t">Ground floor</text>
      <rect x="0" y="0" width={9.6 * M} height={7.9 * M} className="mwp-wall" /><rect x={0.2 * M} y={0.2 * M} width={9.2 * M} height={7.5 * M} className="mwp-room" />
      <R x={0.2} y={0.2} w={4.1} h={3.6} n="Kitchen" s="4.1 × 3.6" />
      <g className="mwp-yard"><R x={4.5} y={0.2} w={4.9} h={3.2} n="Courtyard" s="4.0 × 3.2" /><circle cx={8.5 * M} cy={1.1 * M} r="8" /><circle cx={8.9 * M} cy={2.7 * M} r="6" /></g>
      <R x={0.2} y={3.5} w={5.8} h={4.2} n="Drawing room" s="5.8 × 4.2" />
      <R x={6.2} y={5.6} w={3.2} h={2.1} n="Hall" />
      <path d={`M${6.2 * M} ${3.6 * M}h${3.2 * M}v${1.8 * M}h${-3.2 * M}z${Array.from({ length: 9 }, (_, i) => `M${(6.5 + i * 0.32) * M} ${3.6 * M}v${1.8 * M}`).join("")}`} className="mwp-stair" />
      <path d={`M${0.9 * M} ${7.8 * M}h${4.2 * M}M${7.3 * M} ${7.8 * M}h${1 * M}`} className="mwp-door" />
      <g transform="translate(0 186)">
        <text x="0" y="-7" className="t">First floor</text>
        <rect x="0" y="0" width={9.6 * M} height={7.9 * M} className="mwp-wall" /><rect x={0.2 * M} y={0.2 * M} width={9.2 * M} height={7.5 * M} className="mwp-room" />
        <R x={0.2} y={0.2} w={3.2} h={2.6} n="Bath" s="3.2 × 2.6" />
        <R x={0.2} y={3.7} w={4.6} h={4} n="Bedroom" s="4.6 × 4.0" />
        <R x={6} y={4.8} w={3.4} h={2.9} n="Study" s="3.4 × 2.9" />
        <path d={`M${5 * M} ${2.6 * M}h${3.6 * M}v${1.8 * M}h${-3.6 * M}z${Array.from({ length: 10 }, (_, i) => `M${(5.3 + i * 0.32) * M} ${2.6 * M}v${1.8 * M}`).join("")}`} className="mwp-stair" />
      </g>
    </svg>
  );
}

export default function ParticularsPage() {
  const see = useReveal<HTMLDivElement>("0px 0px -18% 0px");
  const [folded, setFolded] = useState(false);
  const [feet, setFeet] = useState(false);
  const duty = stampDuty(PRICE, false, false);
  const size = (s: string) => { const m = s.match(/^(.*?) \((.*)\)$/); return m ? (feet ? m[2] : m[1]) : s; };
  return (
    <div className="mw mwp">
      <a href="#stays" className="mw-skip">Skip to what stays</a>
      <Bar />
      <Link className="mw-concept" href="/showcase/mews-22/#faq">Concept website. Mews 22 is fictional.</Link>
      <StepAside tag=".mw-concept" />
      <main>
        <header className="mwp-head">
          <h1>The particulars</h1>
          <p>Everything about the house on one card. Unfold it, fold it, or print it and bring it with you.</p>
          <div>
            <button type="button" className="mw-btn" onClick={() => setFolded((f) => !f)} aria-pressed={!folded}>{folded ? "Unfold it" : "Fold it"}</button>
            <button type="button" className="mwp-line" onClick={() => { setFolded(false); setTimeout(() => print(), 350); }}>Print it</button>
            <button type="button" className="mwp-line" onClick={() => setFeet((f) => !f)}>{feet ? "Show metres" : "Show feet"}</button>
          </div>
        </header>
        <div className={`mwp-table${folded ? " is-folded" : ""}`} ref={see}>
          <article className="mwp-card">
            <section className="mwp-p mwp-1">
              <Img src={IMG.door} alt="The black front door of Mews 22 under its wisteria" eager sizes="(max-width: 900px) 90vw, 24vw" widths={[480, 800]} />
              <div><Mark size={34} /><h2>Mews 22</h2><p>A cobbled lane in Mayfair, London</p><strong>{FACTS[0].v}</strong></div>
            </section>
            <div className="mwp-fold f2">
              <section className="mwp-p mwp-2">
                <h3>The house</h3>
                <p>Built for two carriages and a groom, and lived in properly since. Two bedrooms, or one and a study; one good room on the ground floor; a courtyard that gets the sun until three.</p>
                <dl>{ROOMS.map((r) => <div key={r.id}><dt>{r.name}</dt><dd>{size(r.size)}</dd></div>)}</dl>
                <p className="mw-small">{FACTS[3].v}. {FACTS[4].v}.</p>
              </section>
              <div className="mwp-fold f3">
                <section className="mwp-p mwp-3"><h3>The plans</h3><Plans /><p className="mw-small">To one scale. Sizes in metres, at the widest point.</p></section>
                <div className="mwp-fold f4">
                  <section className="mwp-p mwp-4">
                    <h3>The lane, and the bill</h3>
                    <dl>{STATIONS.map((s) => <div key={s.t}><dt>{s.t}</dt><dd>{s.m} min</dd></div>)}</dl>
                    <h4>To buy</h4>
                    <dl><div><dt>Guide price</dt><dd>{gbp(PRICE)}</dd></div><div><dt>Stamp duty, as your main home</dt><dd>{gbp(duty.total)}</dd></div></dl>
                    <h4>To keep</h4>
                    <dl>{PARTICULARS.slice(1, 4).map((p) => <div key={p.k}><dt>{p.k}</dt><dd>{p.v}</dd></div>)}</dl>
                    <p className="mw-small">Viewing by appointment. A concept by Zenith Dubai; the house is fictional.</p>
                  </section>
                </div>
              </div>
            </div>
          </article>
        </div>
        <section className="mwp-stays" id="stays" aria-labelledby="mwp-s-h">
          <h2 id="mwp-s-h">What stays, and what goes</h2>
          <div>{FITTINGS.map((f) => <div key={f.t}><h3>{f.t}</h3><p>{f.d}</p><ul>{f.l.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
        </section>
        <section className="mwp-road" aria-labelledby="mwp-r-h">
          <h2 id="mwp-r-h">From offer to keys</h2>
          <ol>{ROAD.map((r) => <li key={r.w}><span>{r.w}</span><h3>{r.t}</h3><p>{r.d}</p></li>)}</ol>
          <p className="mw-small">How a freehold sale usually runs in England. Your solicitor will know your case better.</p>
          <Link href="/showcase/mews-22/#viewing" className="mw-btn">Book a viewing</Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
