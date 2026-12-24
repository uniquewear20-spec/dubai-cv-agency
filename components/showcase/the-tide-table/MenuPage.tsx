"use client";

// The Tide Table, the whole menu. Beside it is your table from above: tap a dish and it is set down between the places,
// so you can see how much you have ordered for the people coming, what it costs each, and take it to the booking.

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { DETAILS, MENU, aed, hhmm, sunsetDubai } from "@/lib/showcase/the-tide-table";
import { EMPTY, HAS, about, cost, dish, type Has, type Laid } from "@/lib/showcase/the-tide-table-menu";
import { useDubaiNow } from "../kit/dubai";
import { usePersist } from "../kit/hooks";
import { Img } from "../kit/Img";
import { Bar, Footer, Sheet } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

// where plates go on a table that is 100 wide: down the middle, never in a straight line
const SPOT = [[33, 0.5], [67, 0.42], [50, 1.18], [31, 1.86], [69, 1.78], [50, 2.52], [32, 3.2], [68, 3.12]] as const;

function Table({ t, take }: { t: Laid; take: (i: number) => void }) {
  const rows = Math.ceil(t.guests / 2);
  const food = t.dishes.map((n, i) => ({ d: dish(n)!, i })).filter((x) => x.d && x.d.course !== "drinks");
  const drinks = t.dishes.map((n, i) => ({ d: dish(n)!, i })).filter((x) => x.d && x.d.course === "drinks");
  const spotY = (k: number) => SPOT[k % SPOT.length][1] + Math.floor(k / SPOT.length) * 3.7;
  const lowest = Math.max(1, ...food.map((_, k) => spotY(k)));
  const long = Math.max(rows * 1.18, Math.ceil(food.length / 3) * 1.36, 1.7);
  return (
    <div className="ttp-table" style={{ "--long": long } as CSSProperties}>
      {Array.from({ length: t.guests }, (_, i) => (
        <span key={i} className={`ttp-place ${i % 2 ? "is-right" : "is-left"}`} style={{ top: `${((Math.floor(i / 2) + 0.5) / rows) * 100}%` }} aria-hidden><i /></span>
      ))}
      {food.map(({ d, i }, k) => {
        const x = SPOT[k % SPOT.length][0];
        const top = food.length <= 2 ? 50 : 24 + ((spotY(k) - 0.42) / (lowest - 0.42)) * 52;
        return (
          <button key={`${d.name}-${i}`} type="button" className={`ttp-plate${about(d).feeds > 1 ? " is-big" : ""}`} style={{ left: `${food.length === 1 ? 50 : x}%`, top: `${top.toFixed(1)}%` }} onClick={() => take(i)} aria-label={`Take ${d.name} off the table`} title={`Take ${d.name} off`}>
            {d.img ? <Img src={d.img} alt="" sizes="180px" widths={[240, 480]} /> : <span>{d.name}</span>}
          </button>
        );
      })}
      {drinks.slice(0, 12).map(({ d, i }, k) => (
        <button key={`${d.name}-${i}`} type="button" className="ttp-glass" style={{ left: k % 2 ? "82%" : "18%", top: `${((Math.floor(k / 2) % rows) + 0.2 + Math.floor(Math.floor(k / 2) / rows) * 0.62) / rows * 100}%` }} onClick={() => take(i)} aria-label={`Take ${d.name} off the table`} title={`Take ${d.name} off`}>
          <Img src={d.img!} alt="" sizes="60px" widths={[240]} />
        </button>
      ))}
      {t.dishes.length === 0 && <p>Tap a dish and it lands here.</p>}
    </div>
  );
}

export default function MenuPage() {
  const [t, setT] = usePersist<Laid>("tt.table", EMPTY);
  const [no, setNo] = useState<Has[]>([]);
  const [menu, setMenu] = useState(false);
  const now = useDubaiNow();
  const sun = now ? sunsetDubai(new Date(`${now.key}T12:00:00`)) : null;
  const add = (n: string) => setT((x) => ({ ...x, dishes: x.dishes.length < 24 ? [...x.dishes, n] : x.dishes }));
  const take = (i: number) => setT((x) => ({ ...x, dishes: x.dishes.filter((_, k) => k !== i) }));
  const drop = (n: string) => setT((x) => { const i = x.dishes.lastIndexOf(n); return i < 0 ? x : { ...x, dishes: x.dishes.filter((_, k) => k !== i) }; });
  const guests = (n: number) => setT((x) => ({ ...x, guests: Math.min(8, Math.max(1, n)) }));
  const feeds = t.dishes.reduce((a, n) => a + about(dish(n)!).feeds, 0);
  const drinks = t.dishes.filter((n) => dish(n)?.course === "drinks").length;
  const short = t.guests - feeds;
  const say = feeds === 0 ? "Nothing to eat yet." : short > 0.45 ? `Enough for ${Math.max(1, Math.round(feeds))} of ${t.guests}. One more big plate would do it.` : feeds > t.guests + 1 ? "Plenty. You will take some home." : `Enough for ${t.guests === 1 ? "you" : `all ${t.guests} of you`}.`;
  const total = cost(t);
  return (
    <div className="tt ttp" id="top">
      <a href="#raw" className="tt-skip">Skip to the dishes</a>
      <Bar onMenu={() => setMenu(true)} sunset={sun !== null ? hhmm(sun) : ""} />
      <Sheet open={menu} close={() => setMenu(false)} />
      <Link className="tt-concept" href="/showcase/the-tide-table/#faq">Concept website. The Tide Table is fictional.</Link>
      <StepAside tag=".tt-concept" />
      <main>
        <header className="ttp-head">
          <h1>The menu</h1>
          <p>Everything goes in the middle and everyone reaches. Lay your table as you read, then book it.</p>
          <nav aria-label="Courses">{MENU.map((c) => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}<Link href="/showcase/the-tide-table/#catch">Whole fish by weight</Link></nav>
          <div className="ttp-no" role="group" aria-label="Leave out">
            {HAS.map((h) => <button key={h.id} type="button" aria-pressed={no.includes(h.id)} onClick={() => setNo((l) => (l.includes(h.id) ? l.filter((x) => x !== h.id) : [...l, h.id]))}>{h.without}</button>)}
          </div>
        </header>
        <div className="ttp-grid">
          <div className="ttp-list">
            {MENU.map((c) => (
              <section key={c.id} id={c.id} aria-labelledby={`ttp-${c.id}`}>
                <h2 id={`ttp-${c.id}`}>{c.title}</h2>
                <p className="ttp-note">{c.note}</p>
                <ul>
                  {c.dishes.map((d) => {
                    const m = about(d);
                    const out = m.has.filter((h) => no.includes(h));
                    const k = t.dishes.filter((n) => n === d.name).length;
                    return (
                      <li key={d.name} className={out.length ? "is-out" : ""}>
                        <span className="ttp-pic">{d.img ? <Img src={d.img} alt={d.alt ?? d.name} sizes="120px" widths={[240, 480]} /> : <i aria-hidden />}</span>
                        <div>
                          <h3>{d.name}{d.tag && <em>{d.tag}</em>}</h3>
                          <p>{d.line}</p>
                          <p className="ttp-has">{out.length ? `Has ${out.map((h) => HAS.find((x) => x.id === h)!.word).join(" and ")}. Ask us, we can often change it.` : m.has.length ? `Contains ${m.has.map((h) => HAS.find((x) => x.id === h)!.word).join(", ")}` : c.id === "drinks" ? "" : "None of the five"}</p>
                        </div>
                        <strong>{d.price}</strong>
                        <span className="ttp-add">
                          {k > 0 && <><button type="button" aria-label={`One ${d.name} fewer`} onClick={() => drop(d.name)}>−</button><output>{k}</output></>}
                          <button type="button" aria-label={`Put ${d.name} on the table`} onClick={() => add(d.name)}>+</button>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
            <p className="tt-small">Prices in AED, including VAT. Bread, olives and pickled lemon come to every table. Every dish can be made without nuts, and there is a separate fryer for gluten-free cooking.</p>
          </div>
          <aside className="ttp-side" aria-label="Your table">
            <div className="ttp-side-top">
              <h2>Your table</h2>
              <div className="ttp-guests" role="group" aria-label="Guests">
                <button type="button" aria-label="One guest fewer" onClick={() => guests(t.guests - 1)}>−</button>
                <output>{t.guests} {t.guests === 1 ? "guest" : "guests"}</output>
                <button type="button" aria-label="One guest more" onClick={() => guests(t.guests + 1)}>+</button>
              </div>
            </div>
            <Table t={t} take={take} />
            <div className="ttp-sum" aria-live="polite">
              <p>{say}{feeds > 0 && drinks < t.guests && ` ${drinks ? `${t.guests - drinks} still without a drink.` : "No drinks yet."}`}</p>
              <p className="ttp-total"><strong>{aed(total)}</strong>{total > 0 && t.guests > 1 && <span>{aed(total / t.guests)} each</span>}</p>
              <Link className="tt-btn tt-btn-wide" href="/showcase/the-tide-table/#book">{t.dishes.length ? "Book this table" : "Book a table"}</Link>
              {t.dishes.length > 0 && <button type="button" className="tt-text-btn" onClick={() => setT((x) => ({ ...x, dishes: [] }))}>Clear the table</button>}
            </div>
          </aside>
        </div>
        <ul className="ttp-strip" aria-hidden>{DETAILS.map((d) => <li key={d}><Img src={d} alt="" sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} /></li>)}</ul>
      </main>
      <Footer />
      <div className="ttp-bar"><span>{t.dishes.length ? `${t.dishes.length} on the table` : "Your table is empty"}<strong>{aed(total)}</strong></span><Link className="tt-btn" href="/showcase/the-tide-table/#book">Book</Link></div>
    </div>
  );
}
