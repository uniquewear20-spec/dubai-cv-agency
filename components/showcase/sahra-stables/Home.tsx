"use client";

// SAHRA STABLES ESTATE, a fictional equestrian estate for sale on the desert edge outside Dubai. Sand,
// chestnut, olive and saddle brown from its photographs; Young Serif for display, Readex Pro for text.
// Its working parts: an estate plan with places pinned on the drone photograph, a plan of the house
// whose rooms open their photographs, and a visit planner. A Zenith Dubai concept.

import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { sized } from "@/lib/showcase/media";
import { DAY, FACTS, FAQ, IMG, MATERIALS, PLACES, PLACES_NEAR, PLAN, ROOMS, VISITS } from "@/lib/showcase/sahra-stables";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`ss-rv ${className}`}>
      {children}
    </div>
  );
}

function Logo() {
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

const noSub = () => () => {};
const dubaiDay = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function EstatePlan() {
  const [at, setAt] = useState(PLACES[0].id);
  const p = PLACES.find((x) => x.id === at)!;
  return (
    <section id="estate" className="ss-plan" aria-labelledby="ss-p-h">
      <div className="ss-plan-head">
        <h2 id="ss-p-h">The estate from the air</h2>
        <p className="ss-lede">Choose a place on the photograph or in the list.</p>
      </div>
      <div className="ss-plan-grid">
        <div className="ss-drone">
          <Img src={IMG.drone} alt="The estate from above: the long house and its courtyard, the arched stable block, the shade barn and white-railed paddocks, with dunes beyond" sizes="(min-width: 1000px) 64vw, 100vw" widths={[800, 1200, 1600]} />
          {PLACES.map((x, i) => (
            <button key={x.id} type="button" className="ss-pin" style={{ left: `${x.x}%`, top: `${x.y}%` }} aria-pressed={at === x.id} onClick={() => setAt(x.id)} aria-label={x.name}>
              {i + 1}
            </button>
          ))}
        </div>
        <div className="ss-plan-side">
          <ol className="ss-places">
            {PLACES.map((x) => (
              <li key={x.id}>
                <button type="button" aria-pressed={at === x.id} onClick={() => setAt(x.id)}>
                  {x.name}
                </button>
              </li>
            ))}
          </ol>
          <div className="ss-place" aria-live="polite">
            <div className="ss-place-img">
              <Img key={p.id} src={p.img} alt={p.alt} sizes="(min-width: 1000px) 30vw, 100vw" widths={[480, 800]} />
            </div>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HousePlan() {
  const [on, setOn] = useState("great");
  const r = PLAN.find((x) => x.id === on)!;
  const total = PLAN.filter((x) => !x.open).reduce((a, x) => a + x.m2, 0);
  return (
    <section id="house" className="ss-house" aria-labelledby="ss-h-h">
      <Reveal className="ss-house-head">
        <h2 id="ss-h-h">The house</h2>
        <p className="ss-lede">One storey, so every room opens onto the veranda or the courtyard. The rooms add up to {total} m², with the walls, halls and stores making 1,150 m² in all. Choose a room.</p>
      </Reveal>
      <div className="ss-house-grid">
        <svg viewBox="0 0 1000 530" className="ss-floor" role="group" aria-label="Plan of the house">
          <rect x="30" y="30" width="940" height="470" className="ss-floor-shell" />
          {PLAN.map((x) => (
            <g key={x.id} className={`ss-room${x.open ? " is-open" : ""}${on === x.id ? " is-on" : ""}`}>
              <rect x={x.x} y={x.y} width={x.w} height={x.h} role="button" tabIndex={0} aria-label={`${x.name}, ${x.m2} square metres`} aria-pressed={on === x.id} onClick={() => setOn(x.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOn(x.id))} />
              <text x={x.x + x.w / 2} y={x.y + x.h / 2 - (x.h > 60 ? 6 : -6)} textAnchor="middle">
                {x.name}
              </text>
              {x.h > 60 && (
                <text x={x.x + x.w / 2} y={x.y + x.h / 2 + 20} textAnchor="middle" className="ss-room-m2">
                  {x.m2} m²
                </text>
              )}
            </g>
          ))}
          <path d="M300 500v20M700 500v20" className="ss-floor-steps" />
        </svg>
        <div className="ss-room-card" aria-live="polite">
          <div className="ss-room-img">{r.img ? <Img key={r.id} src={r.img} alt={r.alt ?? ""} sizes="(min-width: 1000px) 30vw, 100vw" widths={[480, 800]} /> : <span className="ss-room-none">No photograph of this room yet</span>}</div>
          <h3>{r.name}</h3>
          <p className="ss-room-area">{r.m2} m²</p>
          <p>{r.note}</p>
        </div>
      </div>
    </section>
  );
}

function VisitPlanner() {
  const today = useSyncExternalStore(noSub, dubaiDay, () => "");
  const [type, setType] = useState(VISITS[0].id);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const v = VISITS.find((x) => x.id === type)!;
  const days = today
    ? Array.from({ length: 12 }, (_, i) => {
        const [y, m, d] = today.split("-").map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d + 1 + i));
        return { key: dt.toISOString().slice(0, 10), label: `${WD[dt.getUTCDay()]} ${dt.getUTCDate()} ${MON[dt.getUTCMonth()]}` };
      })
    : [];
  const dayLabel = days.find((d) => d.key === day)?.label;
  const pick = day && time && dayLabel ? `${v.name}, ${dayLabel} at ${time}` : "";
  return (
    <section id="visit" className="ss-visit" aria-labelledby="ss-v-h">
      <div>
        <h2 id="ss-v-h">Arrange a visit</h2>
        <p className="ss-lede">The estate is offered for sale with vacant possession. Visits are private, with the estate manager, and the price is given to buyers who have visited.</p>
        <fieldset>
          <legend>Kind of visit</legend>
          <div className="ss-chips">
            {VISITS.map((x) => (
              <button key={x.id} type="button" aria-pressed={type === x.id} onClick={() => { setType(x.id); setTime(null); }}>
                {x.name}
                <span>{x.mins < 60 ? `${x.mins} minutes` : `${x.mins / 60} hours`.replace("1.5 hours", "an hour and a half")}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Day</legend>
          <div className="ss-days">
            {days.map((d) => (
              <button key={d.key} type="button" aria-pressed={day === d.key} onClick={() => setDay(d.key)}>
                {d.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset disabled={!day}>
          <legend>Time</legend>
          <div className="ss-days">
            {v.times.map((t) => (
              <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)}>
                {t}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="ss-visit-form">
        <p className="ss-visit-pick">{pick || "Choose a kind of visit, a day and a time."}</p>
        <EnquiryForm key={pick} site="sahra-stables" lang="en" labels={LABELS} prefix="ss" interestOptions={[pick || "A private visit", "The particulars by email", "A call with the estate manager"]} footnote={<span className="ss-small">A concept: this request goes to Zenith Dubai, who designed the site.</span>} />
      </div>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "Your request",
  message: "Anything we should know",
  send: "Send the request",
  sending: "Sending…",
  sent: "Thank you. SAHRA STABLES is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

const MAT = ["Rammed earth, laid in bands", "Saddles stitched by hand", "Cast bronze on dark oak", "Oak and black iron on the stable doors"];
const INSIDE = ["The principal bedroom, shutters open to the paddocks", "The kitchen: oak, stone and copper", "The tack room", "The guest bath, facing the dunes"];

export default function SahraHome() {
  return (
    <div className="ss">
      <a href="#estate" className="ss-skip">
        Skip to the estate
      </a>
      <header className="ss-bar">
        <a href="#top" aria-label="SAHRA STABLES ESTATE, back to the top">
          <Logo />
        </a>
        <nav aria-label="Estate">
          <a href="#estate">The estate</a>
          <a href="#house">The house</a>
          <a href="#stables">Stables and arena</a>
          <a href="#around">Around</a>
        </nav>
        <a href="#visit" className="ss-btn ss-btn-small">
          Arrange a visit
        </a>
      </header>
      <a className="ss-concept" href="#faq">
        Concept website. SAHRA STABLES is fictional.
      </a>
      <main>
        <section id="top" className="ss-hero" aria-labelledby="ss-h1">
          <picture>
            <source media="(max-width: 700px)" srcSet={[480, 800, 1200].map((w) => `${sized(IMG.heroTall, w)} ${w}w`).join(", ")} sizes="100vw" />
            <Img src={IMG.hero} alt="The long house of rammed earth under its timber veranda, two horses grazing in a green paddock, dunes behind" eager sizes="100vw" widths={[800, 1200, 1600, 2000]} />
          </picture>
          <div className="ss-hero-copy">
            <h1 id="ss-h1">Where the paddocks meet the dunes</h1>
            <p>A private equestrian estate on the desert edge outside Dubai, offered for sale.</p>
          </div>
        </section>
        <section className="ss-facts" aria-label="The estate in brief">
          <dl>
            {FACTS.map((f) => (
              <div key={f.u}>
                <dt>
                  <strong>{f.v}</strong> {f.u}
                </dt>
                <dd>{f.d}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="ss-arrive" aria-labelledby="ss-a-h">
          <div className="ss-arrive-img">
            <Img src={IMG.avenue} alt="A straight gravel avenue between old ghaf trees, open iron gates, the house at the far end" sizes="100vw" widths={[800, 1200, 1600]} />
          </div>
          <Reveal className="ss-arrive-copy">
            <h2 id="ss-a-h">Arriving</h2>
            <p>The gates open onto a kilometre of gravel between ghaf trees that were here before the house. You hear the horses before you see the veranda.</p>
          </Reveal>
        </section>
        <EstatePlan />
        <HousePlan />
        <section className="ss-inside" aria-labelledby="ss-in-h">
          <div className="ss-inside-main">
            <Img src={IMG.great} alt="The great room: a leather sofa, a long oak table and the veranda open to the paddocks" sizes="100vw" widths={[800, 1200, 1600]} />
            <h2 id="ss-in-h">Oak, linen, leather, lime</h2>
          </div>
          <ul>
            {ROOMS.map((r, i) => (
              <li key={r}>
                <span className="ss-inside-img">
                  <Img src={r} alt={INSIDE[i]} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <span>{INSIDE[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section id="stables" className="ss-stables" aria-labelledby="ss-st-h">
          <div className="ss-stables-img">
            <Img src={IMG.stables} alt="The stable aisle under rammed-earth arches, a chestnut horse looking out of its box" sizes="(min-width: 900px) 55vw, 100vw" widths={[800, 1200]} />
          </div>
          <Reveal className="ss-stables-copy">
            <h2 id="ss-st-h">The stables</h2>
            <p>Built in the same rammed earth as the house, so the boxes stay cool without air conditioning: the walls hold the night air into the afternoon, and the arches catch the north wind.</p>
            <ul>
              <li>Twelve boxes, four by four metres, with rubber floors and automatic drinkers</li>
              <li>Two wash bays with hot water and a solarium</li>
              <li>Tack room, feed room and hay barn for a season</li>
              <li>A groom&apos;s flat of two bedrooms above the feed room</li>
            </ul>
          </Reveal>
        </section>
        <section className="ss-arena" aria-labelledby="ss-ar-h">
          <Img src={IMG.arena} alt="A rider in white schooling a chestnut horse at a canter in the covered arena, light falling through the roof, people watching from the gallery" sizes="100vw" widths={[800, 1200, 1600, 2000]} />
          <div className="ss-arena-copy">
            <h2 id="ss-ar-h">The covered arena</h2>
            <p>60 by 30 metres under a roof of dark timber trusses, open on the north side. Sand and fibre, watered each evening.</p>
          </div>
        </section>
        <section className="ss-materials" aria-labelledby="ss-m-h">
          <h2 id="ss-m-h">Made of the place</h2>
          <ul>
            {MATERIALS.map((m, i) => (
              <li key={m}>
                <span className="ss-mat-img">
                  <Img src={m} alt={MAT[i]} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <span>{MAT[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="ss-day" aria-labelledby="ss-d-h">
          <div className="ss-day-img">
            <Img src={IMG.court} alt="A groom washing down a grey horse in the courtyard under an olive tree" sizes="(min-width: 900px) 45vw, 100vw" widths={[800, 1200]} />
          </div>
          <div>
            <h2 id="ss-d-h">A day at Sahra</h2>
            <ol>
              {DAY.map((d) => (
                <li key={d.t}>
                  <time>{d.t}</time>
                  <span>{d.d}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="around" className="ss-around" aria-labelledby="ss-o-h">
          <Img src={IMG.dunes} alt="Two riders cantering along the crest of a red dune at sunset, the estate small in the distance" sizes="100vw" widths={[800, 1200, 1600, 2000]} />
          <div className="ss-around-copy">
            <h2 id="ss-o-h">Beyond the gate</h2>
            <p>The track runs straight into the dunes south of Al Qudra. By car, outside the rush hour:</p>
            <dl>
              {PLACES_NEAR.map((p) => (
                <div key={p.name}>
                  <dt>{p.name}</dt>
                  <dd>{p.t}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <VisitPlanner />
        <section id="faq" className="ss-faq" aria-labelledby="ss-q-h">
          <h2 id="ss-q-h">Questions</h2>
          <div>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="ss-footer">
        <Logo />
        <p className="ss-small">SAHRA STABLES ESTATE is fictional. The estate, plans, sizes and sale are illustrative, and the photographs are AI-generated for this concept. Drive times are approximate.</p>
        <p className="ss-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </footer>
    </div>
  );
}
