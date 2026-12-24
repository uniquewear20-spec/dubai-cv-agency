"use client";

// A House of Sadu product page. The woven band runs down between the pictures and the choices and is woven as you
// read. An abaya's length is chosen on a drawing: measure shoulder to floor, and the hem moves to where it will fall.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LENGTHS, PRODUCTS, SIZES, aed, lengthFor, type Product } from "@/lib/showcase/house-of-sadu";
import { MORE } from "@/lib/showcase/house-of-sadu-details";
import { useDubaiNow } from "../kit/dubai";
import { usePersist } from "../kit/hooks";
import { Img } from "../kit/Img";
import { Bag, Footer, Header, Notice, type Line } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

const href = (id: string) => `/showcase/house-of-sadu/${id}/`;

/** The abaya drawn to its length, with a ruler beside it. */
function Figure({ len }: { len: number }) {
  const y = (l: number) => 200 + (l - 52) * 8;
  const hem = y(len);
  return (
    <svg className="hsp-fig" viewBox="0 0 236 306" role="img" aria-label={`An abaya ${len} inches long, from the shoulder to the hem`}>
      <defs>
        <pattern id="hsp-weave" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" className="hs-w-a" />
          <path d="M0 10L2.5 6.5 5 10l2.5-3.5L10 10Z" className="hs-w-b" />
          <path d="M5 1l2.2 2.2L5 5.4 2.8 3.2Z" className="hs-w-c" />
        </pattern>
      </defs>
      <g className="hsp-rule">
        <path d={`M196 44V${y(62)}`} />
        {LENGTHS.map((l) => (
          <g key={l} className={l === len ? "is-on" : undefined}>
            <path d={`M190 ${y(l)}H202`} />
            <text x="210" y={y(l) + 4}>{l}</text>
          </g>
        ))}
      </g>
      <path className="hsp-body" d={`M72 46Q100 35 128 46L184 116L161 141L136 110L152 ${hem}Q100 ${hem + 9} 48 ${hem}L64 110L39 141L16 116Z`} />
      <path className="hsp-front" d={`M100 41V${hem + 4}`} />
      <path className="hsp-hem" d={`M48.5 ${hem - 4}Q100 ${hem + 5} 151.5 ${hem - 4}`} stroke="url(#hsp-weave)" />
    </svg>
  );
}

/** The band between the pictures and the choices, woven down the page as you scroll. */
function Ribbon() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--woven", String(Math.min(1, Math.max(0.12, (innerHeight * 0.82 - r.top) / r.height))));
    };
    const on = () => (raf ||= requestAnimationFrame(run));
    run();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);
  return <div className="hsp-ribbon" ref={ref} aria-hidden="true" />;
}

function Arrival() {
  const now = useDubaiNow();
  const left = now ? 14 * 60 - now.min : 0;
  return (
    <p className="hsp-arrival">
      {!now ? "Same day in Dubai if ordered by 14:00." : left > 0 ? `Order in the next ${left >= 60 ? `${Math.floor(left / 60)} h ` : ""}${left % 60} min and it is in Dubai today.` : "Order now and it is in Dubai tomorrow."} Free in the UAE over AED 500.
    </p>
  );
}

export default function SaduProduct({ id }: { id: string }) {
  const p = PRODUCTS.find((x) => x.id === id) as Product;
  const more = MORE[id];
  const abaya = p.kind === "abaya";
  const [lines, setLines] = usePersist<Line[]>("hs-bag", []);
  const [bag, setBag] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [size, setSize] = useState<string>("M");
  const [cm, setCm] = useState(142);
  const [len, setLen] = useState<number>(lengthFor(142));
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const add = (item: Product, size?: string, length?: number) => {
    const key = [item.id, size, length].filter(Boolean).join("|");
    setLines((ls) => (ls.some((x) => x.key === key) ? ls.map((x) => (x.key === key ? { ...x, qty: Math.min(5, x.qty + 1) } : x)) : [...ls, { id: item.id, size, length, key, qty: 1 }]));
    setBag(true);
  };
  const buy = () => (abaya ? add(p, size, len) : add(p));
  const pictures = [{ src: p.img, alt: p.alt, note: "" }, ...p.gallery.map((g) => ({ ...g, note: "" })), ...more.looks];
  const i = PRODUCTS.indexOf(p);
  const next = PRODUCTS[(i + 1) % PRODUCTS.length];

  return (
    <div className="hs hsp">
      <a href="#choose" className="hs-skip">Skip to the choices</a>
      <Header count={count} openBag={() => setBag(true)} />
      <Link className="hs-concept" href="/showcase/house-of-sadu/#faq">Concept website. House of Sadu is fictional.</Link>
      <StepAside tag=".hs-concept" />
      <main>
        <nav className="hsp-crumbs" aria-label="You are here">
          <Link href="/showcase/house-of-sadu/#shop">The collection</Link>
          <span aria-current="page">{p.name}</span>
        </nav>
        <div className="hsp-grid">
          <div className="hsp-pics" data-n={pictures.length}>
            {pictures.map((x, k) => (
              <figure key={x.src}>
                <Img src={x.src} alt={x.alt} eager={k === 0} sizes={k === 0 ? "(min-width: 1000px) 52vw, 100vw" : "(min-width: 1000px) 26vw, 50vw"} widths={k === 0 ? [800, 1200, 1600] : [480, 800]} />
                {x.note && <figcaption>{x.note}</figcaption>}
              </figure>
            ))}
          </div>
          <Ribbon />
          <div className="hsp-choose" id="choose">
            <h1>{p.name}</h1>
            <p className="hsp-price">{aed(p.price)}</p>
            <p className="hsp-colour">{p.colour}</p>
            <p className="hsp-line">{p.line}</p>
            {abaya && (
              <>
                <fieldset className="hs-opts">
                  <legend>Fit</legend>
                  {SIZES.map((s) => (
                    <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>
                  ))}
                </fieldset>
                <div className="hsp-length">
                  <Figure len={len} />
                  <div>
                    <label>
                      <span>Your shoulder to the floor, in the shoes you will wear</span>
                      <input type="range" min={125} max={165} value={cm} aria-valuetext={`${cm} centimetres`} onChange={(e) => { const v = Number(e.target.value); setCm(v); setLen(lengthFor(v)); }} />
                      <output>{cm} cm</output>
                    </label>
                    <p aria-live="polite">We would cut yours at <strong>{lengthFor(cm)} inches</strong>.</p>
                    <fieldset className="hs-opts">
                      <legend>Length, inches</legend>
                      {LENGTHS.map((l) => (
                        <button key={l} type="button" aria-pressed={len === l} onClick={() => setLen(l)}>{l}</button>
                      ))}
                    </fieldset>
                  </div>
                </div>
              </>
            )}
            <button type="button" className="hs-btn hs-btn-wide" onClick={buy}>Add to bag</button>
            <Arrival />
            <dl className="hs-p-facts">
              <div><dt>Fabric</dt><dd>{p.fabric}</dd></div>
              <div><dt>How it wears</dt><dd>{more.wear}</dd></div>
              <div><dt>Care</dt><dd>{more.care}</dd></div>
              <div><dt>Returns</dt><dd>Fourteen days, unworn, with its tags.</dd></div>
            </dl>
          </div>
        </div>
        <section className="hsp-story"><p>{more.story}</p></section>
        <section className="hsp-with" aria-labelledby="hsp-with-h">
          <h2 id="hsp-with-h">Wear it with</h2>
          <ul>
            {more.pairs.map((k) => PRODUCTS.find((x) => x.id === k)!).map((x) => (
              <li key={x.id}>
                <Link href={href(x.id)} className="hs-card">
                  <span className="hs-card-img"><Img src={x.img} alt={x.alt} sizes="(min-width: 800px) 30vw, 60vw" widths={[480, 800]} /></span>
                  <span className="hs-card-name">{x.name}</span>
                  <span className="hs-card-meta">{x.colour}<strong>{aed(x.price)}</strong></span>
                </Link>
                {x.kind === "accessory" && <button type="button" className="hs-text-btn" onClick={() => add(x)} aria-label={`Add ${x.name} to bag`}>Add to bag</button>}
              </li>
            ))}
          </ul>
        </section>
        <Link className="hsp-next" href={href(next.id)}>
          <span>Next in the collection</span>
          <strong>{next.name}</strong>
        </Link>
      </main>
      <Footer />
      <div className="hsp-buybar">
        <span>{p.name}<strong>{aed(p.price)}</strong></span>
        <button type="button" className="hs-btn" onClick={buy}>Add to bag</button>
      </div>
      <Bag open={bag} close={() => setBag(false)} lines={lines} setLines={setLines} onCheckout={(s) => { setBag(false); setNote(s); }} />
      <Notice text={note} close={() => setNote(null)} />
    </div>
  );
}
