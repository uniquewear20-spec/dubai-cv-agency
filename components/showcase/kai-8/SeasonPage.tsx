"use client";

// KAI 8, the season: the wall of wooden plaques every sushi counter has, one for each fish. Choose a month and the
// plaques in season turn to show their names; the others turn their backs. Below it, that month's evening in print.

import Link from "next/link";
import { useCallback, useState, type CSSProperties } from "react";
import { IMG, PRICE, SEQUENCE, SITTINGS, aed } from "@/lib/showcase/kai-8";
import { FISH, MONTHS, evening, inSeason, type Fish } from "@/lib/showcase/kai-8-season";
import { useDubaiNow } from "../kit/dubai";
import { Img } from "../kit/Img";
import { Bar, Footer, Sheet } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

const Brush = ({ f }: { f: Pick<Fish, "id" | "chars"> }) => (
  <svg viewBox={`-50 0 100 ${f.chars * 100}`} aria-hidden>
    <use href={`/showcase/kai-8/fish.svg#${f.id}`} x="-50" width="100" height={f.chars * 100} />
  </svg>
);

export default function SeasonPage() {
  const now = useDubaiNow();
  const today = now ? Number(now.key.slice(5, 7)) : 12;
  const [own, setMonth] = useState<number | null>(null);
  const month = own ?? today;
  const here = inSeason(month);
  const [pick, setPick] = useState<string | null>(null);
  const fish = here.find((f) => f.id === pick) ?? here[0];
  const [menu, setMenu] = useState(false);
  const close = useCallback(() => setMenu(false), []);
  const go = (m: number) => setMonth(((m - 1 + 12) % 12) + 1);
  return (
    <div className="k8 k8p" id="top">
      <a href="#evening" className="k8-skip">Skip to the menu</a>
      <Bar onMenu={() => setMenu(true)} />
      <Sheet open={menu} close={close} />
      <Link className="k8-concept" href="/showcase/kai-8/#faq">Concept website. KAI 8 is fictional.</Link>
      <StepAside tag=".k8-concept" />
      <main>
        <section className="k8p-wall" aria-labelledby="k8p-h">
          <div className="k8p-head">
            <h1 id="k8p-h">What the month brings</h1>
            <p>Seventeen fish hang on the wall by the door. When one is in season, its plaque turns to face you.</p>
          </div>
          <div className="k8p-months" role="group" aria-label="Month">
            <button type="button" className="k8p-step" aria-label="The month before" onClick={() => go(month - 1)}>‹</button>
            {MONTHS.map((m, i) => (
              <button key={m} type="button" aria-pressed={month === i + 1} onClick={() => setMonth(i + 1)}>
                <span>{m.slice(0, 3)}</span>
                {now && today === i + 1 && <i>now</i>}
              </button>
            ))}
            <button type="button" className="k8p-step" aria-label="The month after" onClick={() => go(month + 1)}>›</button>
          </div>
          <ul className="k8p-plaques">
            {FISH.map((f, i) => {
              const on = f.months.includes(month);
              return (
                <li key={f.id} className={on ? "is-on" : ""} style={{ "--i": i } as CSSProperties}>
                  <button type="button" disabled={!on} aria-pressed={on && fish.id === f.id} aria-label={on ? `${f.name}, ${f.word}` : `${f.name}, not in season`} onClick={() => setPick(f.id)}>
                    <span className="k8p-face"><Brush f={f} /><em>{f.word}</em></span>
                    <span className="k8p-back" />
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="k8p-fish" aria-live="polite" key={fish.id}>
            <h2>{fish.name}<span>{fish.word}</span></h2>
            <p>{fish.line}</p>
            {fish.sign && <p className="k8-quiet">{fish.sign}</p>}
          </div>
        </section>
        <section className="k8p-evening" id="evening" aria-labelledby="k8p-e-h">
          <div className="k8p-evening-side">
            <div className="k8p-photo"><Img src={IMG.otoro} alt="A piece of otoro nigiri on a black ceramic plate" sizes="(min-width: 900px) 38vw, 100vw" widths={[800, 1200]} /></div>
            <dl>
              <div><dt>Omakase, ten courses</dt><dd>{aed(PRICE.omakase)}</dd></div>
              <div><dt>Tea pairing, four cups</dt><dd>{aed(PRICE.pairing)}</dd></div>
              <div><dt>Sittings</dt><dd>{SITTINGS.join(" and ")}, not Mondays</dd></div>
            </dl>
            <p className="k8-quiet">The chef buys in the morning, so the evening can still change. Tell us about shellfish, gluten or pregnancy 48 hours before.</p>
            <Link className="k8-btn" href="/showcase/kai-8/#seats">Choose a seat</Link>
          </div>
          <div className="k8p-menu">
            <h2 id="k8p-e-h">An evening in {MONTHS[month - 1]}</h2>
            <ol>
              {evening(month).map((c, i) => (
                <li key={c.word + i} className={c.season ? "is-season" : ""}>
                  <span>{c.word}</span>
                  <div><strong>{c.name}</strong><p>{c.what}</p></div>
                </li>
              ))}
            </ol>
            <p className="k8p-key">The red mark is this month&apos;s fish. The rest is there all year.</p>
          </div>
        </section>
        <ul className="k8p-strip" aria-label="From the sequence">
          {SEQUENCE.filter((s) => !s.pause).slice(0, 6).map((s) => <li key={s.word}><Img src={s.img} alt={s.alt} sizes="(min-width: 900px) 17vw, 40vw" widths={[480, 800]} /></li>)}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
