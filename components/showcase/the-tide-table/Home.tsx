"use client";

// THE TIDE TABLE, a fictional seafood restaurant at the end of a pier in Umm Suqeim fishing harbour.
// The page runs from noon light to sunset. Its working parts: a catch board where you reserve a whole
// fish by weight and choose how it is cooked, a menu where each dish shows its photograph, and a
// booking that knows the real sunset time in Dubai for any date and marks the tables before it.
// Requests stop at a concept notice. Built by Zenith Dubai as a concept website.

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useDialog, useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { AREAS, CATCH, COOK, DETAILS, FAQ, IMG, MENU, NAV, aed, hhmm, serves, slots, sunsetDubai, type AreaId } from "@/lib/showcase/the-tide-table";

type Fish = { id: (typeof CATCH)[number]["id"]; kg: number; cook: (typeof COOK)[number]["id"] };

const noSub = () => () => {};
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const useToday = () => useSyncExternalStore(noSub, () => dayKey(new Date()), () => "");
const fromKey = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};

function Mark({ size = 30 }: { size?: number }) {
  // A pier running out into three lines of water.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="tt-mark">
      <path d="M6 4v15M12 4v15M6 9h6M6 14h6" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M2 22c3-2 5-2 8 0s5 2 8 0 5-2 8 0 3 2 4 1M2 27c3-2 5-2 8 0s5 2 8 0 5-2 8 0 3 2 4 1" stroke="currentColor" strokeWidth="1.8" fill="none" className="tt-mark-sea" />
    </svg>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`tt-rv ${className}`}>
      {children}
    </div>
  );
}

/** The bar carries a line of water that fills from left to right as you read down the page. */
function Bar({ onMenu, sunset }: { onMenu: () => void; sunset: string }) {
  const line = useRef<SVGPathElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const p = max > 0 ? scrollY / max : 0;
        line.current?.style.setProperty("stroke-dashoffset", String(1 - p));
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
    };
  }, []);
  return (
    <header className="tt-bar">
      <a href="#top" className="tt-logo" aria-label="The Tide Table, back to the top">
        <Mark />
        <span>The Tide Table</span>
      </a>
      <nav className="tt-nav" aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`}>
            {n.label}
          </a>
        ))}
      </nav>
      <a href="#book" className="tt-sun-pill">
        <span>Sunset today</span>
        <strong>{sunset || "…"}</strong>
      </a>
      <button type="button" className="tt-menu-btn" onClick={onMenu}>
        Menu
      </button>
      <svg className="tt-tide" viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden>
        <path d="M0 6 Q 25 0 50 6 T 100 6 T 150 6 T 200 6 T 250 6 T 300 6 T 350 6 T 400 6 T 450 6 T 500 6 T 550 6 T 600 6 T 650 6 T 700 6 T 750 6 T 800 6 T 850 6 T 900 6 T 950 6 T 1000 6" className="tt-tide-bg" pathLength={1} />
        <path ref={line} d="M0 6 Q 25 0 50 6 T 100 6 T 150 6 T 200 6 T 250 6 T 300 6 T 350 6 T 400 6 T 450 6 T 500 6 T 550 6 T 600 6 T 650 6 T 700 6 T 750 6 T 800 6 T 850 6 T 900 6 T 950 6 T 1000 6" className="tt-tide-fg" pathLength={1} />
      </svg>
    </header>
  );
}

function Sheet({ open, close }: { open: boolean; close: () => void }) {
  const box = useDialog(open, close);
  if (!open) return null;
  return (
    <div className="tt-sheet" role="dialog" aria-modal="true" aria-label="Menu" ref={box}>
      <div className="tt-sheet-top">
        <span className="tt-logo">
          <Mark />
          <span>The Tide Table</span>
        </span>
        <button type="button" className="tt-menu-btn" onClick={close} data-autofocus>
          Close
        </button>
      </div>
      <nav className="tt-sheet-nav">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={close}>
            {n.label}
          </a>
        ))}
      </nav>
      <a href="/showcase/" className="tt-sheet-foot">
        All concept websites
      </a>
    </div>
  );
}

function Notice({ text, close }: { text: string | null; close: () => void }) {
  const box = useDialog(text !== null, close);
  if (text === null) return null;
  return (
    <div className="tt-modal" role="dialog" aria-modal="true" aria-labelledby="tt-notice-h">
      <button type="button" className="tt-scrim" aria-label="Close" tabIndex={-1} onClick={close} />
      <div className="tt-modal-box" ref={box}>
        <Mark size={40} />
        <h2 id="tt-notice-h">Your table would be on the pier</h2>
        {text && <p className="tt-modal-sum">{text}</p>}
        <p>The Tide Table is a concept website by Zenith Dubai. The restaurant is invented, so no table was booked and no fish was set aside. The sunset time was real.</p>
        <div className="tt-modal-actions">
          <button type="button" className="tt-btn" onClick={close} data-autofocus>
            Back to the pier
          </button>
          <Link href="/" className="tt-btn tt-btn-line">
            Want a website like this?
          </Link>
        </div>
      </div>
    </div>
  );
}

function Hero({ sunset }: { sunset: number | null }) {
  return (
    <section className="tt-hero" aria-label="The Tide Table">
      <div className="tt-hero-img">
        <Img src={IMG.hero} alt="White-clothed tables along a wooden pier over clear blue water in a fishing harbour" eager sizes="100vw" widths={[800, 1200, 1600]} />
      </div>
      <div className="tt-hero-copy">
        <p className="tt-hero-kicker">Umm Suqeim fishing harbour, Dubai</p>
        <h1>Dinner at the end of the pier</h1>
        <p className="tt-hero-sub">Fish off the boats that morning, cooked over charcoal and eaten over the water.</p>
        <div className="tt-hero-cta">
          <a href="#book" className="tt-btn">
            Book a table
          </a>
          <a href="#catch" className="tt-btn tt-btn-glass">
            See today&apos;s catch
          </a>
        </div>
      </div>
      <p className="tt-hero-sun" aria-live="polite">
        {sunset !== null ? (
          <>
            Sun sets over the harbour at <strong>{hhmm(sunset)}</strong> today. Tables on the edge at {hhmm(Math.floor((sunset - 60) / 30) * 30)}.
          </>
        ) : (
          " "
        )}
      </p>
    </section>
  );
}

function Intro() {
  return (
    <section className="tt-intro">
      <Reveal className="tt-intro-in">
        <p className="tt-intro-big">The boats come in at six. By noon their catch is on ice at the end of the pier, and the grill is lit.</p>
        <div className="tt-intro-cols">
          <p>Forty seats on the boards, twenty more under the awning, a few inside the old net store. No tablecloth is ever quite still.</p>
          <p>Open every day from noon to half past eleven. Lunch is bright and quick; dinner starts with the sunset and takes its time.</p>
        </div>
      </Reveal>
    </section>
  );
}

function CatchBoard({ fish, setFish }: { fish: Fish | null; setFish: (f: Fish | null) => void }) {
  const [id, setId] = useState<Fish["id"]>(fish?.id ?? "hamour");
  const sp = CATCH.find((c) => c.id === id)!;
  const [kgIdx, setKgIdx] = useState(1);
  const [cook, setCook] = useState<Fish["cook"]>(fish?.cook ?? "grill");
  const kg = sp.kg[Math.min(kgIdx, sp.kg.length - 1)];
  const price = sp.perKg * kg;
  const held = fish && fish.id === id && fish.kg === kg && fish.cook === cook;
  return (
    <section id="catch" className="tt-catch" aria-labelledby="tt-catch-h">
      <div className="tt-catch-head">
        <h2 id="tt-catch-h">Today&apos;s catch</h2>
        <p>Choose a whole fish, its size and how the kitchen cooks it. Reserve it with your table and it is set aside when the boats come in.</p>
      </div>
      <div className="tt-board">
        <div className="tt-board-col">
          <p className="tt-board-label" id="tt-fish-l">
            The fish
          </p>
          <div className="tt-board-list" role="radiogroup" aria-labelledby="tt-fish-l">
            {CATCH.map((c) => (
              <button key={c.id} type="button" role="radio" aria-checked={c.id === id} className="tt-board-row" onClick={() => setId(c.id)}>
                <span className="tt-board-name">{c.name}</span>
                <span className="tt-board-note">{c.note}</span>
                <span className="tt-board-price">{aed(c.perKg)} / kg</span>
              </button>
            ))}
          </div>
        </div>
        <div className="tt-board-col">
          <p className="tt-board-label" id="tt-size-l">
            Size
          </p>
          <div className="tt-sizes" role="radiogroup" aria-labelledby="tt-size-l">
            {sp.kg.map((k, i) => (
              <button key={k} type="button" role="radio" aria-checked={k === kg} onClick={() => setKgIdx(i)}>
                <strong>{k} kg</strong>
                <span>serves {serves(k)}</span>
              </button>
            ))}
          </div>
          <p className="tt-board-label" id="tt-cook-l">
            Cooked
          </p>
          <div className="tt-cooks" role="radiogroup" aria-labelledby="tt-cook-l">
            {COOK.map((c) => (
              <button key={c.id} type="button" role="radio" aria-checked={c.id === cook} onClick={() => setCook(c.id)}>
                <strong>{c.name}</strong>
                <span>{c.note}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="tt-board-sum">
          <p className="tt-board-big">
            {sp.name}, {kg} kg
          </p>
          <p>{COOK.find((c) => c.id === cook)!.name}. Serves {serves(kg)}.</p>
          <p className="tt-board-total">{aed(price)}</p>
          <button type="button" className="tt-btn tt-btn-wide" onClick={() => setFish(held ? null : { id, kg, cook })}>
            {held ? "Reserved with your table. Remove" : "Reserve with my table"}
          </button>
          <p className="tt-small">Weighed whole before cooking. The final price follows the scale.</p>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const [tab, setTab] = useState(0);
  const course = MENU[tab];
  const withImg = course.dishes.filter((d) => d.img);
  const [hover, setHover] = useState(0);
  const shown = withImg[Math.min(hover, withImg.length - 1)];
  return (
    <section id="menu" className="tt-menu" aria-labelledby="tt-menu-h">
      <div className="tt-menu-head">
        <h2 id="tt-menu-h">The menu</h2>
        <div className="tt-tabs" role="tablist" aria-label="Menu sections">
          {MENU.map((m, i) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              id={`tt-tab-${m.id}`}
              aria-selected={i === tab}
              aria-controls="tt-menu-panel"
              onClick={() => {
                setTab(i);
                setHover(0);
              }}
            >
              {m.title}
            </button>
          ))}
        </div>
      </div>
      <div className="tt-menu-body" id="tt-menu-panel" role="tabpanel" aria-labelledby={`tt-tab-${course.id}`}>
        <div className="tt-menu-list">
          <p className="tt-menu-note">{course.note}</p>
          <ul>
            {course.dishes.map((d) => {
              const k = withImg.indexOf(d);
              return (
                <li key={d.name} className={k >= 0 && k === hover ? "is-on" : undefined} onMouseEnter={() => k >= 0 && setHover(k)} onFocus={() => k >= 0 && setHover(k)} tabIndex={k >= 0 ? 0 : -1}>
                  {d.img && (
                    <span className="tt-dish-thumb">
                      <Img src={d.img} alt="" sizes="96px" widths={[240]} />
                    </span>
                  )}
                  <span className="tt-dish-text">
                    <span className="tt-dish-name">
                      {d.name}
                      {d.tag && <em>{d.tag}</em>}
                    </span>
                    <span className="tt-dish-line">{d.line}</span>
                  </span>
                  <span className="tt-dish-price">{d.price}</span>
                </li>
              );
            })}
          </ul>
          <p className="tt-small">Prices in AED, including VAT. Bread, olives and pickled lemon come to every table.</p>
        </div>
        <div className="tt-menu-photo" aria-live="polite">
          {shown && <Img key={shown.name} src={shown.img!} alt={shown.alt ?? shown.name} sizes="(min-width: 900px) 40vw, 90vw" widths={[480, 800, 1200]} className="tt-fade" />}
          {shown && <p>{shown.name}</p>}
        </div>
      </div>
    </section>
  );
}

function Kitchen() {
  return (
    <section id="kitchen" className="tt-kitchen">
      <div className="tt-kitchen-a">
        <Img src={IMG.fish} alt="A whole grilled fish with lemon on a hand-made plate" sizes="(min-width: 900px) 30vw, 70vw" widths={[480, 800, 1200]} />
      </div>
      <Reveal className="tt-kitchen-copy">
        <h2>One grill, one rule</h2>
        <p>Everything that can go over charcoal does. The fish is scaled and scored on the pier, brushed with lemon butter and dried black lime, and turned once.</p>
        <ul className="tt-kitchen-list">
          <li>
            <strong>06:00</strong> The boats come in and the kitchen buys at the quay.
          </li>
          <li>
            <strong>11:00</strong> The charcoal is lit and the bread goes into the oven.
          </li>
          <li>
            <strong>Sunset</strong> The lamps come on along the rail.
          </li>
        </ul>
      </Reveal>
      <div className="tt-kitchen-b">
        <Img src={IMG.kitchen} alt="A cook's hands laying lemon slices on a grilled fish, steam rising" sizes="(min-width: 900px) 28vw, 70vw" widths={[480, 800, 1200]} />
      </div>
    </section>
  );
}

const DETAIL_TEXT = [
  { t: "The nets", d: "Still hung on the pier posts, mended by the fishermen next door." },
  { t: "Lemons", d: "Squeezed over everything, pressed into lemonade, pickled in jars." },
  { t: "Ice", d: "Shaved for the oysters, cracked for the drinks." },
  { t: "The knife", d: "Every whole fish is filleted at your table if you ask." },
];

function Details() {
  return (
    <section className="tt-details" aria-label="On the pier">
      <ul>
        {DETAILS.map((src, i) => (
          <li key={src}>
            <Img src={src} alt={DETAIL_TEXT[i].t} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
            <h3>{DETAIL_TEXT[i].t}</h3>
            <p>{DETAIL_TEXT[i].d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Feast() {
  return (
    <section className="tt-feast">
      <div className="tt-feast-img">
        <Img src={IMG.table} alt="A table on the pier covered with shared seafood dishes, bread, lemons and glasses at sunset" sizes="100vw" widths={[800, 1200, 1600]} />
      </div>
      <Reveal className="tt-feast-card">
        <h2>The harbour feast</h2>
        <p>For four or more: oysters and ceviche, a platter from the grill, the day&apos;s whole fish and seafood rice, then fruit on ice. Everything arrives in the middle of the table.</p>
        <p className="tt-feast-price">AED 285 a person</p>
        <a href="#book" className="tt-btn">
          Book it with a table
        </a>
      </Reveal>
    </section>
  );
}

function Book({ fish, setFish, onRequest }: { fish: Fish | null; setFish: (f: Fish | null) => void; onRequest: (s: string) => void }) {
  const today = useToday();
  const days = useMemo(() => {
    if (!today) return [];
    const base = fromKey(today);
    return Array.from({ length: 14 }, (_, k) => new Date(base.getFullYear(), base.getMonth(), base.getDate() + k));
  }, [today]);
  const [day, setDay] = useState(0);
  const [area, setArea] = useState<AreaId>("edge");
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState<number | null>(null);
  const d = days[day];
  const sun = d ? sunsetDubai(d) : null;
  const times = useMemo(() => (sun ? slots(sun) : []), [sun]);
  const max = AREAS.find((a) => a.id === area)!.max;
  const g = Math.min(guests, max);
  const chosen = time ?? times.find((x) => x.golden)?.t ?? null;
  const sp = fish ? CATCH.find((c) => c.id === fish.id) : null;
  const summary = d && chosen !== null ? `${d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} at ${hhmm(chosen)}, ${g} guest${g > 1 ? "s" : ""}, ${AREAS.find((a) => a.id === area)!.name.toLowerCase()}.${sp ? ` ${sp.name}, ${fish!.kg} kg, set aside.` : ""}` : "";
  return (
    <section id="book" className="tt-book" aria-labelledby="tt-book-h">
      <div className="tt-book-head">
        <h2 id="tt-book-h">Book a table</h2>
        <p>Each date shows the real sunset in Dubai. The times marked in gold put you on the pier before the sun goes down.</p>
      </div>
      <div className="tt-book-grid">
        <div className="tt-book-form">
          <fieldset>
            <legend>Date</legend>
            <div className="tt-days">
              {days.map((x, i) => (
                <button key={dayKey(x)} type="button" aria-pressed={i === day} onClick={() => { setDay(i); setTime(null); }}>
                  <span>{i === 0 ? "Today" : x.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                  <strong>{x.getDate()}</strong>
                  <span className="tt-days-sun">{hhmm(sunsetDubai(x))}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>
              Time {sun !== null && <span className="tt-legend-note">sunset {hhmm(sun)}</span>}
            </legend>
            <div className="tt-times">
              {times.map((x) => (
                <button key={x.t} type="button" aria-pressed={x.t === chosen} className={x.golden ? "is-golden" : undefined} onClick={() => setTime(x.t)}>
                  {hhmm(x.t)}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Where</legend>
            <div className="tt-areas">
              {AREAS.map((a) => (
                <label key={a.id}>
                  <input type="radio" name="tt-area" checked={area === a.id} onChange={() => setArea(a.id)} />
                  <span>
                    <strong>{a.name}</strong>
                    {a.note}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="tt-guests">
            <legend>Guests</legend>
            <button type="button" onClick={() => setGuests(Math.max(1, g - 1))} aria-label="One fewer guest" disabled={g <= 1}>
              −
            </button>
            <output aria-live="polite">{g}</output>
            <button type="button" onClick={() => setGuests(Math.min(max, g + 1))} aria-label="One more guest" disabled={g >= max}>
              +
            </button>
            <span className="tt-small">{g >= max ? `Up to ${max} here. For more, see private evenings below.` : " "}</span>
          </fieldset>
        </div>
        <aside className="tt-book-sum" aria-label="Your table">
          <p className="tt-sum-kicker">Your table</p>
          <p className="tt-sum-big">{d && chosen !== null ? hhmm(chosen) : "…"}</p>
          <p>{d ? d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) : ""}</p>
          <p>
            {g} guest{g > 1 ? "s" : ""}, {AREAS.find((a) => a.id === area)!.name.toLowerCase()}
          </p>
          {chosen !== null && sun !== null && <p className="tt-sum-sun">{chosen < sun ? `${sun - chosen} minutes before sunset` : "After sunset, under the lamps"}</p>}
          <div className="tt-sum-fish">
            {sp && fish ? (
              <>
                <p>
                  {sp.name}, {fish.kg} kg, {COOK.find((c) => c.id === fish.cook)!.name.toLowerCase()}
                </p>
                <button type="button" className="tt-text-btn" onClick={() => setFish(null)}>
                  Remove the fish
                </button>
              </>
            ) : (
              <a href="#catch">Reserve a whole fish with the table</a>
            )}
          </div>
          <button type="button" className="tt-btn tt-btn-wide" disabled={!summary} onClick={() => onRequest(summary)}>
            Request this table
          </button>
        </aside>
      </div>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "The occasion",
  message: "Date, numbers, anything else",
  send: "Send",
  sending: "Sending…",
  sent: "Thank you. This is a concept site, so your message went to Zenith Dubai, who built it, and they will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many messages in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Messages can't be sent right now. Please try again later.",
  },
};

function Private() {
  return (
    <section className="tt-private" aria-labelledby="tt-private-h">
      <div>
        <h2 id="tt-private-h">The end of the pier, for you</h2>
        <p>For nine to thirty guests: birthdays, team dinners, a family Friday. The last twelve metres of the pier are closed off, the grill cooks for your table alone and the menu is planned with you.</p>
      </div>
      <EnquiryForm site="the-tide-table" lang="en" labels={LABELS} prefix="tt" interestOptions={["A private evening", "A long lunch", "Something else"]} footnote={<span>Sent to Zenith Dubai, who designed this concept.</span>} />
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="tt-visit">
      <div className="tt-visit-img">
        <Img src={IMG.pier} alt="The wooden pier at sunset, tables set and lanterns strung along the rail" sizes="(min-width: 900px) 40vw, 100vw" widths={[480, 800, 1200]} />
      </div>
      <Reveal className="tt-visit-copy">
        <h2>Find us</h2>
        <p className="tt-visit-addr">End of the north pier, Umm Suqeim fishing harbour, Dubai</p>
        <dl>
          <div>
            <dt>Every day</dt>
            <dd>12:00 to 23:30</dd>
          </div>
          <div>
            <dt>Kitchen closes</dt>
            <dd>22:45</dd>
          </div>
          <div>
            <dt>Parking</dt>
            <dd>By the harbour gate, two minutes along the quay</dd>
          </div>
          <div>
            <dt>By boat</dt>
            <dd>Visiting boats can tie up at the north pontoon for lunch</dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}

function Faq() {
  return (
    <section className="tt-faq" aria-labelledby="tt-faq-h" id="faq">
      <h2 id="tt-faq-h">Good to know</h2>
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

function Footer() {
  return (
    <footer className="tt-footer">
      <span className="tt-logo">
        <Mark />
        <span>The Tide Table</span>
      </span>
      <nav aria-label="Footer">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`}>
            {n.label}
          </a>
        ))}
      </nav>
      <p className="tt-footer-note">The Tide Table is a fictional restaurant. The menu, prices, catch and photographs are illustrative and AI-generated for this concept; sunset times are calculated for Dubai.</p>
      <p className="tt-footer-note">
        <a href="/showcase/">Concept, design and build by Zenith Dubai</a>
      </p>
    </footer>
  );
}

export default function TideTableHome() {
  const today = useToday();
  const sunset = today ? sunsetDubai(fromKey(today)) : null;
  const [menu, setMenu] = useState(false);
  const [fish, setFish] = useState<Fish | null>(null);
  const [note, setNote] = useState<string | null>(null);
  return (
    <div className="tt" id="top">
      <a href="#menu" className="tt-skip">
        Skip to the menu
      </a>
      <Bar onMenu={() => setMenu(true)} sunset={sunset !== null ? hhmm(sunset) : ""} />
      <Sheet open={menu} close={() => setMenu(false)} />
      <Notice text={note} close={() => setNote(null)} />
      <a className="tt-concept" href="#faq">
        Concept website. The Tide Table is fictional.
      </a>
      <main>
        <Hero sunset={sunset} />
        <Intro />
        <CatchBoard fish={fish} setFish={setFish} />
        <Menu />
        <Kitchen />
        <Details />
        <Feast />
        <Book fish={fish} setFish={setFish} onRequest={(s) => setNote(s)} />
        <Private />
        <Visit />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
