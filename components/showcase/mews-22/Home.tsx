"use client";

// MEWS 22, a fictional mews house for sale in Mayfair. The house is shown the way you meet it: from
// the cobbles. A line drawing of its front is the way in: each window and door opens the room behind
// it. Then plans, the lane, Mayfair on foot, a real stamp duty calculator for England, the
// particulars and a viewing request. Built by Zenith Dubai as a concept website.

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { FACTS, FAQ, IMG, MATERIALS, MATERIAL_TEXT, NAV, NEARBY, PARTICULARS, ROOMS, STATIONS, gbp, stampDuty, type Room } from "@/lib/showcase/mews-22";

const noSub = () => () => {};

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`mw-rv ${className}`}>
      {children}
    </div>
  );
}

function Mark({ size = 30 }: { size?: number }) {
  // A mews front: an arched door beside carriage doors.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="mw-mark">
      <path d="M4 28V9h24v19" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 28v-8a3 3 0 0 1 6 0v8" fill="currentColor" />
      <rect x="17" y="17" width="8" height="11" fill="currentColor" />
      <circle cx="10" cy="7" r="1.6" className="mw-mark-w" />
      <circle cx="15" cy="6" r="1.6" className="mw-mark-w" />
      <circle cx="21" cy="7" r="1.6" className="mw-mark-w" />
    </svg>
  );
}

function Bar() {
  return (
    <header className="mw-bar">
      <a href="#top" className="mw-logo" aria-label="Mews 22, back to the top">
        <Mark />
        <span>Mews 22</span>
      </a>
      <nav aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`}>
            {n.label}
          </a>
        ))}
      </nav>
      <a href="#viewing" className="mw-btn mw-btn-small">
        Book a viewing
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="mw-hero" aria-label="Mews 22">
      <div className="mw-hero-img">
        <Img src={IMG.hero} alt="A cream stucco mews house with a glossy black door and carriage doors under a cascade of wisteria on a cobbled lane" eager sizes="(min-width: 900px) 66vw, 100vw" widths={[800, 1200, 1600]} />
      </div>
      <div className="mw-hero-copy">
        <p className="mw-kicker">For sale, a cobbled mews in Mayfair</p>
        <h1>A house behind the wisteria</h1>
        <p>Two bedrooms in a former carriage house, on a lane where cars only stop to unload. Ten minutes on foot from Bond Street and six from Hyde Park.</p>
        <p className="mw-hero-price">Guide price £4,250,000</p>
        <div className="mw-hero-cta">
          <a href="#inside" className="mw-btn">
            Step inside
          </a>
          <a href="#viewing" className="mw-link">
            Book a viewing
          </a>
        </div>
      </div>
      <div className="mw-hero-door">
        <Img src={IMG.door} alt="The glossy black front door with a brass knocker under an arch of wisteria" sizes="(min-width: 900px) 20vw, 1px" widths={[480, 800]} />
      </div>
    </section>
  );
}

function Facts() {
  return (
    <section className="mw-facts" aria-label="Key facts">
      <dl>
        {FACTS.map((f) => (
          <div key={f.k}>
            <dt>{f.k}</dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** The front of the house as a line drawing; each opening leads to the room behind it. */
const OPENINGS: { id: string; label: string; shape: ReactNode }[] = [
  { id: "bedroom", label: "First floor, left window: principal bedroom", shape: <rect x="70" y="96" width="120" height="104" rx="2" /> },
  { id: "bath", label: "First floor, small window: bathroom", shape: <rect x="250" y="110" width="70" height="80" rx="2" /> },
  { id: "study", label: "First floor, right window: study", shape: <rect x="380" y="96" width="120" height="104" rx="2" /> },
  { id: "kitchen", label: "Front door: kitchen", shape: <path d="M88 400V300a42 42 0 0 1 84 0v100Z" /> },
  { id: "drawing", label: "Carriage doors: drawing room", shape: <rect x="260" y="262" width="240" height="138" rx="2" /> },
  { id: "courtyard", label: "Side gate: courtyard", shape: <rect x="530" y="300" width="44" height="100" rx="2" /> },
];

function Facade({ room, setRoom }: { room: Room; setRoom: (r: Room) => void }) {
  return (
    <svg viewBox="0 0 600 440" className="mw-facade" role="group" aria-label="The front of the house. Choose a window or door to see the room behind it.">
      <rect x="40" y="40" width="480" height="360" className="mw-f-wall" />
      <rect x="520" y="250" width="70" height="150" className="mw-f-wall mw-f-side" />
      <path d="M30 40h500M40 228h480" className="mw-f-line" />
      {/* window boxes and glazing bars */}
      <path d="M70 148h120M130 96v104M380 148h120M440 96v104M285 110v80M250 150h70" className="mw-f-bars" />
      <rect x="64" y="200" width="132" height="12" className="mw-f-box" />
      <rect x="374" y="200" width="132" height="12" className="mw-f-box" />
      <path d="M260 262v138M380 262v138M300 262v138M340 262v138M420 262v138M460 262v138" className="mw-f-bars" />
      {/* wisteria */}
      <g className="mw-f-wisteria" aria-hidden>
        {Array.from({ length: 64 }, (_, i) => {
          const x = 50 + ((i * 37) % 460);
          const y = 46 + ((i * 53) % 46) + (i % 5 === 0 ? ((i * 13) % 70) : 0);
          return <circle key={i} cx={x} cy={y} r={3 + (i % 3)} />;
        })}
        {Array.from({ length: 22 }, (_, i) => (
          <circle key={`d${i}`} cx={76 + ((i * 11) % 110)} cy={232 + ((i * 17) % 60)} r={2.5 + (i % 2)} />
        ))}
      </g>
      {OPENINGS.map((o) => (
        <g
          key={o.id}
          className={`mw-f-open${o.id === room.id ? " is-on" : ""}`}
          role="button"
          tabIndex={0}
          aria-pressed={o.id === room.id}
          aria-label={o.label}
          onClick={() => setRoom(ROOMS.find((r) => r.id === o.id)!)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setRoom(ROOMS.find((r) => r.id === o.id)!);
            }
          }}
        >
          {o.shape}
        </g>
      ))}
      <circle cx="160" cy="352" r="4" className="mw-f-knob" />
      <path d="M0 404h600" className="mw-f-line" />
      <g className="mw-f-cobbles" aria-hidden>
        {Array.from({ length: 48 }, (_, i) => (
          <ellipse key={i} cx={8 + (i % 24) * 25 + (i >= 24 ? 12 : 0)} cy={i >= 24 ? 428 : 414} rx="10" ry="4" />
        ))}
      </g>
    </svg>
  );
}

function Inside() {
  const [room, setRoom] = useState<Room>(ROOMS[0]);
  return (
    <section id="inside" className="mw-inside" aria-labelledby="mw-inside-h">
      <div className="mw-inside-head">
        <h2 id="mw-inside-h">Step inside</h2>
        <p>Choose a window or a door on the front of the house to see the room behind it.</p>
      </div>
      <div className="mw-inside-body">
        <div className="mw-inside-draw">
          <Facade room={room} setRoom={setRoom} />
          <div className="mw-room-chips" role="group" aria-label="Rooms">
            {ROOMS.map((r) => (
              <button key={r.id} type="button" aria-pressed={r.id === room.id} onClick={() => setRoom(r)}>
                {r.name}
              </button>
            ))}
          </div>
        </div>
        <figure className="mw-room" aria-live="polite">
          <div className="mw-room-img">
            <Img key={room.id} src={room.img} alt={room.alt} sizes="(min-width: 900px) 46vw, 100vw" widths={[480, 800, 1200]} className="mw-fade" />
          </div>
          <figcaption>
            <p className="mw-room-floor">{room.floor}</p>
            <h3>{room.name}</h3>
            <p className="mw-room-size">{room.size}</p>
            <p>{room.line}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Plans() {
  const [floor, setFloor] = useState<"ground" | "first">("ground");
  return (
    <section id="plans" className="mw-plans" aria-labelledby="mw-plans-h">
      <div className="mw-plans-head">
        <h2 id="mw-plans-h">Plans</h2>
        <div className="mw-tabs" role="tablist" aria-label="Floor">
          <button type="button" role="tab" aria-selected={floor === "ground"} onClick={() => setFloor("ground")}>
            Ground floor, 642 sq ft
          </button>
          <button type="button" role="tab" aria-selected={floor === "first"} onClick={() => setFloor("first")}>
            First floor, 620 sq ft
          </button>
        </div>
      </div>
      <div className="mw-plan">
        <svg viewBox="0 0 640 360" role="img" aria-label={floor === "ground" ? "Ground floor: drawing room, hall and cloakroom, kitchen, courtyard" : "First floor: principal bedroom, bathroom, study"}>
          {floor === "ground" ? (
            <g>
              <rect x="20" y="20" width="360" height="250" className="mw-p-room" />
              <text x="200" y="140">Drawing room</text>
              <text x="200" y="162" className="mw-p-dim">5.8 × 4.2 m</text>
              <rect x="380" y="20" width="240" height="140" className="mw-p-room" />
              <text x="500" y="88">Kitchen</text>
              <text x="500" y="110" className="mw-p-dim">4.1 × 3.6 m</text>
              <rect x="380" y="160" width="120" height="110" className="mw-p-room" />
              <text x="440" y="212">Hall</text>
              <rect x="500" y="160" width="120" height="110" className="mw-p-room" />
              <text x="560" y="212">Cloaks</text>
              <rect x="380" y="270" width="240" height="70" className="mw-p-room mw-p-out" />
              <text x="500" y="310">Courtyard</text>
              <path d="M20 270h360" className="mw-p-lane" />
              <text x="200" y="300" className="mw-p-dim">The lane, through the carriage doors</text>
            </g>
          ) : (
            <g>
              <rect x="20" y="20" width="300" height="250" className="mw-p-room" />
              <text x="170" y="140">Principal bedroom</text>
              <text x="170" y="162" className="mw-p-dim">4.6 × 4.0 m</text>
              <rect x="320" y="20" width="140" height="160" className="mw-p-room" />
              <text x="390" y="98">Bathroom</text>
              <text x="390" y="120" className="mw-p-dim">3.2 × 2.6 m</text>
              <rect x="460" y="20" width="160" height="250" className="mw-p-room" />
              <text x="540" y="140">Study</text>
              <text x="540" y="162" className="mw-p-dim">3.4 × 2.9 m</text>
              <rect x="320" y="180" width="140" height="90" className="mw-p-room" />
              <text x="390" y="230">Landing</text>
            </g>
          )}
        </svg>
        <p className="mw-small">Plans are not to scale. Measurements are approximate.</p>
      </div>
    </section>
  );
}

function Materials() {
  return (
    <section className="mw-materials" aria-label="Materials">
      <ul>
        {MATERIALS.map((src, i) => (
          <li key={src}>
            <Img src={src} alt={MATERIAL_TEXT[i].t} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
            <h3>{MATERIAL_TEXT[i].t}</h3>
            <p>{MATERIAL_TEXT[i].d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Lane() {
  return (
    <section className="mw-lane" aria-labelledby="mw-lane-h">
      <div className="mw-lane-pano">
        <Img src={IMG.lane} alt="Looking down the cobbled mews: pastel stucco houses, glossy doors, window boxes and wisteria" sizes="100vw" widths={[1200, 1600]} />
      </div>
      <div className="mw-lane-row">
        <Reveal className="mw-lane-copy">
          <h2 id="mw-lane-h">Twenty-two houses and no through traffic</h2>
          <p>The mews runs for a hundred metres between two arches. Neighbours keep the planters, a gardener comes on Thursdays, and in May the whole lane turns lilac.</p>
        </Reveal>
        <div className="mw-lane-walk">
          <Img src={IMG.walk} alt="A resident walking along the wet cobbles past the house in the morning" sizes="(min-width: 900px) 40vw, 100vw" />
        </div>
      </div>
    </section>
  );
}

function Mayfair() {
  return (
    <section id="mayfair" className="mw-mayfair" aria-labelledby="mw-may-h">
      <h2 id="mw-may-h">Mayfair, on foot</h2>
      <ul className="mw-near">
        {NEARBY.map((n) => (
          <li key={n.t}>
            <div className="mw-near-img">
              <Img src={n.img} alt={n.alt} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
            </div>
            <h3>{n.t}</h3>
            <p>{n.d}</p>
          </li>
        ))}
      </ul>
      <dl className="mw-stations">
        {STATIONS.map((s) => (
          <div key={s.t}>
            <dt>{s.t}</dt>
            <dd>{s.m} min walk</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Evening() {
  return (
    <section className="mw-evening" aria-label="A rainy evening">
      <div className="mw-evening-img">
        <Img src={IMG.rain} alt="The house on a rainy evening, its windows lit, the cobbles shining" sizes="(min-width: 900px) 40vw, 100vw" widths={[480, 800, 1200]} />
      </div>
      <Reveal className="mw-evening-copy">
        <p className="mw-quote">On wet evenings the cobbles shine, the lamps come on in every window, and the noise of Park Lane is somewhere far away.</p>
      </Reveal>
    </section>
  );
}

function Costs() {
  const [price, setPrice] = useState(4250000);
  const [additional, setAdditional] = useState(false);
  const [abroad, setAbroad] = useState(false);
  const r = useMemo(() => stampDuty(price, additional, abroad), [price, additional, abroad]);
  return (
    <section id="costs" className="mw-costs" aria-labelledby="mw-costs-h">
      <div className="mw-costs-copy">
        <h2 id="mw-costs-h">Stamp duty</h2>
        <p>What you would pay in Stamp Duty Land Tax on this house, using the rates for England in force since 1 April 2025. Change the price to test an offer.</p>
        <label className="mw-price">
          <span>Price</span>
          <input
            inputMode="numeric"
            value={price.toLocaleString("en-GB")}
            onChange={(e) => {
              const n = Number(e.target.value.replace(/[^0-9]/g, ""));
              setPrice(Math.min(n, 99_000_000));
            }}
          />
        </label>
        <label className="mw-check">
          <input type="checkbox" checked={additional} onChange={(e) => setAdditional(e.target.checked)} />
          <span>I will own another home when I buy this one (5% surcharge)</span>
        </label>
        <label className="mw-check">
          <input type="checkbox" checked={abroad} onChange={(e) => setAbroad(e.target.checked)} />
          <span>I am not resident in the UK (2% surcharge)</span>
        </label>
      </div>
      <div className="mw-costs-result" aria-live="polite">
        <p className="mw-costs-total">{gbp(r.total)}</p>
        <p className="mw-small">An effective rate of {(r.effective * 100).toFixed(2)}%</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Portion of the price</th>
              <th scope="col">Rate</th>
              <th scope="col">Tax</th>
            </tr>
          </thead>
          <tbody>
            {r.rows.map((row) => (
              <tr key={row.from}>
                <td>
                  {gbp(row.from)} to {gbp(row.to)}
                </td>
                <td>{(row.rate * 100).toFixed(0)}%</td>
                <td>{gbp(row.tax)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mw-small">A guide only. Reliefs and your own circumstances can change the figure, so confirm it with your solicitor.</p>
      </div>
    </section>
  );
}

function Particulars() {
  return (
    <section className="mw-parts" aria-labelledby="mw-parts-h">
      <h2 id="mw-parts-h">Particulars</h2>
      <dl>
        {PARTICULARS.map((p) => (
          <div key={p.k}>
            <dt>{p.k}</dt>
            <dd>{p.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "Viewing",
  message: "Anything we should know",
  send: "Request this viewing",
  sending: "Sending…",
  sent: "Thank you. Mews 22 is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

function Viewing() {
  const today = useSyncExternalStore(noSub, () => new Date().toDateString(), () => "");
  const days = useMemo(() => {
    if (!today) return [];
    const base = new Date(today);
    const out: Date[] = [];
    for (let k = 1; out.length < 10; k++) {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + k);
      if (d.getDay() !== 0) out.push(d);
    }
    return out;
  }, [today]);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState("11:00");
  const d = days[day];
  const sat = d?.getDay() === 6;
  const slots = sat ? ["10:00", "11:00", "12:00"] : ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
  const chosen = slots.includes(slot) ? slot : slots[0];
  const label = d ? `${d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} at ${chosen}` : "";
  return (
    <section id="viewing" className="mw-viewing" aria-labelledby="mw-view-h">
      <div className="mw-viewing-pick">
        <h2 id="mw-view-h">Book a viewing</h2>
        <p>Choose a day and a time. Viewings last about forty minutes, and the courtyard is part of them.</p>
        <div className="mw-days" role="group" aria-label="Day">
          {days.map((x, i) => (
            <button key={x.toDateString()} type="button" aria-pressed={i === day} onClick={() => setDay(i)}>
              <span>{x.toLocaleDateString("en-GB", { weekday: "short" })}</span>
              <strong>{x.getDate()}</strong>
              <span>{x.toLocaleDateString("en-GB", { month: "short" })}</span>
            </button>
          ))}
        </div>
        <div className="mw-slots" role="group" aria-label="Time">
          {slots.map((s) => (
            <button key={s} type="button" aria-pressed={s === chosen} onClick={() => setSlot(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="mw-viewing-form">
        <p className="mw-viewing-chosen">{label || " "}</p>
        <EnquiryForm key={label} site="mews-22" lang="en" labels={LABELS} prefix="mw" interestOptions={[label ? `Viewing, ${label}` : "Viewing", "A call first"]} footnote={<span className="mw-small">Sent to Zenith Dubai, who designed this concept.</span>} />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mw-faq" aria-labelledby="mw-faq-h">
      <h2 id="mw-faq-h">Questions</h2>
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

export default function Mews22Home() {
  return (
    <div className="mw">
      <a href="#inside" className="mw-skip">
        Skip to the rooms
      </a>
      <Bar />
      <a className="mw-concept" href="#faq">
        Concept website. Mews 22 is fictional.
      </a>
      <main>
        <Hero />
        <Facts />
        <Inside />
        <Plans />
        <Materials />
        <Lane />
        <Mayfair />
        <Evening />
        <Costs />
        <Particulars />
        <Viewing />
        <Faq />
      </main>
      <footer className="mw-footer">
        <span className="mw-logo">
          <Mark />
          <span>Mews 22</span>
        </span>
        <p className="mw-small">Mews 22 is a fictional house. The rooms, price, particulars and photographs are illustrative and AI-generated for this concept. Stamp duty rates are those published for England.</p>
        <p className="mw-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </footer>
    </div>
  );
}
