"use client";

// KAI 8, a fictional eight-seat omakase counter. The page is lit like the room: one pool of light at
// a time. The bar's eight dots are the eight seats and the eight chapters of the page; the sequence
// arrives course by course along a hinoki band as you scroll; the booking is a plan of the L-shaped
// counter. Holding seats ends at a concept notice. Built by Zenith Dubai as a concept website.

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useDialog, useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { DIET, FAQ, IMG, NAV, NOTES, PRICE, SEATS, SEQUENCE, SITTINGS, TEA, TOOLSET, aed, isOpen, taken, type Sitting } from "@/lib/showcase/kai-8";

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const noSub = () => () => {};
const dayLabel = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

function Mark({ size = 26 }: { size?: number }) {
  // The counter seen from above: an L of hinoki with one red seat.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="k8-mark">
      <path d="M5 21h17V6h5v20H5z" fill="currentColor" />
      <circle cx="13" cy="15" r="2.6" className="k8-mark-dot" />
    </svg>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`k8-rv ${className}`}>
      {children}
    </div>
  );
}

/** Writes --p (0 to 1) on the element while it crosses the viewport. */
function useScrollVar<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
        el.style.setProperty("--p", p.toFixed(4));
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);
  return ref;
}

function Bar({ onMenu }: { onMenu: () => void }) {
  const [active, setActive] = useState(-1);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(NAV.findIndex((n) => n.id === e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const on = () => {
      setSolid(scrollY > innerHeight * 0.7);
      if (scrollY < innerHeight * 0.5) setActive(-1);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", on);
    };
  }, []);
  return (
    <header className={`k8-bar${solid ? " is-solid" : ""}`}>
      <a href="#top" className="k8-logo" aria-label="KAI 8, back to the top">
        <Mark />
        <span>KAI 8</span>
      </a>
      <nav className="k8-seatnav" aria-label="Chapters">
        <ol>
          {NAV.map((n, i) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={i === active ? "true" : undefined} className={i <= active ? "is-past" : undefined}>
                <span className="k8-dot" aria-hidden />
                <span className="k8-tip">{n.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <span className="k8-seatnav-now" aria-hidden>
          {active >= 0 ? NAV[active].label : "Eight seats"}
        </span>
      </nav>
      <a href="#seats" className="k8-btn k8-btn-bar">
        Reserve
      </a>
      <button type="button" className="k8-menu-btn" onClick={onMenu}>
        Menu
      </button>
    </header>
  );
}

function Sheet({ open, close }: { open: boolean; close: () => void }) {
  const box = useDialog(open, close);
  if (!open) return null;
  return (
    <div className="k8-sheet" role="dialog" aria-modal="true" aria-label="Menu" ref={box}>
      <div className="k8-sheet-top">
        <span className="k8-logo">
          <Mark />
          <span>KAI 8</span>
        </span>
        <button type="button" className="k8-menu-btn" onClick={close} data-autofocus>
          Close
        </button>
      </div>
      <ol className="k8-sheet-nav">
        {NAV.map((n, i) => (
          <li key={n.id}>
            <a href={`#${n.id}`} onClick={close}>
              <span className="k8-sheet-n">{i + 1}</span>
              {n.label}
            </a>
          </li>
        ))}
      </ol>
      <a href="/showcase/" className="k8-sheet-foot">
        All concept websites
      </a>
    </div>
  );
}

function Notice({ open, close, summary }: { open: boolean; close: () => void; summary: string }) {
  const box = useDialog(open, close);
  if (!open) return null;
  return (
    <div className="k8-modal" role="dialog" aria-modal="true" aria-labelledby="k8-notice-h">
      <button type="button" className="k8-scrim" aria-label="Close" tabIndex={-1} onClick={close} />
      <div className="k8-modal-box" ref={box}>
        <Mark size={36} />
        <h2 id="k8-notice-h">Your seats would be held now</h2>
        {summary && <p className="k8-modal-sum">{summary}</p>}
        <p>KAI 8 is a concept website by Zenith Dubai. The counter is invented, so nothing was booked and no card was asked for.</p>
        <div className="k8-modal-actions">
          <button type="button" className="k8-btn" onClick={close} data-autofocus>
            Back to the counter
          </button>
          <Link href="/" className="k8-btn k8-btn-line">
            Want a website like this?
          </Link>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="k8-hero" aria-label="KAI 8">
      <div className="k8-hero-media">
        <Img src={IMG.hero} alt="An L-shaped counter of pale hinoki set for eight under pin lights" className="k8-hero-wide" eager sizes="100vw" widths={[800, 1200, 1600]} />
        <Img src={IMG.heroTall} alt="One place setting on the hinoki counter, a piece of nigiri and a cup of tea" className="k8-hero-tall" eager sizes="100vw" widths={[480, 800, 1200]} />
        <span className="k8-hero-lights" aria-hidden />
      </div>
      <div className="k8-hero-copy">
        <p className="k8-hero-kicker">Omakase in a side lane of DIFC</p>
        <h1>
          Eight seats.
          <br />
          One counter.
        </h1>
        <p className="k8-hero-sub">Two sittings a night, at 18:00 and 20:45. The chef decides the sequence that morning, at the market.</p>
        <div className="k8-hero-cta">
          <a href="#seats" className="k8-btn">
            Choose your seat
          </a>
          <a href="#sequence" className="k8-link">
            See tonight&apos;s sequence
          </a>
        </div>
      </div>
    </section>
  );
}

function Evening() {
  return (
    <section className="k8-evening" aria-label="The evening">
      <Reveal className="k8-evening-grid">
        <p className="k8-evening-lede">Everyone sits down at the same moment, and the meal is served to the whole counter at once, piece by piece, for about two hours.</p>
        <dl className="k8-facts">
          <div>
            <dt>Sittings</dt>
            <dd>18:00 and 20:45</dd>
          </div>
          <div>
            <dt>Courses</dt>
            <dd>Around nine</dd>
          </div>
          <div>
            <dt>The omakase</dt>
            <dd>{aed(PRICE.omakase)}</dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}

function Counter() {
  const ref = useScrollVar<HTMLElement>();
  return (
    <section id="counter" className="k8-counter" ref={ref}>
      <div className="k8-counter-pan">
        <Img src={IMG.after} alt="The L-shaped hinoki counter after service, the stools tucked in and a kettle steaming" sizes="140vw" widths={[1200, 1600]} />
      </div>
      <Reveal className="k8-counter-copy">
        <h2>One slab of hinoki</h2>
        <p>The counter is a single piece of Japanese cypress, planed by hand and wiped with hot water after every sitting. It turns a corner so that every one of the eight seats can see the chef&apos;s board.</p>
        <p className="k8-quiet">There are no tables, no music and no sign on the door.</p>
      </Reveal>
    </section>
  );
}

function Sequence() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    const w = wrap.current;
    const t = track.current;
    if (!w || !t) return;
    const mq = matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    let dist = 0;
    let raf = 0;
    const size = () => {
      if (!mq.matches) {
        w.style.height = "";
        t.style.transform = "";
        return;
      }
      dist = Math.max(0, t.scrollWidth - innerWidth);
      w.style.height = `${innerHeight + dist}px`;
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!mq.matches) {
          const items = [...t.children] as HTMLElement[];
          const mid = t.scrollLeft + t.clientWidth / 2;
          const i = items.findIndex((el) => el.offsetLeft + el.offsetWidth > mid);
          setNow(Math.max(0, i));
          return;
        }
        const r = w.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, w.offsetHeight - innerHeight)));
        t.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
        setNow(Math.min(SEQUENCE.length - 1, Math.floor(p * SEQUENCE.length)));
      });
    };
    size();
    on();
    const resize = () => {
      size();
      on();
    };
    addEventListener("scroll", on, { passive: true });
    t.addEventListener("scroll", on, { passive: true });
    addEventListener("resize", resize);
    mq.addEventListener("change", resize);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      t.removeEventListener("scroll", on);
      removeEventListener("resize", resize);
      mq.removeEventListener("change", resize);
    };
  }, []);
  return (
    <section id="sequence" className="k8-seq" aria-labelledby="k8-seq-h">
      <div ref={wrap} className="k8-seq-wrap">
        <div className="k8-seq-stage">
          <div className="k8-seq-head">
            <h2 id="k8-seq-h">The sequence</h2>
            <p>A typical winter evening. It changes with the market, never with the guest.</p>
            <p className="k8-seq-now" aria-live="polite">
              <span>
                Course {now + 1} of {SEQUENCE.length}
              </span>
              {SEQUENCE[now].word}
            </p>
            <div className="k8-seq-meter" aria-hidden>
              {SEQUENCE.map((c, i) => (
                <span key={c.word} className={i <= now ? "is-on" : undefined} />
              ))}
            </div>
          </div>
          <ol ref={track} className="k8-seq-track">
            {SEQUENCE.map((c, i) => (
              <li key={c.word} className={`k8-course${c.pause ? " is-pause" : ""}${i === now ? " is-now" : ""}`}>
                <div className="k8-course-img">
                  <Img src={c.img} alt={c.alt} sizes={c.pause ? "(min-width: 900px) 40vw, 85vw" : "(min-width: 900px) 24vw, 70vw"} widths={[480, 800]} />
                </div>
                <p className="k8-course-n">{String(i + 1).padStart(2, "0")}</p>
                <h3>
                  {c.word}
                  <span>{c.name}</span>
                </h3>
                <p>{c.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Craft() {
  return (
    <section id="craft" className="k8-craft">
      <div className="k8-craft-img">
        <Img src={IMG.hands} alt="The chef's hands pressing a slice of tuna onto rice at the end of the counter" sizes="(min-width: 900px) 62vw, 100vw" />
      </div>
      <Reveal className="k8-craft-copy">
        <h2>Twenty seconds a piece</h2>
        <p>The rice is seasoned with red vinegar and kept at the warmth of a hand. Each piece is shaped in front of you and placed on your plate, and it is best eaten within those first seconds.</p>
        <ul className="k8-craft-list">
          <li>
            <strong>The fish</strong> comes from the morning market. Some of it rests in the cold room for up to ten days before it is ready.
          </li>
          <li>
            <strong>The soy</strong> is brushed on by the chef, so there is no dish to dip into.
          </li>
          <li>
            <strong>The pace</strong> follows the slowest guest, never the kitchen.
          </li>
        </ul>
      </Reveal>
    </section>
  );
}

function Tools() {
  return (
    <section className="k8-tools" aria-labelledby="k8-tools-h">
      <h2 id="k8-tools-h" className="k8-tools-h">
        On the board
      </h2>
      <ul className="k8-tools-grid">
        {TOOLSET.map((t) => (
          <li key={t.name} tabIndex={0}>
            <Img src={t.img} alt={t.alt} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
            <div className="k8-tool-cap">
              <h3>{t.name}</h3>
              <p>{t.line}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Pairing() {
  const [cup, setCup] = useState(0);
  const t = TEA[cup];
  return (
    <section id="pairing" className="k8-pairing">
      <div className="k8-pairing-img">
        <Img src={t.img} alt={t.alt} sizes="(min-width: 900px) 40vw, 100vw" widths={[480, 800, 1200]} key={t.name} className="k8-fade" />
      </div>
      <div className="k8-pairing-copy">
        <h2>A pairing without alcohol</h2>
        <p>Four drinks poured along the sequence, chosen to clean the palate rather than compete with the fish. {aed(PRICE.pairing)} a guest.</p>
        <div className="k8-cups" role="tablist" aria-label="The four drinks">
          {TEA.map((x, i) => (
            <button key={x.name} type="button" role="tab" aria-selected={i === cup} className={i === cup ? "is-on" : undefined} onClick={() => setCup(i)}>
              <span className="k8-cup-name">{x.name}</span>
              <span className="k8-cup-when">{x.when}</span>
            </button>
          ))}
        </div>
        <p className="k8-cup-line" aria-live="polite">
          {t.line}
        </p>
      </div>
    </section>
  );
}

function Seats({ onHold }: { onHold: (summary: string) => void }) {
  const today = useSyncExternalStore(noSub, () => dayKey(new Date()), () => "");
  const days = useMemo(() => {
    if (!today) return [];
    const [y, m, dd] = today.split("-").map(Number);
    const out: Date[] = [];
    for (let k = 1; out.length < 14; k++) {
      const x = new Date(y, m - 1, dd + k);
      if (isOpen(x)) out.push(x);
    }
    return out;
  }, [today]);
  const [day, setDay] = useState(0);
  const [sitting, setSitting] = useState<Sitting>("18:00");
  const [picked, setSel] = useState<number[]>([]);
  const [pair, setPair] = useState(false);
  const [diet, setDiet] = useState<string[]>([]);
  const [warn, setWarn] = useState(false);
  const d = days[day];
  const gone = useMemo(() => (d ? taken(dayKey(d), sitting) : []), [d, sitting]);
  const sel = picked.filter((n) => !gone.includes(n));
  const toggle = (n: number) => {
    setSel((s) => {
      if (s.includes(n)) {
        setWarn(false);
        return s.filter((x) => x !== n);
      }
      if (s.filter((x) => !gone.includes(x)).length >= 4) {
        setWarn(true);
        return s;
      }
      return [...s.filter((x) => !gone.includes(x)), n].sort((a, b) => a - b);
    });
  };
  const guests = sel.length;
  const total = guests * (PRICE.omakase + (pair ? PRICE.pairing : 0));
  const free = 8 - gone.length;
  const summary = d && guests ? `${dayLabel(d)}, ${sitting}. Seat${guests > 1 ? "s" : ""} ${sel.join(", ")}. ${aed(total)}.` : "";
  return (
    <section id="seats" className="k8-seats" aria-labelledby="k8-seats-h">
      <div className="k8-seats-head">
        <h2 id="k8-seats-h">Choose a seat</h2>
        <p>Pick an evening and a sitting, then the seats themselves. One to four guests online; for more, take the whole counter.</p>
      </div>
      <div className="k8-seats-body">
        <div className="k8-seats-pick">
          <fieldset className="k8-days">
            <legend>Evening</legend>
            <div className="k8-days-row">
              {days.map((x, i) => (
                <button key={dayKey(x)} type="button" aria-pressed={i === day} onClick={() => { setDay(i); setWarn(false); }}>
                  <span>{x.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                  <strong>{x.getDate()}</strong>
                  <span>{x.toLocaleDateString("en-GB", { month: "short" })}</span>
                </button>
              ))}
            </div>
            <p className="k8-hint">Closed on Mondays.</p>
          </fieldset>
          <fieldset className="k8-sit">
            <legend>Sitting</legend>
            {SITTINGS.map((s) => (
              <label key={s}>
                <input type="radio" name="k8-sitting" value={s} checked={sitting === s} onChange={() => { setSitting(s); setWarn(false); }} />
                <span>{s}</span>
              </label>
            ))}
          </fieldset>
          <div className="k8-plan" role="group" aria-label={`The counter, ${free} of 8 seats free`}>
            <span className="k8-plan-long" aria-hidden />
            <span className="k8-plan-short" aria-hidden />
            <span className="k8-plan-chef" aria-hidden>
              Chef
            </span>
            <span className="k8-plan-door" aria-hidden>
              Curtain
            </span>
            {SEATS.map((s) => {
              const isGone = gone.includes(s.n);
              const on = sel.includes(s.n);
              return (
                <button
                  key={s.n}
                  type="button"
                  className={`k8-seat k8-seat-${s.n}${on ? " is-on" : ""}`}
                  disabled={isGone}
                  aria-pressed={on}
                  aria-label={`Seat ${s.n}: ${isGone ? "taken" : s.note}`}
                  title={isGone ? "Taken" : s.note}
                  onClick={() => toggle(s.n)}
                >
                  {s.n}
                </button>
              );
            })}
          </div>
          <p className="k8-hint" aria-live="polite">
            {warn ? (
              <>
                Four seats is the most we hold online. <a href="#private">Book the private counter</a> for five to eight.
              </>
            ) : (
              `${free} of 8 seats free on this sitting.`
            )}
          </p>
        </div>
        <aside className="k8-ticket" aria-label="Your booking">
          <h3>Your evening</h3>
          <dl>
            <div>
              <dt>Evening</dt>
              <dd>{d ? dayLabel(d) : "…"}</dd>
            </div>
            <div>
              <dt>Sitting</dt>
              <dd>{sitting}</dd>
            </div>
            <div>
              <dt>Seats</dt>
              <dd>{guests ? sel.join(", ") : "None yet"}</dd>
            </div>
            <div>
              <dt>Omakase</dt>
              <dd>
                {guests} × {aed(PRICE.omakase)}
              </dd>
            </div>
          </dl>
          <label className="k8-check">
            <input type="checkbox" checked={pair} onChange={(e) => setPair(e.target.checked)} />
            <span>Tea pairing, {aed(PRICE.pairing)} a guest</span>
          </label>
          <fieldset className="k8-diet">
            <legend>Tell the chef</legend>
            {DIET.map((x) => (
              <label key={x} className="k8-check">
                <input type="checkbox" checked={diet.includes(x)} onChange={(e) => setDiet((s) => (e.target.checked ? [...s, x] : s.filter((y) => y !== x)))} />
                <span>{x}</span>
              </label>
            ))}
          </fieldset>
          <p className="k8-total">
            <span>Total</span>
            <strong>{aed(total)}</strong>
          </p>
          <button type="button" className="k8-btn k8-btn-wide" disabled={!guests} onClick={() => onHold(summary)}>
            {guests ? `Hold ${guests === 1 ? "this seat" : `these ${guests} seats`}` : "Choose a seat first"}
          </button>
          <p className="k8-hint">Free cancellation until 48 hours before.</p>
        </aside>
      </div>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "The evening",
  message: "Anything we should know",
  send: "Send the request",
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
    <section id="private" className="k8-private">
      <div className="k8-private-img">
        <Img src={IMG.corner} alt="The chef at the corner of the empty L-shaped counter under a canopy of light" sizes="(min-width: 900px) 55vw, 100vw" />
      </div>
      <Reveal className="k8-private-copy">
        <h2>The whole counter</h2>
        <p>
          Take all eight seats for one sitting: a birthday, a closing dinner, a quiet proposal. The sequence can be built around a dish you love, and guests under twelve are welcome. From {aed(PRICE.privateFrom)} with the tea pairing.
        </p>
        <EnquiryForm site="kai-8" lang="en" labels={LABELS} prefix="k8" interestOptions={["A private counter for 5 to 8", "A sitting for 1 to 4", "Something else"]} footnote={<span>Sent to Zenith Dubai, who designed this concept.</span>} />
      </Reveal>
    </section>
  );
}

function Notes() {
  return (
    <section className="k8-notes" aria-labelledby="k8-notes-h">
      <h2 id="k8-notes-h">Before you come</h2>
      <ul>
        {NOTES.map((n) => (
          <li key={n.t}>
            <h3>{n.t}</h3>
            <p>{n.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="k8-visit">
      <Reveal className="k8-visit-copy">
        <h2>Find the door</h2>
        <p>There is no sign. Look for the paper lantern in a side lane behind the gallery buildings of DIFC.</p>
        <ol className="k8-steps">
          <li>Walk down the steps from the gallery terrace, away from the boulevard.</li>
          <li>Pass the two concrete planters and the bicycle racks.</li>
          <li>The third door on the left has a linen curtain and a lantern. Lift the curtain and come in.</li>
        </ol>
        <dl className="k8-hours">
          <div>
            <dt>Tuesday to Sunday</dt>
            <dd>18:00 and 20:45</dd>
          </div>
          <div>
            <dt>Monday</dt>
            <dd>Closed</dd>
          </div>
          <div>
            <dt>Parking</dt>
            <dd>DIFC car parks, three minutes on foot</dd>
          </div>
        </dl>
      </Reveal>
      <div className="k8-visit-img">
        <Img src={IMG.door} alt="A dark timber door half covered by a linen curtain, a paper lantern glowing beside it in a wet lane" sizes="(min-width: 900px) 40vw, 100vw" widths={[480, 800, 1200]} />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="k8-faq" aria-labelledby="k8-faq-h">
      <h2 id="k8-faq-h">Questions</h2>
      <div className="k8-faq-list">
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
    <footer className="k8-footer">
      <div className="k8-footer-top">
        <span className="k8-logo">
          <Mark />
          <span>KAI 8</span>
        </span>
        <p>Eight seats, one counter, two sittings a night.</p>
      </div>
      <nav aria-label="Footer">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`}>
            {n.label}
          </a>
        ))}
      </nav>
      <p className="k8-footer-note">KAI 8 is a fictional restaurant. The menu, prices, address and photographs are illustrative and AI-generated for this concept.</p>
      <p className="k8-footer-note">
        <a href="/showcase/">Concept, design and build by Zenith Dubai</a>
      </p>
    </footer>
  );
}

export default function Kai8Home() {
  const [menu, setMenu] = useState(false);
  const [held, setHeld] = useState<string | null>(null);
  const closeMenu = useCallback(() => setMenu(false), []);
  const closeNotice = useCallback(() => setHeld(null), []);
  return (
    <div className="k8" id="top">
      <a href="#sequence" className="k8-skip">
        Skip to the sequence
      </a>
      <Bar onMenu={() => setMenu(true)} />
      <Sheet open={menu} close={closeMenu} />
      <Notice open={held !== null} close={closeNotice} summary={held ?? ""} />
      <a className="k8-concept" href="#faq">
        Concept website. KAI 8 is fictional.
      </a>
      <main>
        <Hero />
        <Evening />
        <Counter />
        <Sequence />
        <Craft />
        <Tools />
        <Pairing />
        <Seats onHold={(s) => setHeld(s)} />
        <Private />
        <Notes />
        <Visit />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
