"use client";

// A LUMA GOLD product page. The piece goes on a balance: brass weights drop on the other pan until the beam is
// level, and the price is written out beside it the way the gold souk does, weight times the rate, then the work.

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { IMG, PIECES, SIZES, aed, type Piece } from "@/lib/showcase/luma-gold";
import { MORE, closer, ledger, weights } from "@/lib/showcase/luma-gold-details";
import { useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { useBag } from "../kit/useBag";
import { Bag, Footer, Header, Notice } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

const href = (id: string) => `/showcase/luma-gold/${id}/`;

function Balance({ piece }: { piece: Piece }) {
  const ref = useReveal<HTMLDivElement>("0px 0px -20% 0px");
  const ws = weights(piece.grams);
  const heavy = Math.max(...ws);
  // weights stand side by side on the right pan, tallest first
  const size = (w: number) => 9 + 15 * Math.sqrt(w / heavy);
  const width = ws.reduce((a, w) => a + size(w) + 2, -2);
  const at = ws.map((_, i) => -width / 2 + ws.slice(0, i).reduce((a, w) => a + size(w) + 2, 0));
  return (
    <div className="lgp-balance" ref={ref} style={{ "--n": ws.length } as CSSProperties}>
      <svg viewBox="0 0 440 250" role="img" aria-label={`The piece on a balance against ${piece.grams} grams of brass weights`}>
        <path className="lgp-post" d="M220 52V226M176 230H264M196 226H244" />
        <circle className="lgp-pivot" cx="220" cy="50" r="6" />
        <g className="lgp-beam">
          <path d="M72 50H368" />
          <g className="lgp-pan lgp-pan-l">
            <path d="M72 50 34 158M72 50l38 108" className="lgp-cord" />
            <path d="M26 158H118Q110 178 72 178T26 158Z" className="lgp-dish" />
            <circle cx="72" cy="140" r="17" className="lgp-gold" />
            <circle cx="72" cy="140" r="10" className="lgp-hole" />
          </g>
          <g className="lgp-pan lgp-pan-r">
            <path d="M368 50l-38 108M368 50l38 108" className="lgp-cord" />
            <path d="M322 158H414Q406 178 368 178T322 158Z" className="lgp-dish" />
            {ws.map((w, i) => {
              const s = size(w);
              return (
                <g key={i} className="lgp-w" style={{ "--i": i } as CSSProperties}>
                  <rect x={368 + at[i]} y={158 - s * 1.15} width={s} height={s * 1.15} rx="1.5" />
                  <rect x={368 + at[i] + s * 0.32} y={158 - s * 1.15 - 4} width={s * 0.36} height="4.5" rx="1.5" />
                </g>
              );
            })}
          </g>
        </g>
      </svg>
      <p><strong>{piece.grams} g</strong> of {piece.karat} gold</p>
    </div>
  );
}

export default function LumaProduct({ id }: { id: string }) {
  const p = PIECES.find((x) => x.id === id) as Piece;
  const m = MORE[id];
  const l = ledger(p);
  const bag = useBag("lg-bag");
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [size, setSize] = useState<number>(54);
  const [letters, setLetters] = useState("");
  const add = (x: Piece, own = false) => {
    const opts = [own && m.size ? `size ${size}` : "", own && letters ? `"${letters}"` : ""].filter(Boolean);
    bag.add({ key: [x.id, ...opts].join("|"), id: x.id, name: x.name, note: [`${x.karat}, ${x.grams} g`, ...opts].join(", "), img: x.img, unit: x.price });
    setOpen(true);
  };
  const next = PIECES[(PIECES.indexOf(p) + 1) % PIECES.length];
  return (
    <div className="lg lgp">
      <a href="#choose" className="lg-skip">Skip to the choices</a>
      <Header count={bag.count} openBag={() => setOpen(true)} />
      <Link className="lg-concept" href="/showcase/luma-gold/#faq">Concept website. LUMA GOLD is fictional.</Link>
      <StepAside tag=".lg-concept" />
      <main>
        <section className="lgp-top">
          <div className="lgp-pic"><Img src={p.img} alt={p.alt} eager sizes="(min-width: 1000px) 56vw, 100vw" widths={[800, 1200, 1600]} /></div>
          <div className="lgp-choose" id="choose">
            <nav aria-label="You are here"><Link href="/showcase/luma-gold/#collection">The collection</Link></nav>
            <h1>{p.name}</h1>
            <p className="lgp-line">{p.line}</p>
            {m.size && (
              <fieldset className="lgp-sizes">
                <legend>Ring size, inside in millimetres</legend>
                <div>{SIZES.map((s) => <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>)}</div>
              </fieldset>
            )}
            {m.letters && (
              <div className="lgp-letters">
                <svg viewBox="0 0 160 120" aria-hidden="true">
                  <defs><radialGradient id="lgp-face" cx=".38" cy=".3" r=".9"><stop offset="0" stopColor="#f6dd97" /><stop offset=".55" stopColor="#cda355" /><stop offset="1" stopColor="#8c671f" /></radialGradient></defs>
                  <ellipse cx="80" cy="60" rx="72" ry="52" fill="url(#lgp-face)" />
                  <text x="80" y="79" textAnchor="middle">{letters || "ABC"}</text>
                </svg>
                <label><span>Up to three letters, cut by hand</span><input value={letters} maxLength={3} autoComplete="off" onChange={(e) => setLetters(e.target.value.replace(/[^\p{L}]/gu, "").toUpperCase())} /></label>
              </div>
            )}
            <button type="button" className="lg-btn lg-btn-wide" onClick={() => add(p, true)}>Add to bag, {aed(p.price)}</button>
            <p className="lgp-wear">{m.wear}</p>
          </div>
        </section>
        <section className="lgp-price" aria-labelledby="lgp-price-h">
          <Balance piece={p} />
          <div>
            <h2 id="lgp-price-h">What you pay for</h2>
            <dl className="lgp-ledger">
              <div><dt>Gold, {p.grams} g at {aed(l.rate)} a gram</dt><dd>{aed(l.gold)}</dd></div>
              <div><dt>{m.rest}</dt><dd>{aed(l.rest)}</dd></div>
              <div className="is-sum"><dt>{p.name}</dt><dd>{aed(p.price)}</dd></div>
            </dl>
            <p className="lg-small">The rate is an example for this concept, not a live price. Every piece is stamped with its karat and comes with a certificate of its weight.</p>
          </div>
        </section>
        <section className="lgp-close">
          <div><Img src={closer(p)} alt={`${p.name}, close up`} sizes="(min-width: 900px) 50vw, 100vw" widths={[480, 800, 1200]} /></div>
          <p>{m.story}</p>
        </section>
        <section className="lgp-with" aria-labelledby="lgp-with-h">
          <h2 id="lgp-with-h">Goes with</h2>
          <ul className="lg-grid">
            {m.pairs.map((k) => PIECES.find((x) => x.id === k)!).map((x) => (
              <li key={x.id}>
                <Link href={href(x.id)} className="lg-card">
                  <span className="lg-card-img"><Img src={x.img} alt={x.alt} sizes="(min-width: 1000px) 25vw, 60vw" widths={[480, 800]} /></span>
                  <span className="lg-card-name">{x.name}</span>
                  <span className="lg-card-meta">{x.karat}, {x.grams} g<strong>{aed(x.price)}</strong></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="lgp-box">
          <Img src={IMG.box} alt="A green velvet box open on a gold ring" sizes="100vw" widths={[800, 1200, 1600]} />
          <div>
            <h2>In its green box</h2>
            <p>With the certificate, a cloth and a card you can write on. Rings can be resized once within a year, free of charge.</p>
            <Link href="/showcase/luma-gold/#boutique" className="lg-btn lg-btn-line">Try it on in the boutique</Link>
          </div>
        </section>
        <Link className="lgp-next" href={href(next.id)}><span>Next piece</span><strong>{next.name}</strong></Link>
      </main>
      <Footer />
      <div className="lgp-buybar"><span>{p.name}<strong>{aed(p.price)}</strong></span><button type="button" className="lg-btn" onClick={() => add(p, true)}>Add to bag</button></div>
      <Bag open={open} close={() => setOpen(false)} bag={bag} onCheckout={(s) => { setOpen(false); setNote(s); }} />
      <Notice note={note} close={() => setNote(null)} />
    </div>
  );
}
