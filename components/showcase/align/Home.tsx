"use client";

// ALIGN, a fictional physiotherapy and sports rehab clinic in Al Quoz. White, cobalt, warm wood and
// black from its photographs; Archivo, wide and athletic, for display and Hanken Grotesk for text. Its
// working part is the pain finder: tap where it hurts, answer two questions, and it suggests the first
// appointment and the physio, lists the signs that mean a doctor first, and shows free times to book.
// It never diagnoses. A Zenith Dubai concept.

import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { sized } from "@/lib/showcase/media";
import { AREAS, CARE, CAUSE, FAQ, FIRST, HOW_LONG, IMG, PHYSIOS, PRICES, RED_FLAGS, SPACES, TOOLS, TREATMENTS, VISITS, aed, type AreaId, type PhysioId } from "@/lib/showcase/align";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`al-rv ${className}`}>
      {children}
    </div>
  );
}

function Logo() {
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

const noSub = () => () => {};
const dubaiDay = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** Free starts for a physio on a day: 08:00 to 20:00, with taken slots drawn from a seed. */
function free(who: PhysioId, day: string, wd: number, mins: number) {
  if (!(PHYSIOS[who].days as readonly number[]).includes(wd)) return [];
  const h = hash(`${who}|${day}`);
  const out: number[] = [];
  for (let t = 8 * 60; t + mins <= 20 * 60; t += 30) {
    const slot = (t - 480) / 30;
    if ((h >> slot % 24) & 1 && slot % 3 !== 0) continue;
    out.push(t);
  }
  return out;
}

function Body({ area, pick }: { area: AreaId | null; pick: (a: AreaId) => void }) {
  return (
    <svg viewBox="0 0 200 360" className="al-body" role="group" aria-label="Body map, seen from behind: choose where it hurts">
      <g className="al-body-shape">
        <circle cx="100" cy="28" r="18" />
        <rect x="92" y="44" width="16" height="14" rx="4" />
        <path d="M68 60Q100 52 132 60L140 70Q144 122 128 182H72Q56 122 60 70Z" />
        {[1, -1].map((s) => (
          <g key={s} transform={s === -1 ? "translate(200 0) scale(-1 1)" : undefined}>
            <path d="M61 66Q49 70 47 100L39 190Q39 198 45 198L51 196L59 112Q61 98 66 92Z" />
            <path d="M74 178H99L97 332Q97 344 88 344H79Q73 341 76 330L72 250Z" />
          </g>
        ))}
      </g>
      {AREAS.map((a) =>
        a.spots.map(([x, y], i) => (
          <circle key={`${a.id}${i}`} cx={x} cy={y} r={a.id === "lower" || a.id === "upper" ? 15 : 11} className={`al-spot${area === a.id ? " is-on" : ""}`} role="button" tabIndex={i === 0 ? 0 : -1} aria-pressed={area === a.id} aria-label={a.name} onClick={() => pick(a.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pick(a.id))} />
        )),
      )}
    </svg>
  );
}

function Finder() {
  const today = useSyncExternalStore(noSub, dubaiDay, () => "");
  const [area, setArea] = useState<AreaId | null>(null);
  const [long, setLong] = useState<string | null>(null);
  const [cause, setCause] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const a = AREAS.find((x) => x.id === area) ?? null;
  const ready = a && long && cause;
  const visit = ready && (cause === "sport" || long === "long") ? VISITS.sports : VISITS.assess;
  const who = (a?.who ?? "maya") as PhysioId;
  const days = today
    ? Array.from({ length: 7 }, (_, i) => {
        const [y, m, d] = today.split("-").map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d + 1 + i));
        return { key: dt.toISOString().slice(0, 10), wd: dt.getUTCDay(), label: `${WD[dt.getUTCDay()]} ${dt.getUTCDate()}`, long: `${WD[dt.getUTCDay()]} ${dt.getUTCDate()} ${MON[dt.getUTCMonth()]}` };
      })
    : [];
  const d = days.find((x) => x.key === day);
  const times = ready && d ? free(who, d.key, d.wd, visit.mins) : [];
  const summary = ready && d && time !== null ? `${visit.name} for the ${a.name.toLowerCase()} with ${PHYSIOS[who].name}, ${d.long} at ${hhmm(time)}` : "";
  const reset = () => {
    setDay(null);
    setTime(null);
  };
  return (
    <section id="finder" className="al-finder" aria-labelledby="al-f-h">
      <div className="al-finder-head">
        <h2 id="al-f-h">Where does it hurt?</h2>
        <p className="al-lede">Tap the area, then tell us a little more. We will suggest the right first appointment. This is not a diagnosis; that is what the first visit is for.</p>
      </div>
      <div className="al-finder-grid">
        <div className="al-body-wrap">
          <Body
            area={area}
            pick={(x) => {
              setArea(x);
              reset();
            }}
          />
          <div className="al-areas" role="group" aria-label="Or choose from the list">
            {AREAS.map((x) => (
              <button key={x.id} type="button" aria-pressed={area === x.id} onClick={() => { setArea(x.id); reset(); }}>
                {x.name}
              </button>
            ))}
          </div>
        </div>
        <div className="al-finder-panel" aria-live="polite">
          {!a ? (
            <p className="al-empty">Choose an area on the body to begin.</p>
          ) : (
            <>
              <h3>{a.name}</h3>
              <p className="al-often">
                <strong>What often brings people in:</strong> {a.often}
              </p>
              <fieldset>
                <legend>How long has it hurt?</legend>
                <div className="al-chips">
                  {HOW_LONG.map((x) => (
                    <button key={x.id} type="button" aria-pressed={long === x.id} onClick={() => { setLong(x.id); reset(); }}>
                      {x.name}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>What started it?</legend>
                <div className="al-chips">
                  {CAUSE.map((x) => (
                    <button key={x.id} type="button" aria-pressed={cause === x.id} onClick={() => { setCause(x.id); reset(); }}>
                      {x.name}
                    </button>
                  ))}
                </div>
              </fieldset>
              {ready && (
                <div className="al-suggest">
                  {cause === "fall" && <p className="al-warn">If it followed a serious fall or a car accident, please see a doctor or go to an emergency department first. Otherwise, start here:</p>}
                  <p className="al-suggest-kicker">We suggest</p>
                  <p className="al-suggest-visit">
                    {visit.name}, {visit.mins} minutes, {aed(visit.aed)}
                  </p>
                  <p>
                    {visit.line} With {PHYSIOS[who].name}, {PHYSIOS[who].role.toLowerCase()}.
                  </p>
                  <div className="al-days">
                    {days.map((x) => (
                      <button key={x.key} type="button" aria-pressed={day === x.key} onClick={() => { setDay(x.key); setTime(null); }}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                  {d && (
                    <div className="al-times">
                      {times.length ? (
                        times.map((t) => (
                          <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)}>
                            {hhmm(t)}
                          </button>
                        ))
                      ) : (
                        <p className="al-small">{PHYSIOS[who].name} is not in on {d.long}. Try another day.</p>
                      )}
                    </div>
                  )}
                  {summary && <EnquiryForm key={summary} site="align" lang="en" labels={LABELS} prefix="al" interestOptions={[summary, "A call back first"]} footnote={<span className="al-small">A concept: this request goes to Zenith Dubai, who designed the site. Nothing is booked.</span>} />}
                </div>
              )}
            </>
          )}
          <details className="al-flags">
            <summary>When to see a doctor first</summary>
            <ul>
              {RED_FLAGS.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p>In an emergency in the UAE, call 998 for an ambulance.</p>
          </details>
        </div>
      </div>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "Appointment",
  message: "Anything else we should know",
  send: "Request the appointment",
  sending: "Sending…",
  sent: "Thank you. ALIGN is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

const SPACE = ["The gym floor", "The hydrotherapy pool", "Treatment rooms", "Reception"];
const TOOL = ["Taping", "Rollers and bands", "The model we explain with", "Ice, and when to use it"];
const CAREN = ["Mobilising a stiff joint", "Balance work", "Stretching with a strap", "Compression after a hard session"];

export default function AlignHome() {
  return (
    <div className="al">
      <a href="#finder" className="al-skip">
        Skip to the pain finder
      </a>
      <header className="al-bar">
        <a href="#top" aria-label="ALIGN, back to the top">
          <Logo />
        </a>
        <nav aria-label="Clinic">
          <a href="#finder">Where it hurts</a>
          <a href="#treatments">Treatments</a>
          <a href="#first">Your first visit</a>
          <a href="#visit">Visit</a>
        </nav>
        <a href="#finder" className="al-btn al-btn-small">
          Book
        </a>
      </header>
      <a className="al-concept" href="#faq">
        Concept website. ALIGN is fictional.
      </a>
      <main>
        <section id="top" className="al-hero" aria-labelledby="al-h1">
          <div className="al-hero-copy">
            <h1 id="al-h1">Back to what you do</h1>
            <p>Physiotherapy and sports rehab in a converted warehouse in Al Quoz. Same-week appointments, sixty-minute first visits, and a plan you understand.</p>
            <div className="al-cta">
              <a href="#finder" className="al-btn">
                Find the right appointment
              </a>
              <a href="#treatments" className="al-link">
                See the treatments
              </a>
            </div>
          </div>
          <div className="al-hero-img">
            <picture>
              <source media="(max-width: 700px)" srcSet={[480, 800, 1200].map((w) => `${sized(IMG.heroTall, w)} ${w}w`).join(", ")} sizes="100vw" />
              <Img src={IMG.hero} alt="A bright physiotherapy studio: treatment tables, wall rigs and a cobalt running strip under tall windows" eager sizes="(min-width: 900px) 58vw, 100vw" widths={[800, 1200, 1600]} />
            </picture>
          </div>
        </section>
        <Finder />
        <section id="treatments" className="al-treat" aria-labelledby="al-t-h">
          <div className="al-treat-img">
            <Img src={IMG.calf} alt="A physiotherapist working on the calf of a client lying face down on a treatment table" sizes="(min-width: 900px) 45vw, 100vw" widths={[800, 1200]} />
          </div>
          <div>
            <h2 id="al-t-h">Treatments</h2>
            <ul className="al-treat-list">
              {TREATMENTS.map((t) => (
                <li key={t.name}>
                  <strong>{t.name}</strong>
                  <span>{t.line}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="al-tools" aria-label="Tools of the trade">
          <ul>
            {TOOLS.map((t, i) => (
              <li key={t}>
                <span className="al-tool-img">
                  <Img src={t} alt={TOOL[i]} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <span>{TOOL[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section id="first" className="al-first" aria-labelledby="al-fv-h">
          <Reveal className="al-first-copy">
            <h2 id="al-fv-h">Your first visit</h2>
            <ol>
              {FIRST.map((f) => (
                <li key={f.t}>
                  <strong>{f.t}</strong>
                  <span>{f.d}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="al-first-img">
            <Img src={IMG.explain} alt="A physiotherapist explaining a model of the spine to a client in workout clothes" sizes="(min-width: 900px) 45vw, 100vw" widths={[800, 1200]} />
          </div>
        </section>
        <section className="al-care" aria-labelledby="al-c-h">
          <h2 id="al-c-h">Between visits</h2>
          <p className="al-lede">Most of the work happens at home. You leave every session with your exercises on video, and we check in by message after three days.</p>
          <ul>
            {CARE.map((c, i) => (
              <li key={c}>
                <span className="al-care-img">
                  <Img src={c} alt={CAREN[i]} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <span>{CAREN[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="al-clinic" aria-labelledby="al-cl-h">
          <h2 id="al-cl-h">The clinic</h2>
          <ul>
            {SPACES.map((s, i) => (
              <li key={s}>
                <span className="al-space-img">
                  <Img src={s} alt={SPACE[i]} sizes="(min-width: 900px) 50vw, 100vw" widths={[480, 800, 1200]} />
                </span>
                <span>{SPACE[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="al-calm" aria-label="A quiet treatment room">
          <Img src={IMG.calm} alt="An empty treatment room in morning light: a timber table, towels and a window onto trees" sizes="100vw" widths={[800, 1200, 1600, 2000]} />
          <p>An hour, not a slot. Every first visit is a full sixty minutes.</p>
        </section>
        <section className="al-team" aria-labelledby="al-tm-h">
          <h2 id="al-tm-h">The physios</h2>
          <ul>
            {(Object.keys(PHYSIOS) as PhysioId[]).map((k) => (
              <li key={k}>
                <span className="al-mono" aria-hidden>
                  {PHYSIOS[k].name[0]}
                </span>
                <strong>{PHYSIOS[k].name}</strong>
                <span>{PHYSIOS[k].role}</span>
                <span className="al-small">In {PHYSIOS[k].days.map((d) => WD[d]).join(", ")}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="al-prices" aria-labelledby="al-pr-h">
          <div>
            <h2 id="al-pr-h">Prices</h2>
            <p className="al-lede">We send your invoice in a form your insurer accepts. Many policies cover physiotherapy; some need a doctor&apos;s referral first, so check yours.</p>
          </div>
          <dl>
            {PRICES.map((p) => (
              <div key={p.name}>
                <dt>{p.name}</dt>
                <dd>{aed(p.aed)}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="visit" className="al-visit" aria-labelledby="al-v-h">
          <div className="al-visit-img">
            <Img src={IMG.building} alt="The clinic inside a converted warehouse with tall windows and cobalt doors" sizes="(min-width: 900px) 40vw, 100vw" widths={[800, 1200]} />
          </div>
          <div>
            <h2 id="al-v-h">Visit</h2>
            <dl>
              <div>
                <dt>Where</dt>
                <dd>Warehouse 7, Street 19, Al Quoz Industrial 1, Dubai</dd>
              </div>
              <div>
                <dt>Open</dt>
                <dd>Monday to Saturday 7:00 to 21:00, Sunday 8:00 to 14:00</dd>
              </div>
              <div>
                <dt>Parking</dt>
                <dd>Free, in front of the building, with a ramp to the door</dd>
              </div>
            </dl>
          </div>
        </section>
        <section id="faq" className="al-faq" aria-labelledby="al-q-h">
          <h2 id="al-q-h">Questions</h2>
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
      <footer className="al-footer">
        <Logo />
        <p className="al-small">ALIGN is a fictional clinic. Its physiotherapists, prices and photographs are illustrative and AI-generated for this concept. Nothing on this page is medical advice.</p>
        <p className="al-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </footer>
    </div>
  );
}
