"use client";

// CLOUDLINE, five fictional villas on a ridge of Jebel Jais. The page is read like a descent: an
// altimeter on the right edge reads the height as you scroll down from the summit. Its working parts:
// the ridge photograph with the five plots marked on it, a two-level plan whose rooms open their
// photographs, an availability table and a viewing request. Built by Zenith Dubai as a concept.

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useReveal, useScrolledPast } from "../kit/hooks";
import { Img } from "../kit/Img";
import { AROUND, FAQ, IMG, MATERIALS, MATERIAL_TEXT, PLOTS, ROOMS_LIST, SECTIONS, SPECS, aed, statusLabel, type Plot, type Room } from "@/lib/showcase/cloudline";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`cl-rv ${className}`}>
      {children}
    </div>
  );
}

function Mark({ size = 28 }: { size?: number }) {
  // A ridge with a line of cloud below it.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="cl-mark">
      <path d="M3 19l8-10 5 6 4-4 9 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M3 25h26" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
    </svg>
  );
}

/** The altimeter: one tick per section, a reading that falls from the summit as you scroll down. */
function Altimeter() {
  const [active, setActive] = useState(0);
  const [m, setM] = useState(1930);
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(SECTIONS.findIndex((s) => s.id === e.target.id));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    els.forEach((el) => io.observe(el));
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        setM(Math.round(1930 - (max > 0 ? scrollY / max : 0) * 390));
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
    };
  }, []);
  return (
    <nav className="cl-alt" aria-label="Sections">
      <p className="cl-alt-read" aria-hidden>
        {m.toLocaleString("en-US")}
        <span>m</span>
      </p>
      <ol>
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={i === active ? "true" : undefined}>
              <span className="cl-alt-label">{s.label}</span>
              <span className="cl-alt-tick" aria-hidden />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Bar() {
  const solid = useScrolledPast(0.85);
  return (
    <header className={`cl-bar${solid ? " is-solid" : ""}`}>
      <a href="#top" className="cl-logo" aria-label="CLOUDLINE, back to the top">
        <Mark />
        <span>CLOUDLINE</span>
      </a>
      <p className="cl-bar-where">Jebel Jais, Ras Al Khaimah</p>
      <a href="#viewing" className="cl-btn cl-btn-small">
        Book a viewing
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="cl-hero" aria-label="CLOUDLINE">
      <div className="cl-hero-img">
        <Img src={IMG.hero} alt="A villa of dark basalt and glass on a cliff at dawn, its upper floor cantilevered over a sea of clouds" eager sizes="100vw" widths={[800, 1200, 1600]} />
        <span className="cl-fog" aria-hidden />
      </div>
      <div className="cl-hero-copy">
        <h1>Five houses above the weather</h1>
        <p>On a ridge of Jebel Jais, 1,600 metres up, where the valleys fill with cloud on winter mornings and the air stays cool in summer.</p>
        <div className="cl-hero-cta">
          <a href="#ridge" className="cl-btn">
            Choose a plot
          </a>
          <a href="#viewing" className="cl-btn cl-btn-ghost">
            Book a viewing
          </a>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="cl-intro">
      <Reveal className="cl-intro-in">
        <p className="cl-intro-big">Each villa is two long volumes of basalt and glass, one laid across the other, with the upper floor reaching six metres out over the cliff.</p>
        <p className="cl-intro-small">Five plots, far enough apart that no window looks at another house. Two hours from Dubai, a world away from the coast.</p>
      </Reveal>
    </section>
  );
}

function Ridge({ plot, setPlot, onView }: { plot: Plot; setPlot: (p: Plot) => void; onView: (p: Plot) => void }) {
  return (
    <section id="ridge" className="cl-ridge" aria-labelledby="cl-ridge-h">
      <div className="cl-ridge-head">
        <h2 id="cl-ridge-h">The ridge</h2>
        <p>Five plots along a kilometre of ridge, each a little higher than the last. Choose one on the photograph.</p>
      </div>
      <div className="cl-ridge-body">
        <div className="cl-ridge-map">
          <Img src={IMG.ridge} alt="Aerial view of the ridge with five dark villas along it above the clouds" sizes="(min-width: 1000px) 64vw, 100vw" widths={[800, 1200, 1600]} />
          {PLOTS.map((p) => (
            <button key={p.id} type="button" className={`cl-pin is-${p.status}${p.id === plot.id ? " is-on" : ""}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-pressed={p.id === plot.id} aria-label={`Plot ${p.id}, ${p.name}, ${statusLabel[p.status]}`} onClick={() => setPlot(p)}>
              {p.id}
            </button>
          ))}
        </div>
        <article className="cl-plot" aria-live="polite">
          <p className="cl-plot-kicker">
            Plot {plot.id} <span className={`cl-status is-${plot.status}`}>{statusLabel[plot.status]}</span>
          </p>
          <h3>{plot.name}</h3>
          <p className="cl-plot-note">{plot.note}</p>
          <dl>
            <div>
              <dt>Elevation</dt>
              <dd>{plot.elevation.toLocaleString("en-US")} m</dd>
            </div>
            <div>
              <dt>Plot</dt>
              <dd>{plot.plot.toLocaleString("en-US")} m²</dd>
            </div>
            <div>
              <dt>Built area</dt>
              <dd>{plot.built} m²</dd>
            </div>
            <div>
              <dt>Bedrooms</dt>
              <dd>{plot.beds}</dd>
            </div>
            <div>
              <dt>Faces</dt>
              <dd>{plot.faces}</dd>
            </div>
          </dl>
          <p className="cl-plot-price">{plot.status === "sold" ? "Sold" : aed(plot.price)}</p>
          <button type="button" className="cl-btn cl-btn-wide" disabled={plot.status === "sold"} onClick={() => onView(plot)}>
            {plot.status === "sold" ? "No longer available" : plot.status === "reserved" ? "Join the waiting list" : `Book a viewing of plot ${plot.id}`}
          </button>
        </article>
      </div>
    </section>
  );
}

function Villa() {
  return (
    <section id="villa" className="cl-villa">
      <div className="cl-villa-tall">
        <Img src={IMG.cantilever} alt="Looking up from the rocks at the upper floor of the villa cantilevered over the drop" sizes="(min-width: 900px) 34vw, 90vw" widths={[480, 800, 1200]} />
      </div>
      <Reveal className="cl-villa-copy">
        <h2>Six metres of nothing</h2>
        <p>The lower volume sits on the rock and holds the living room, kitchen and the pool terrace. The upper one turns twelve degrees towards the sunset and reaches out over the cliff, carrying the bedrooms on a steel truss hidden in its floor.</p>
        <p>From the principal bed there is no ground in sight, only cloud, or on clear days the long fall of the valley to the coast.</p>
      </Reveal>
      <div className="cl-villa-wide">
        <Img src={IMG.coffee} alt="A couple wrapped in wool blankets with coffee on a stone terrace above the clouds, seen from behind" sizes="(min-width: 900px) 50vw, 100vw" />
        <p className="cl-cap">Coffee above the weather, most mornings from November to March.</p>
      </div>
    </section>
  );
}

/** Rooms as polygons on two simplified plans. The upper floor is drawn turned 12 degrees. */
const SHAPES: Record<string, { pts: string; lx: number; ly: number }> = {
  living: { pts: "40,40 300,40 300,190 40,190", lx: 170, ly: 120 },
  kitchen: { pts: "300,40 440,40 440,190 300,190", lx: 370, ly: 120 },
  terrace: { pts: "40,190 560,190 560,290 40,290", lx: 300, ly: 245 },
  principal: { pts: "330,60 560,60 560,200 330,200", lx: 445, ly: 135 },
  bath: { pts: "230,60 330,60 330,200 230,200", lx: 280, ly: 135 },
  nook: { pts: "80,60 230,60 230,200 80,200", lx: 155, ly: 135 },
};

function Plans() {
  const [level, setLevel] = useState<"ground" | "upper">("ground");
  const rooms = ROOMS_LIST.filter((r) => r.level === level);
  const [roomId, setRoomId] = useState("living");
  const room: Room = rooms.find((r) => r.id === roomId) ?? rooms[0];
  return (
    <section id="plan" className="cl-plans" aria-labelledby="cl-plan-h">
      <div className="cl-plans-head">
        <h2 id="cl-plan-h">Plans</h2>
        <div className="cl-levels" role="tablist" aria-label="Floor">
          {(["ground", "upper"] as const).map((l) => (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={level === l}
              onClick={() => {
                setLevel(l);
                setRoomId(ROOMS_LIST.find((r) => r.level === l)!.id);
              }}
            >
              {l === "ground" ? "Ground floor" : "Upper floor, the cantilever"}
            </button>
          ))}
        </div>
      </div>
      <div className="cl-plans-body">
        <div className="cl-plan">
          <svg viewBox="0 0 600 330" role="group" aria-label={level === "ground" ? "Ground floor plan" : "Upper floor plan"}>
            <g transform={level === "upper" ? "rotate(-12 300 150)" : undefined}>
              {level === "upper" && <rect x="60" y="50" width="520" height="160" className="cl-plan-shell" />}
              {level === "ground" && <rect x="30" y="30" width="540" height="270" className="cl-plan-shell" />}
              {level === "ground" && (
                <g className="cl-plan-static" aria-hidden>
                  <polygon points="440,40 560,40 560,190 440,190" />
                  <text x="500" y="120" textAnchor="middle">
                    Guest suite
                  </text>
                </g>
              )}
              {rooms.map((r) => {
                const s = SHAPES[r.id];
                return (
                  <g key={r.id} className={`cl-plan-room${r.id === room.id ? " is-on" : ""}`} role="button" tabIndex={0} aria-pressed={r.id === room.id} aria-label={`${r.name}, ${r.area} square metres`} onClick={() => setRoomId(r.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setRoomId(r.id))}>
                    <polygon points={s.pts} />
                    <text x={s.lx} y={s.ly} textAnchor="middle">
                      {r.name}
                    </text>
                    <text x={s.lx} y={s.ly + 18} textAnchor="middle" className="cl-plan-area">
                      {r.area} m²
                    </text>
                  </g>
                );
              })}
            </g>
            {level === "upper" && (
              <text x="560" y="315" textAnchor="end" className="cl-plan-note">
                Cantilever, 6 m over the cliff
              </text>
            )}
          </svg>
        </div>
        <figure className="cl-room" aria-live="polite">
          <div className="cl-room-img">
            <Img key={room.id} src={room.img} alt={room.alt} sizes="(min-width: 1000px) 42vw, 100vw" widths={[480, 800, 1200]} className="cl-fade" />
          </div>
          <figcaption>
            <strong>{room.name}</strong> {room.line}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Edge() {
  return (
    <section id="edge" className="cl-edge" aria-label="The edge">
      <Img src={IMG.edge} alt="Water level along the infinity pool at the cliff edge, clouds and peaks beyond" sizes="100vw" widths={[1200, 1600]} />
      <p className="cl-edge-cap">The pool is heated to 30 °C and ends where the cliff does.</p>
    </section>
  );
}

function Night() {
  return (
    <section className="cl-night" aria-label="Night on the ridge">
      <Img src={IMG.night} alt="The villa lit from inside at night, a fire bowl burning on the terrace under the stars" sizes="100vw" widths={[1200, 1600]} />
      <Reveal className="cl-night-copy">
        <h2>Night on the ridge</h2>
        <p>No street lights for twenty kilometres. The fire bowl is lit, the glass goes dark, and the stars come down to the edge of the cloud.</p>
      </Reveal>
    </section>
  );
}

function Materials() {
  return (
    <section id="materials" className="cl-materials" aria-labelledby="cl-mat-h">
      <div className="cl-mat-head">
        <h2 id="cl-mat-h">Materials</h2>
        <p>Four things to touch, chosen for a place that is cold one month and bright the next.</p>
      </div>
      <ul className="cl-mat-grid">
        {MATERIALS.map((src, i) => (
          <li key={src}>
            <Img src={src} alt={MATERIAL_TEXT[i].t} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
            <h3>{MATERIAL_TEXT[i].t}</h3>
            <p>{MATERIAL_TEXT[i].d}</p>
          </li>
        ))}
      </ul>
      <dl className="cl-specs">
        {SPECS.map((s) => (
          <div key={s.k}>
            <dt>{s.k}</dt>
            <dd>{s.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Mountain() {
  return (
    <section id="mountain" className="cl-mountain" aria-labelledby="cl-mtn-h">
      <h2 id="cl-mtn-h">The mountain</h2>
      <ul>
        {AROUND.map((a) => (
          <li key={a.t}>
            <div className="cl-mtn-img">
              <Img src={a.img} alt={a.alt} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
            </div>
            <h3>{a.t}</h3>
            <p>{a.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Availability({ onPick }: { onPick: (p: Plot) => void }) {
  return (
    <section id="availability" className="cl-avail" aria-labelledby="cl-av-h">
      <h2 id="cl-av-h">Availability</h2>
      <div className="cl-table-wrap">
        <table className="cl-table">
          <thead>
            <tr>
              <th scope="col">Plot</th>
              <th scope="col">Elevation</th>
              <th scope="col">Plot area</th>
              <th scope="col">Built</th>
              <th scope="col">Bedrooms</th>
              <th scope="col">Price</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {PLOTS.map((p) => (
              <tr key={p.id}>
                <th scope="row">
                  <button type="button" className="cl-row-btn" onClick={() => onPick(p)}>
                    {p.id}, {p.name}
                  </button>
                </th>
                <td>{p.elevation.toLocaleString("en-US")} m</td>
                <td>{p.plot.toLocaleString("en-US")} m²</td>
                <td>{p.built} m²</td>
                <td>{p.beds}</td>
                <td>{p.status === "sold" ? "–" : aed(p.price)}</td>
                <td>
                  <span className={`cl-status is-${p.status}`}>{statusLabel[p.status]}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cl-small">Prices include the plot, the finished villa and connection to the estate road, water and power. Payment in four stages through construction.</p>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "Plot",
  message: "When you would like to come up",
  send: "Request the viewing",
  sending: "Sending…",
  sent: "Thank you. CLOUDLINE is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

function Viewing({ plot }: { plot: Plot }) {
  const options = [plot, ...PLOTS.filter((p) => p.id !== plot.id && p.status !== "sold")].filter((p) => p.status !== "sold").map((p) => `Plot ${p.id}, ${p.name}`);
  return (
    <section id="viewing" className="cl-viewing" aria-labelledby="cl-view-h">
      <div className="cl-viewing-copy">
        <h2 id="cl-view-h">Come up and see</h2>
        <p>Viewings are on weekday mornings, when the cloud is most likely to be below the ridge. We drive you up from Ras Al Khaimah or meet you at the estate gate, and the show villa is heated and open.</p>
        <ol className="cl-steps">
          <li>Choose a plot and a week that suits you.</li>
          <li>We confirm a morning and send directions to the gate.</li>
          <li>Breakfast on the terrace of the show villa, then the plots on foot.</li>
        </ol>
      </div>
      <EnquiryForm key={plot.id} site="cloudline" lang="en" labels={LABELS} prefix="cl" interestOptions={[...options, "Not sure yet"]} footnote={<span className="cl-small">Sent to Zenith Dubai, who designed this concept.</span>} />
    </section>
  );
}

function Faq() {
  return (
    <section className="cl-faq" id="faq" aria-labelledby="cl-faq-h">
      <h2 id="cl-faq-h">Questions</h2>
      <div>
        {FAQ.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function CloudlineHome() {
  const [plot, setPlot] = useState<Plot>(PLOTS[0]);
  const viewing = useRef<HTMLDivElement>(null);
  const goView = (p: Plot) => {
    setPlot(p);
    document.getElementById("viewing")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const pick = (p: Plot) => {
    setPlot(p);
    document.getElementById("ridge")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <div className="cl" ref={viewing}>
      <a href="#ridge" className="cl-skip">
        Skip to the plots
      </a>
      <Bar />
      <Altimeter />
      <a className="cl-concept" href="#faq">
        Concept website. CLOUDLINE is fictional.
      </a>
      <main>
        <Hero />
        <Intro />
        <Ridge plot={plot} setPlot={setPlot} onView={goView} />
        <Villa />
        <Plans />
        <Edge />
        <Night />
        <Materials />
        <Mountain />
        <Availability onPick={pick} />
        <Viewing plot={plot} />
        <Faq />
      </main>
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
    </div>
  );
}
