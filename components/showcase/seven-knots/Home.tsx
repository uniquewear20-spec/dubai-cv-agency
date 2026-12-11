"use client";

// SEVEN KNOTS, a fictional yacht charter in the islands off Abu Dhabi. Navy, white, teak and turquoise;
// Alexandria for display, Newsreader for text. Its working part is the day planner: tap stops on a
// chart drawn for the page, and it works out the distance, the time at seven knots, whether the day
// fits the charter, and the quote with fuel, extras and VAT. A Zenith Dubai concept.

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { sized } from "@/lib/showcase/media";
import { BERTH, DETAILS, DOING, EXTRAS, FAQ, FREE_NM, IMG, KNOTS, NM_PER_UNIT, PACKAGES, STOPS, VAT, YACHTS, aed, type PackageId, type YachtId } from "@/lib/showcase/seven-knots";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`sk-rv ${className}`}>
      {children}
    </div>
  );
}

function Logo() {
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

const hm = (h: number) => {
  const m = Math.round(h * 60);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;
};

function Chart({ route, toggle }: { route: string[]; toggle: (id: string) => void }) {
  const pts = [BERTH, ...route.map((id) => STOPS.find((s) => s.id === id)!), BERTH];
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("");
  return (
    <svg viewBox="0 0 1000 600" className="sk-chart" role="group" aria-label="Chart of the islands: choose stops">
      <defs>
        <linearGradient id="sk-sea" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#9fe3dc" />
          <stop offset=".45" stopColor="#4cc0c0" />
          <stop offset="1" stopColor="#1f6f93" />
        </linearGradient>
        <pattern id="sk-grass" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M2 9c1-3 1-5 0-8M7 9c-1-3 0-5 1-8" stroke="#2f7d5b" strokeWidth="1.2" fill="none" />
        </pattern>
      </defs>
      <rect width="1000" height="600" fill="url(#sk-sea)" />
      <g className="sk-contours">
        <path d="M0 400C160 360 260 390 420 360S700 380 1000 350" />
        <path d="M0 300C200 250 320 300 480 260S760 260 1000 240" />
        <path d="M0 190C220 140 380 170 560 120S820 130 1000 110" />
        <path d="M0 90C240 50 420 80 620 40S860 40 1000 30" />
      </g>
      <path d="M0 470C120 455 200 482 300 466S470 442 560 455S760 482 860 462S960 452 1000 456V600H0Z" className="sk-land" />
      <text x="70" y="560" className="sk-land-label">Abu Dhabi</text>
      <g className="sk-mangrove">
        <ellipse cx="150" cy="420" rx="46" ry="16" />
        <ellipse cx="196" cy="412" rx="30" ry="12" />
      </g>
      <ellipse cx="330" cy="236" rx="70" ry="34" fill="url(#sk-grass)" className="sk-grass" />
      <ellipse cx="540" cy="172" rx="44" ry="12" className="sk-sand" />
      <ellipse cx="652" cy="330" rx="56" ry="26" className="sk-reef" />
      <path d="M770 228c30-26 86-22 100 8 12 26-10 56-44 58-12 1-18-12-30-12-20 0-46-6-46-26 0-10 10-18 20-28z" className="sk-island" />
      <g className="sk-rose" transform="translate(905 92)">
        <circle r="40" />
        <path d="M0-48L8 0 0 48-8 0Z" />
        <text y="-54" textAnchor="middle">N</text>
      </g>
      <g className="sk-scale" transform="translate(40 40)">
        <path d="M0 0h40M0-5v10M40-5v10" />
        <text x="50" y="5">1 nautical mile</text>
      </g>
      {route.length > 0 && <path key={d} d={d} className="sk-route" />}
      <g className="sk-berth" transform={`translate(${BERTH.x} ${BERTH.y})`}>
        <rect x="-10" y="-10" width="20" height="20" rx="3" />
        <text y="-18" textAnchor="middle">
          {BERTH.name}
        </text>
      </g>
      {STOPS.map((s) => {
        const n = route.indexOf(s.id);
        return (
          <g key={s.id} className={`sk-stop${n >= 0 ? " is-on" : ""}`} transform={`translate(${s.x} ${s.y})`}>
            <circle r="17" role="button" tabIndex={0} aria-pressed={n >= 0} aria-label={`${s.name}${n >= 0 ? `, stop ${n + 1}` : ""}`} onClick={() => toggle(s.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle(s.id))} />
            <text y="5" textAnchor="middle" className="sk-stop-n">
              {n >= 0 ? n + 1 : "+"}
            </text>
            <text y="38" textAnchor="middle" className="sk-stop-name">
              {s.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Planner() {
  const [yacht, setYacht] = useState<YachtId>("lulu");
  const [pkg, setPkg] = useState<PackageId>("day");
  const [route, setRoute] = useState<string[]>(["sandbank", "reef"]);
  const [guests, setGuests] = useState(8);
  const [lunch, setLunch] = useState(true);
  const [jet, setJet] = useState(0);
  const [photo, setPhoto] = useState(false);
  const y = YACHTS.find((x) => x.id === yacht)!;
  const p = PACKAGES.find((x) => x.id === pkg)!;
  const max = pkg === "night" ? y.night : y.day;
  const g = Math.min(guests, max);
  const pts = [BERTH, ...route.map((id) => STOPS.find((s) => s.id === id)!), BERTH];
  const nm = pts.slice(1).reduce((a, q, i) => a + Math.hypot(q.x - pts[i].x, q.y - pts[i].y) * NM_PER_UNIT, 0);
  const cruise = nm / KNOTS;
  const stay = route.reduce((a, id) => a + STOPS.find((s) => s.id === id)!.stay / 60, 0);
  const used = cruise + stay;
  const fits = used <= p.hours;
  const charter = pkg === "night" ? y.overnight : y.hour * p.hours;
  const fuel = Math.max(0, nm - FREE_NM) * y.fuel;
  const extras = (lunch ? EXTRAS[0].aed * g : 0) + jet * EXTRAS[1].aed + (photo ? EXTRAS[2].aed : 0);
  const sub = charter + fuel + extras;
  const vat = sub * VAT;
  const toggle = (id: string) => setRoute((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));
  const summary = `${p.name} on ${y.name} for ${g} guests: ${route.length ? route.map((id) => STOPS.find((s) => s.id === id)!.name).join(", ") : "no stops"}, about ${aed(sub + vat)}`;
  return (
    <section id="plan" className="sk-plan" aria-labelledby="sk-p-h">
      <div className="sk-plan-head">
        <h2 id="sk-p-h">Plan your day</h2>
        <p className="sk-lede">Tap the stops in the order you would like them. We work out the distance, the time at seven knots and whether it all fits, then the price.</p>
      </div>
      <div className="sk-plan-grid">
        <div className="sk-chart-wrap">
          <Chart route={route} toggle={toggle} />
          <div className="sk-legs" aria-live="polite">
            {route.length === 0 ? (
              <p>No stops yet: a cruise along the coast and back. Tap a stop on the chart to add it.</p>
            ) : (
              <ol>
                {route.map((id) => {
                  const s = STOPS.find((x) => x.id === id)!;
                  return (
                    <li key={id}>
                      <strong>{s.name}</strong>
                      <span>
                        {s.what} About {hm(s.stay / 60)} there.
                      </span>
                      <button type="button" className="sk-text-btn" onClick={() => toggle(id)}>
                        Remove
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
        <div className="sk-plan-panel">
          <fieldset>
            <legend>Yacht</legend>
            <div className="sk-seg">
              {YACHTS.map((x) => (
                <button key={x.id} type="button" aria-pressed={yacht === x.id} onClick={() => setYacht(x.id)}>
                  <strong>{x.name}</strong>
                  <span>
                    {x.m} m, up to {x.day} guests
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Charter</legend>
            <div className="sk-seg sk-seg-4">
              {PACKAGES.map((x) => (
                <button key={x.id} type="button" aria-pressed={pkg === x.id} onClick={() => setPkg(x.id)}>
                  <strong>{x.name}</strong>
                  <span>{x.hours} hours</span>
                </button>
              ))}
            </div>
            <p className="sk-small">{p.when}</p>
          </fieldset>
          <div className="sk-time" aria-live="polite">
            <div className="sk-time-bar" aria-hidden>
              <span className="sk-time-cruise" style={{ width: `${Math.min(100, (cruise / p.hours) * 100)}%` }} />
              <span className="sk-time-stay" style={{ width: `${Math.max(0, Math.min(100 - (cruise / p.hours) * 100, (stay / p.hours) * 100))}%` }} />
            </div>
            <p>
              {nm.toFixed(1)} nautical miles, {hm(cruise)} under way and {hm(stay)} at the stops: {hm(used)} of {p.hours} hours.
            </p>
            {!fits && <p className="sk-warn">That is more than a {p.name.toLowerCase()} allows. Remove a stop or choose a longer charter.</p>}
          </div>
          <div className="sk-row">
            <label>
              <span>Guests</span>
              <span className="sk-step">
                <button type="button" aria-label="One guest fewer" onClick={() => setGuests(Math.max(1, g - 1))}>
                  −
                </button>
                <output>{g}</output>
                <button type="button" aria-label="One guest more" onClick={() => setGuests(Math.min(max, g + 1))}>
                  +
                </button>
              </span>
            </label>
            <label>
              <span>Jet ski</span>
              <select value={jet} onChange={(e) => setJet(Number(e.target.value))}>
                {[0, 1, 2, 3].map((h) => (
                  <option key={h} value={h}>
                    {h ? `${h} hour${h > 1 ? "s" : ""}, ${aed(h * EXTRAS[1].aed)}` : "None"}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="sk-check">
            <input type="checkbox" checked={lunch} onChange={(e) => setLunch(e.target.checked)} />
            <span>
              Seafood lunch, {aed(EXTRAS[0].aed)} a guest
            </span>
          </label>
          <label className="sk-check">
            <input type="checkbox" checked={photo} onChange={(e) => setPhoto(e.target.checked)} />
            <span>
              A photographer for two hours, {aed(EXTRAS[2].aed)}
            </span>
          </label>
          <dl className="sk-quote">
            <div>
              <dt>{pkg === "night" ? `${y.name}, overnight` : `${y.name}, ${p.hours} hours at ${aed(y.hour)}`}</dt>
              <dd>{aed(charter)}</dd>
            </div>
            <div>
              <dt>{fuel > 0 ? `Fuel beyond ${FREE_NM} nautical miles` : `Fuel, first ${FREE_NM} nautical miles`}</dt>
              <dd>{fuel > 0 ? aed(fuel) : "Included"}</dd>
            </div>
            {extras > 0 && (
              <div>
                <dt>Extras</dt>
                <dd>{aed(extras)}</dd>
              </div>
            )}
            <div>
              <dt>VAT at 5%</dt>
              <dd>{aed(vat)}</dd>
            </div>
            <div className="sk-quote-total">
              <dt>Your charter</dt>
              <dd>{aed(sub + vat)}</dd>
            </div>
          </dl>
          <EnquiryForm key={summary} site="seven-knots" lang="en" labels={LABELS} prefix="sk" interestOptions={[summary, "Other dates or a longer trip"]} footnote={<span className="sk-small">A concept: this request goes to Zenith Dubai, who designed the site. Nothing is booked.</span>} />
        </div>
      </div>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "Your day",
  message: "The date you have in mind",
  send: "Ask for this charter",
  sending: "Sending…",
  sent: "Thank you. SEVEN KNOTS is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

const DO = ["Straight off the swim platform", "Lunch at anchor", "The jet ski", "Sunset from the flybridge"];
const DETAIL = ["Rope coiled on teak", "The helm", "Fresh juice at ten", "Towels with your initials"];

export default function SevenKnotsHome() {
  return (
    <div className="sk">
      <a href="#plan" className="sk-skip">
        Skip to the day planner
      </a>
      <header className="sk-bar">
        <a href="#top" aria-label="SEVEN KNOTS, back to the top">
          <Logo />
        </a>
        <nav aria-label="Charter">
          <a href="#fleet">The yachts</a>
          <a href="#plan">Plan your day</a>
          <a href="#aboard">On board</a>
          <a href="#night">Overnight</a>
        </nav>
        <a href="#plan" className="sk-btn sk-btn-small">
          Get a quote
        </a>
      </header>
      <a className="sk-concept" href="#faq">
        Concept website. SEVEN KNOTS is fictional.
      </a>
      <main>
        <section id="top" className="sk-hero" aria-labelledby="sk-h1">
          <picture>
            <source media="(max-width: 700px)" srcSet={[480, 800, 1200].map((w) => `${sized(IMG.heroTall, w)} ${w}w`).join(", ")} sizes="100vw" />
            <Img src={IMG.hero} alt="A navy-hulled motor yacht crossing turquoise water between low sandy islands in golden light" eager sizes="100vw" widths={[800, 1200, 1600, 2000]} />
          </picture>
          <div className="sk-hero-copy">
            <h1 id="sk-h1">The islands, at seven knots</h1>
            <p>Day and overnight charters from Abu Dhabi, on two yachts with their own crews.</p>
            <a href="#plan" className="sk-btn">
              Plan your day
            </a>
          </div>
        </section>
        <section id="fleet" className="sk-fleet" aria-labelledby="sk-f-h">
          <h2 id="sk-f-h">Two yachts</h2>
          <div className="sk-fleet-grid">
            {YACHTS.map((y) => (
              <article key={y.id} className="sk-yacht">
                <div className="sk-yacht-img">
                  <Img src={y.img} alt={y.alt} sizes="(min-width: 900px) 46vw, 100vw" widths={[800, 1200]} />
                </div>
                <h3>
                  {y.name} <span>means {y.meaning}</span>
                </h3>
                <p>{y.line}</p>
                <dl>
                  <div>
                    <dt>Length</dt>
                    <dd>{y.m} m</dd>
                  </div>
                  <div>
                    <dt>Guests</dt>
                    <dd>
                      {y.day} by day, {y.night} overnight
                    </dd>
                  </div>
                  <div>
                    <dt>Cabins</dt>
                    <dd>{y.cabins}</dd>
                  </div>
                  <div>
                    <dt>Crew</dt>
                    <dd>{y.crew}</dd>
                  </div>
                  <div>
                    <dt>From</dt>
                    <dd>{aed(y.hour)} an hour</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>
        <Planner />
        <section id="aboard" className="sk-aboard" aria-labelledby="sk-a-h">
          <div className="sk-aboard-img">
            <Img src={IMG.salon} alt="Lulu's main salon: white leather sofas, a teak table and panoramic windows onto the sea" sizes="(min-width: 900px) 55vw, 100vw" widths={[800, 1200]} />
          </div>
          <Reveal className="sk-aboard-copy">
            <h2 id="sk-a-h">On board</h2>
            <p>White leather, teak and glass on three sides, so the sea is in every room. The air conditioning runs all day; the windows open when you would rather feel the wind.</p>
            <ul className="sk-details">
              {DETAILS.map((d, i) => (
                <li key={d}>
                  <span className="sk-detail-img">
                    <Img src={d} alt={DETAIL[i]} sizes="160px" widths={[480]} />
                  </span>
                  <span>{DETAIL[i]}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <section className="sk-doing" aria-labelledby="sk-d-h">
          <h2 id="sk-d-h">What the day holds</h2>
          <ul>
            {DOING.map((d, i) => (
              <li key={d}>
                <span className="sk-doing-img">
                  <Img src={d} alt={DO[i]} sizes="(min-width: 900px) 50vw, 100vw" widths={[480, 800, 1200]} />
                </span>
                <span>{DO[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="sk-places" aria-labelledby="sk-pl-h">
          <Img src={IMG.sandbank} alt="A small island of white sand and scrub from above, ringed by turquoise shallows" sizes="100vw" widths={[800, 1200, 1600]} />
          <div className="sk-places-copy">
            <h2 id="sk-pl-h">Where we anchor</h2>
            <ul>
              {STOPS.map((s) => (
                <li key={s.id}>
                  <strong>{s.name}</strong>
                  <span>{s.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="sk-crew" aria-labelledby="sk-c-h">
          <h2 id="sk-c-h">The crew and the rules of the sea</h2>
          <div className="sk-crew-cols">
            <p>Each yacht sails with a licensed captain, a deckhand who doubles as your snorkel guide, and a steward who has lunch ready when you climb back aboard. On Lulu there is a chef too.</p>
            <ul>
              <li>A safety briefing before we leave the berth</li>
              <li>Life jackets for every guest, in children&apos;s sizes as well</li>
              <li>Swimming only with the engines off and a crew member watching</li>
              <li>The captain has the last word on the weather</li>
            </ul>
          </div>
        </section>
        <section id="night" className="sk-night" aria-labelledby="sk-n-h">
          <Img src={IMG.night} alt="The yacht lit at anchor under a full moon, its lights reflected on calm water" sizes="100vw" widths={[800, 1200, 1600, 2000]} />
          <div className="sk-night-copy">
            <h2 id="sk-n-h">Stay the night</h2>
            <p>Anchor off the islands at dusk, dinner on the aft deck, the generator off by midnight. Breakfast, a last swim, and back at the berth by two.</p>
          </div>
        </section>
        <section id="faq" className="sk-faq" aria-labelledby="sk-q-h">
          <h2 id="sk-q-h">Questions</h2>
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
      <footer className="sk-footer">
        <Logo />
        <p className="sk-small">SEVEN KNOTS is a fictional charter company. The yachts, rates and chart are illustrative, and the photographs are AI-generated for this concept. The chart is not for navigation.</p>
        <p className="sk-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </footer>
    </div>
  );
}
