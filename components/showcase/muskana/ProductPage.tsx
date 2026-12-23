"use client";

// A MUSKANA product page, in English and Arabic. A scent is shown as it is worn: a trail of smoke drawn to its
// strength, from the first minute to the next morning. Then the thing the house is about, a second one to layer it with.

import Link from "next/link";
import { useId, useState } from "react";
import { FREE_DELIVERY, PRODUCTS, aed, type Product } from "@/lib/showcase/muskana";
import { MORE, TX, type More } from "@/lib/showcase/muskana-details";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { Shell } from "./Chrome";
import { useMuskana } from "./state";

const href = (id: string) => `/showcase/muskana/${id}/`;

function Trail({ more, label }: { more: More; label: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { lang } = useMuskana();
  const v = lang === "ar" ? [...(more.loud ?? [])].reverse() : (more.loud ?? []);
  const xs = [125, 375, 625, 875];
  const top = (k: number) => 170 - v[k] * 140;
  const line = `M0 168C50 168 70 ${top(0)} ${xs[0]} ${top(0)}${[1, 2, 3].map((k) => `C${xs[k] - 125} ${top(k - 1)} ${xs[k] - 125} ${top(k)} ${xs[k]} ${top(k)}`).join("")}C940 ${top(3)} 960 168 1000 168`;
  return (
    <div className="mup-trail" role="img" aria-label={label}>
      {/* The haze is drawn once and kept as its own layer, so revealing it from left to right costs nothing. */}
      <svg className="mup-haze" viewBox="0 0 1000 190" preserveAspectRatio="none" aria-hidden><defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8cf8f" stopOpacity=".62" /><stop offset="1" stopColor="#c9a14a" stopOpacity="0" /></linearGradient>
        <filter id={`${id}f`} x="-5%" y="-30%" width="110%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".006 .03" numOctaves="3" seed="4" /><feDisplacementMap in="SourceGraphic" scale="38" /><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
      <path d={`${line}V190H0Z`} fill={`url(#${id})`} filter={`url(#${id}f)`} /></svg>
      <svg viewBox="0 0 1000 190" preserveAspectRatio="none" aria-hidden><path d={line} className="mup-line" /></svg>
    </div>
  );
}

function Moments({ p }: { p: Product }) {
  const { lang } = useMuskana();
  const m = MORE[p.id], tx = TX[lang];
  const ref = useReveal<HTMLDivElement>();
  const timed = m.kind === "skin" || m.kind === "coal";
  const when = m.kind === "coal" ? tx.when.coal : tx.when.skin;
  return (
    <section className={`mup-moments is-${m.kind}`} aria-labelledby="mup-m-h">
      <h2 id="mup-m-h">{tx[m.kind]}</h2>
      <div ref={ref} className="mup-reveal">
        {timed && <Trail more={m} label={tx.chart} />}
        <ol>
          {m.moments.map((x, i) => (
            <li key={x.en}>
              {timed ? <span>{when[i]}</span> : m.kind === "steps" ? <span>{i + 1}</span> : null}
              <p>{x[lang]}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="mup-tip">{m.tip[lang]}</p>
    </section>
  );
}

function Body({ p }: { p: Product }) {
  const { lang, setBag, open } = useMuskana();
  const tx = TX[lang], m = MORE[p.id];
  const [second, setSecond] = useState(m.pairs[0]);
  const other = PRODUCTS.find((x) => x.id === second)!;
  const add = (...ids: string[]) => {
    setBag((b) => ids.reduce((acc, id) => (acc.some((l) => l.id === id) ? acc.map((l) => (l.id === id ? { ...l, qty: Math.min(9, l.qty + 1) } : l)) : [...acc, { id, qty: 1 }]), b));
    open("bag");
  };
  const next = PRODUCTS[(PRODUCTS.indexOf(p) + 1) % PRODUCTS.length];
  const scent = m.kind === "skin" || m.kind === "coal";
  return (
    <>
      <section className="mup-top">
        <div className="mup-pic"><Img src={p.img} alt={p.name[lang]} eager sizes="(min-width: 900px) 54vw, 100vw" widths={[800, 1200, 1600]} /></div>
        <div className="mup-info">
          <Link href="/showcase/muskana/#shop" className="mup-back">{tx.back}</Link>
          <h1>{p.name[lang]}</h1>
          <p className="mup-kind">{p.kind[lang]}{p.size !== "—" && (lang === "ar" ? `، ${p.size.replace(/ ml/, " مل").replace(/ pieces/, " قطع").replace(/ g\b/, " غ")}` : `, ${p.size}`)}</p>
          <p className="mup-about">{m.about[lang]}</p>
          <p className="mup-price">{aed(p.price, lang)}</p>
          <button type="button" className="mu-btn mu-btn-sun" onClick={() => add(p.id)}>{tx.add}</button>
          <p className="mup-free">{tx.free(aed(FREE_DELIVERY, lang))}</p>
        </div>
      </section>
      <Moments p={p} />
      <section className="mup-pair" aria-labelledby="mup-p-h">
        <div className="mup-rings" aria-hidden="true">
          <span><Img src={p.img} alt="" sizes="(min-width: 900px) 26vw, 56vw" widths={[480, 800]} /></span>
          <span key={other.id}><Img src={other.img} alt="" sizes="(min-width: 900px) 26vw, 56vw" widths={[480, 800]} /></span>
        </div>
        <div>
          <h2 id="mup-p-h">{scent ? tx.layer : tx.goes}</h2>
          <div className="mup-choices" role="group" aria-labelledby="mup-p-h">
            {m.pairs.map((k) => PRODUCTS.find((x) => x.id === k)!).map((x) => (
              <button key={x.id} type="button" aria-pressed={second === x.id} onClick={() => setSecond(x.id)}><strong>{x.name[lang]}</strong><span>{aed(x.price, lang)}</span></button>
            ))}
          </div>
          <button type="button" className="mu-btn mu-btn-sun" onClick={() => add(p.id, other.id)}>{tx.both(aed(p.price + other.price, lang))}</button>
        </div>
      </section>
      <Link href={href(next.id)} className="mup-next">
        <span>{tx.next}</span>
        <strong>{next.name[lang]}</strong>
      </Link>
      <div className="mup-buybar"><span>{p.name[lang]}<strong>{aed(p.price, lang)}</strong></span><button type="button" className="mu-btn mu-btn-sun" onClick={() => add(p.id)}>{tx.add}</button></div>
    </>
  );
}

export default function MuskanaProduct({ id }: { id: string }) {
  return <Shell><Body p={PRODUCTS.find((x) => x.id === id)!} /></Shell>;
}
