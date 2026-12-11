"use client";

// SALON HALA, a fictional hair salon on Al Wasl Road. White, black and champagne, with arches taken
// from its mirrors and a thin gold halo (hala in Arabic) drawn once around the portrait. Italiana for
// display, Josefin Sans for text. Its working part is the booking: service, length, stylist, then the
// free times in that stylist's diary, with products set aside to collect at the visit. Nothing is
// booked: the request goes to Zenith Dubai. A Zenith Dubai concept.

import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { FAQ, IMG, LENGTHS, LEVELS, PRODUCTS, SERVICES, STYLISTS, TEXTURES, freeStarts, hhmm, priceFor, type ServiceId, type Stylist } from "@/lib/showcase/salon-hala";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`sh-rv ${className}`}>
      {children}
    </div>
  );
}

function Logo() {
  return (
    <span className="sh-logo">
      <svg width="18" height="24" viewBox="0 0 18 24" aria-hidden>
        <path d="M1.5 23V9.5a7.5 7.5 0 0 1 15 0V23" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="9" cy="9.5" r="3" fill="none" stroke="#c6a46a" strokeWidth="1.4" />
      </svg>
      SALON HALA
    </span>
  );
}

const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;
const noSub = () => () => {};
/** "2026-12-11|5|930": the date, weekday and minutes past midnight in Dubai, on the client only. */
function dubaiNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const y = get("year"), m = get("month"), d = get("day");
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const mins = Math.floor((get("hour") * 60 + get("minute")) / 30) * 30;
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}|${wd}|${mins}`;
}
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WDL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Head({ len }: { len: number }) {
  const end = [32, 47, 60, 74][len];
  return (
    <svg viewBox="0 0 60 80" aria-hidden className="sh-head">
      <path d={`M17 22C16 8 44 8 43 22C44 ${end - 8} 45 ${end - 2} 46 ${end}C38 ${end + 3} 22 ${end + 3} 14 ${end}C15 ${end - 2} 16 ${end - 8} 17 22Z`} className="sh-head-hair" />
      <circle cx="30" cy="24" r="10" className="sh-head-face" />
      <path d="M9 80C10 63 20 56 30 56S50 63 51 80" className="sh-head-body" />
    </svg>
  );
}

type Pick = { svc: ServiceId | null; len: number | null; who: string | null; day: string | null; time: number | null };

function Booking({ pick, set, take, onTake }: { pick: Pick; set: (p: Partial<Pick>) => void; take: Record<string, number>; onTake: (id: string, size: number | null) => void }) {
  const now = useSyncExternalStore(noSub, dubaiNow, () => "");
  const [today, , minsNow] = now ? now.split("|") : ["", "0", "0"];
  const days = today
    ? Array.from({ length: 8 }, (_, i) => {
        const [y, m, d] = today.split("-").map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d + i));
        return { key: dt.toISOString().slice(0, 10), wd: dt.getUTCDay(), label: `${WD[dt.getUTCDay()]} ${dt.getUTCDate()}`, long: `${WDL[dt.getUTCDay()]} ${dt.getUTCDate()} ${MON[dt.getUTCMonth()]}` };
      })
    : [];
  const svc = SERVICES.find((s) => s.id === pick.svc) ?? null;
  const mins = svc && pick.len !== null ? svc.mins[pick.len] : 0;
  const able = svc ? STYLISTS.filter((s) => s.does.includes(svc.id)) : STYLISTS;
  const day = days.find((d) => d.key === pick.day) ?? null;
  // Free start times on the chosen day: for one stylist, or the first free one if no preference.
  const slots = new Map<number, Stylist>();
  if (svc && pick.len !== null && pick.who && day) {
    const after = day.key === today ? Number(minsNow) + 60 : 0;
    const who = pick.who === "any" ? able : able.filter((s) => s.id === pick.who);
    for (const s of who) for (const t of freeStarts(s, day.key, day.wd, mins, after)) if (!slots.has(t)) slots.set(t, s);
  }
  const times = [...slots.keys()].sort((a, b) => a - b);
  const chosen = pick.time !== null ? slots.get(pick.time) ?? null : null;
  const price = svc && pick.len !== null && chosen ? priceFor(svc, pick.len, chosen.level) : null;
  const shop = Object.entries(take).map(([id, size]) => {
    const p = PRODUCTS.find((x) => x.id === id)!;
    return { p, size: p.sizes[size] };
  });
  const shopTotal = shop.reduce((a, x) => a + x.size.aed, 0);
  const ready = svc && pick.len !== null && chosen && day && pick.time !== null;
  const summary = ready ? `${svc.name}, ${LENGTHS[pick.len!].name.toLowerCase()}, with ${chosen.name}, ${day.long} at ${hhmm(pick.time!)}` : "";
  return (
    <section id="book" className="sh-book" aria-labelledby="sh-b-h">
      <div className="sh-book-steps">
        <h2 id="sh-b-h">Book a chair</h2>
        <p className="sh-lede">Choose what you would like, how long your hair is and who you would like to see. The times shown are free in that diary.</p>
        <fieldset>
          <legend>
            <span>1</span> Service
          </legend>
          <div className="sh-chips">
            {SERVICES.map((s) => (
              <button key={s.id} type="button" aria-pressed={pick.svc === s.id} onClick={() => set({ svc: s.id, who: null, time: null })}>
                {s.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>
            <span>2</span> Your hair
          </legend>
          <div className="sh-lengths">
            {LENGTHS.map((l) => (
              <button key={l.id} type="button" aria-pressed={pick.len === l.id} onClick={() => set({ len: l.id, time: null })}>
                <Head len={l.id} />
                <strong>{l.name}</strong>
                <span>{l.note}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset disabled={!svc}>
          <legend>
            <span>3</span> Stylist {!svc && <em>choose a service first</em>}
          </legend>
          <div className="sh-who">
            <button type="button" aria-pressed={pick.who === "any"} onClick={() => set({ who: "any", time: null })}>
              <strong>No preference</strong>
              <span>The first stylist free</span>
            </button>
            {able.map((s) => (
              <button key={s.id} type="button" aria-pressed={pick.who === s.id} onClick={() => set({ who: s.id, time: null })}>
                <strong>{s.name}</strong>
                <span>
                  {LEVELS[s.level].name}
                  {svc && pick.len !== null ? `, ${aed(priceFor(svc, pick.len, s.level))}` : ""}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset disabled={!pick.who || pick.len === null}>
          <legend>
            <span>4</span> Day and time
          </legend>
          <div className="sh-days">
            {days.map((d) => (
              <button key={d.key} type="button" aria-pressed={pick.day === d.key} onClick={() => set({ day: d.key, time: null })}>
                {d.label}
              </button>
            ))}
          </div>
          {day && pick.who && pick.len !== null && svc && (
            <div className="sh-times" aria-live="polite">
              {times.length ? (
                times.map((t) => (
                  <button key={t} type="button" aria-pressed={pick.time === t} onClick={() => set({ time: t })}>
                    {hhmm(t)}
                  </button>
                ))
              ) : (
                <p className="sh-small">No free time for {mins} minutes on {day.long}. Try another day{pick.who !== "any" ? " or no preference" : ""}.</p>
              )}
            </div>
          )}
        </fieldset>
      </div>
      <aside className="sh-sum" aria-label="Your appointment">
        <h3>Your appointment</h3>
        <dl>
          <div>
            <dt>Service</dt>
            <dd>{svc ? svc.name : "Not chosen"}</dd>
          </div>
          <div>
            <dt>Hair</dt>
            <dd>{pick.len !== null ? LENGTHS[pick.len].name : "Not chosen"}</dd>
          </div>
          <div>
            <dt>With</dt>
            <dd>{chosen ? `${chosen.name}, ${LEVELS[chosen.level].name.toLowerCase()}` : pick.who === "any" ? "The first stylist free" : pick.who ? STYLISTS.find((s) => s.id === pick.who)?.name : "Not chosen"}</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>{day && pick.time !== null ? `${day.long}, ${hhmm(pick.time)} to ${hhmm(pick.time + mins)}` : day ? day.long : "Not chosen"}</dd>
          </div>
          {shop.length > 0 && (
            <div>
              <dt>To collect</dt>
              <dd>
                {shop.map((x) => (
                  <span key={x.p.id} className="sh-sum-item">
                    {x.p.name}, {x.size.label}
                    <button type="button" className="sh-text-btn" onClick={() => onTake(x.p.id, null)} aria-label={`Remove ${x.p.name}`}>
                      Remove
                    </button>
                  </span>
                ))}
              </dd>
            </div>
          )}
        </dl>
        <div className="sh-sum-total">
          <span>{price !== null ? `${aed(price)} for ${mins} minutes` : "Price shows when you choose a time"}</span>
          {shopTotal > 0 && <span>Products {aed(shopTotal)}, paid when you collect</span>}
        </div>
        {ready ? (
          <EnquiryForm key={summary + shop.length} site="salon-hala" lang="en" labels={LABELS} prefix="sh" interestOptions={[`${summary}${shop.length ? `, collecting ${shop.length} product${shop.length > 1 ? "s" : ""}` : ""}`, "A consultation first"]} footnote={<span className="sh-small">A concept: this request goes to Zenith Dubai, who designed the site. Nothing is booked.</span>} />
        ) : (
          <p className="sh-small">Choose a time to send the request.</p>
        )}
      </aside>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "Appointment",
  message: "Anything we should know (allergies, inspiration, a deadline)",
  send: "Request this appointment",
  sending: "Sending…",
  sent: "Thank you. SALON HALA is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

const TEX = ["Shine that catches the light", "A lather that stays soft", "Oil, two drops at a time", "Curls that keep their shape"];

export default function SalonHalaHome() {
  const [pick, setPick] = useState<Pick>({ svc: null, len: null, who: null, day: null, time: null });
  const [take, setTake] = useState<Record<string, number>>({});
  const [size, setSize] = useState<Record<string, number>>({});
  const set = (p: Partial<Pick>) => setPick((x) => ({ ...x, ...p }));
  const toBook = () => document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const onTake = (id: string, s: number | null) =>
    setTake((t) => {
      const n = { ...t };
      if (s === null) delete n[id];
      else n[id] = s;
      return n;
    });
  return (
    <div className="sh">
      <a href="#book" className="sh-skip">
        Skip to booking
      </a>
      <header className="sh-bar">
        <a href="#top" aria-label="SALON HALA, back to the top">
          <Logo />
        </a>
        <nav aria-label="Salon">
          <a href="#services">Services</a>
          <a href="#stylists">Stylists</a>
          <a href="#shop">Shop</a>
          <a href="#visit">Visit</a>
        </nav>
        <a href="#book" className="sh-btn sh-btn-small">
          Book
        </a>
      </header>
      <a className="sh-concept" href="#faq">
        Concept website. SALON HALA is fictional.
      </a>
      <main>
        <section id="top" className="sh-hero" aria-labelledby="sh-h1">
          <div className="sh-hero-copy">
            <h1 id="sh-h1">Hair, given time</h1>
            <p>A salon of five chairs on Al Wasl Road. Cuts, colour, braids and scalp rituals, booked an hour at a time so nobody is rushed.</p>
            <div className="sh-cta">
              <a href="#book" className="sh-btn">
                Book a chair
              </a>
              <a href="#services" className="sh-link">
                See the services
              </a>
            </div>
          </div>
          <div className="sh-hero-arch">
            <svg className="sh-halo" viewBox="0 0 100 100" aria-hidden>
              <circle cx="50" cy="50" r="48" pathLength="1" />
            </svg>
            <div className="sh-arch">
              <Img src={IMG.portrait} alt="A woman with long, glossy black hair swinging past her shoulder, in soft window light" eager sizes="(min-width: 900px) 40vw, 90vw" widths={[480, 800, 1200]} />
            </div>
          </div>
        </section>
        <section id="services" className="sh-services" aria-labelledby="sh-s-h">
          <Reveal className="sh-head-row">
            <h2 id="sh-s-h">Services</h2>
            <p className="sh-lede">Prices are for a stylist. Senior stylists add a fifth, Hala adds half. Every visit starts with a consultation and a wash.</p>
          </Reveal>
          <ul className="sh-menu">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <span className="sh-menu-img">
                  <Img src={s.img} alt={s.alt} sizes="120px" widths={[480]} />
                </span>
                <span className="sh-menu-text">
                  <strong>{s.name}</strong>
                  <span>{s.line}</span>
                  <em>
                    From {aed(s.aed[0])}, {s.mins[0] === s.mins[3] ? `${s.mins[0]} minutes` : `${s.mins[0]} to ${s.mins[3]} minutes`}
                  </em>
                </span>
                <button
                  type="button"
                  className="sh-btn sh-btn-line sh-btn-small"
                  onClick={() => {
                    set({ svc: s.id, who: null, time: null });
                    toBook();
                  }}
                  aria-label={`Book ${s.name}`}
                >
                  Book
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="sh-floor" aria-labelledby="sh-fl-h">
          <Img src={IMG.floor} alt="The salon at work: stylists in black at a long wooden table of mirrors, clients in the chairs, tall windows behind" sizes="100vw" widths={[800, 1200, 1600]} />
          <Reveal className="sh-floor-copy">
            <h2 id="sh-fl-h">Five chairs and one long table</h2>
            <p>Hala opened the salon with a rule she learned in her first job: no one is booked back to back. Every appointment has fifteen minutes either side of it, for a coffee, a question or a fringe that needs another look.</p>
          </Reveal>
        </section>
        <section id="stylists" className="sh-stylists" aria-labelledby="sh-st-h">
          <h2 id="sh-st-h">The stylists</h2>
          <ul>
            {STYLISTS.map((s) => (
              <li key={s.id}>
                <span className="sh-mono" aria-hidden>
                  {s.name[0]}
                </span>
                <h3>{s.name}</h3>
                <p className="sh-role">{LEVELS[s.level].name}</p>
                <p>{s.line}</p>
                <p className="sh-small">In {s.days.map((d) => WD[d]).join(", ")}</p>
                <button
                  type="button"
                  className="sh-link-btn"
                  onClick={() => {
                    set({ who: s.id, svc: pick.svc && s.does.includes(pick.svc) ? pick.svc : s.does[0], time: null });
                    toBook();
                  }}
                >
                  Book with {s.name}
                </button>
              </li>
            ))}
          </ul>
        </section>
        <Booking pick={pick} set={set} take={take} onTake={onTake} />
        <section id="shop" className="sh-shop" aria-labelledby="sh-sh-h">
          <div className="sh-shop-banner">
            <Img src={IMG.still} alt="A black and a white bottle with gold caps on a marble plinth, with camellia flowers and argan nuts" sizes="100vw" widths={[800, 1200, 1600]} />
            <div className="sh-shop-banner-copy">
              <h2 id="sh-sh-h">The shelf at the desk</h2>
              <p>What we use on your hair, to take home. Set anything aside and it waits at the desk for your appointment; you pay when you collect it.</p>
            </div>
          </div>
          <ul className="sh-products">
            {PRODUCTS.map((p) => {
              const si = size[p.id] ?? 0;
              const kept = take[p.id] !== undefined;
              return (
                <li key={p.id}>
                  <span className="sh-prod-img">
                    <Img src={p.img} alt={p.alt} sizes="(min-width: 900px) 20vw, 50vw" widths={[480, 800]} />
                  </span>
                  <strong>{p.name}</strong>
                  <span className="sh-prod-line">{p.line}</span>
                  {p.sizes.length > 1 ? (
                    <span className="sh-sizes" role="group" aria-label={`${p.name} size`}>
                      {p.sizes.map((z, i) => (
                        <button key={z.label} type="button" aria-pressed={si === i} onClick={() => { setSize((x) => ({ ...x, [p.id]: i })); if (kept) onTake(p.id, i); }}>
                          {z.label}
                        </button>
                      ))}
                    </span>
                  ) : (
                    <span className="sh-small">{p.sizes[0].label}</span>
                  )}
                  <span className="sh-prod-buy">
                    {aed(p.sizes[si].aed)}
                    <button type="button" className={`sh-btn sh-btn-small${kept ? "" : " sh-btn-line"}`} aria-pressed={kept} onClick={() => onTake(p.id, kept ? null : si)}>
                      {kept ? "Set aside" : "Set aside for my visit"}
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="sh-ingredients" aria-labelledby="sh-i-h">
          <div className="sh-ing-img">
            <Img src={IMG.ingredients} alt="A black dropper bottle and a corked bottle of oil with camellia flowers, an argan nut and a brass bowl" sizes="(min-width: 900px) 50vw, 100vw" widths={[480, 800, 1200]} />
          </div>
          <Reveal className="sh-ing-copy">
            <h2 id="sh-i-h">Two oils</h2>
            <div className="sh-ing-cols">
              <div>
                <h3>Argan</h3>
                <p>Pressed from the kernels of the argan tree, which grows in south-western Morocco. Rich, so it goes on the ends, not the roots.</p>
              </div>
              <div>
                <h3>Camellia</h3>
                <p>Pressed from the seeds of Camellia japonica and used on hair in Japan for centuries as tsubaki oil. Light enough for fine hair.</p>
              </div>
            </div>
          </Reveal>
        </section>
        <section className="sh-textures" aria-label="How your hair should feel">
          <ul>
            {TEXTURES.map((t, i) => (
              <li key={t}>
                <span className="sh-tex-img">
                  <Img src={t} alt={TEX[i]} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <span>{TEX[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section id="visit" className="sh-visit" aria-labelledby="sh-v-h">
          <div className="sh-visit-img">
            <Img src={IMG.room} alt="The empty salon: arched mirrors in brass, black leather chairs and tall curtained windows" sizes="100vw" widths={[800, 1200, 1600]} />
          </div>
          <div className="sh-visit-row">
            <h2 id="sh-v-h">Visit</h2>
            <dl>
              <div>
                <dt>Where</dt>
                <dd>Al Wasl Road, Jumeirah 1, Dubai. First floor, above the florist.</dd>
              </div>
              <div>
                <dt>Open</dt>
                <dd>Every day, 10:00 to 21:00</dd>
              </div>
              <div>
                <dt>Parking</dt>
                <dd>Two bays behind the building, and valet on Friday and Saturday evenings.</dd>
              </div>
              <div>
                <dt>Getting here</dt>
                <dd>Ten minutes from Business Bay by taxi, or the bus to Al Wasl Road.</dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="sh-gift" aria-labelledby="sh-g-h">
          <div className="sh-gift-img">
            <Img src={IMG.gift} alt="A gift on marble: a black brush and comb, a bottle of oil tied with a ribbon and a black box with a satin bow" sizes="(min-width: 900px) 45vw, 100vw" widths={[480, 800, 1200]} />
          </div>
          <Reveal className="sh-gift-copy">
            <h2 id="sh-g-h">Gifts</h2>
            <p>Gift cards for {aed(250)}, {aed(500)} or {aed(1000)}, sent by email or in a black box with a brush and a bottle of oil. They last a year and work for any service or product.</p>
            <a href="#book" className="sh-btn sh-btn-line">
              Ask for one with your booking
            </a>
          </Reveal>
        </section>
        <section id="faq" className="sh-faq" aria-labelledby="sh-q-h">
          <h2 id="sh-q-h">Questions</h2>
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
      <footer className="sh-footer">
        <Logo />
        <p className="sh-small">SALON HALA is a fictional salon. Stylists, prices, the diary and the photographs are illustrative and AI-generated for this concept. Nothing can be booked or bought here.</p>
        <p className="sh-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </footer>
    </div>
  );
}

