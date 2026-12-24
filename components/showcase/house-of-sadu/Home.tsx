"use client";

// HOUSE OF SADU, a fictional abaya house. A working shop on one page: filter and sort the collection,
// open a product to choose its size and length, keep a bag that survives a reload, apply an offer,
// choose delivery and gift wrap. Checkout stops at a concept notice before any payment. The Sadu
// weave runs through the page as a woven band. Built by Zenith Dubai as a concept website.

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { aed, CRAFT, DETAIL_TEXT, DETAILS, FAQ, IMG, lengthFor, LENGTHS, PRODUCTS, SIZES, type Product } from "@/lib/showcase/house-of-sadu";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { Img } from "../kit/Img";
import { useDialog, usePersist } from "../kit/hooks";
import { Bag, Band, Footer, Header, Notice, Reveal, type Line } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

function Hero() {
  return (
    <section id="top" className="hs-hero" aria-label="House of Sadu">
      <Img src={IMG.hero} alt="Two women of different ages in black abayas with woven Sadu trims crossing a salt flat" eager sizes="100vw" widths={[800, 1200, 1600]} />
      <div className="hs-hero-copy">
        <h1>Woven at the hem</h1>
        <p>Abayas cut in Dubai and edged with Sadu, the Bedouin weave of the desert.</p>
        <a href="#shop" className="hs-btn hs-btn-light">
          Shop the collection
        </a>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="hs-story">
      <Reveal className="hs-story-in">
        <p className="hs-story-big">Sadu is the weave of the tents: geometric, hard-wearing, made on a ground loom by the women of the desert. We put a band of it on every abaya we make.</p>
        <p className="hs-story-small">Each band is woven by hand, a metre a day, then sewn to fabric cut one piece at a time in our atelier in Al Quoz.</p>
      </Reveal>
    </section>
  );
}

function Shop({ onOpen }: { onOpen: (p: Product) => void }) {
  const [filter, setFilter] = useState<"all" | "abaya" | "accessory">("all");
  const [sort, setSort] = useState<"featured" | "low" | "high">("featured");
  useEffect(() => {
    const on = (e: Event) => setFilter((e as CustomEvent<"accessory">).detail);
    addEventListener("hs:filter", on);
    return () => removeEventListener("hs:filter", on);
  }, []);
  const list = useMemo(() => {
    const l = PRODUCTS.filter((p) => filter === "all" || p.kind === filter);
    if (sort === "low") return [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [filter, sort]);
  return (
    <section id="shop" className="hs-shop" aria-labelledby="hs-shop-h">
      <div className="hs-shop-head">
        <h2 id="hs-shop-h">The collection</h2>
        <div className="hs-shop-tools">
          <div className="hs-filters" role="group" aria-label="Show">
            {(
              [
                ["all", "Everything"],
                ["abaya", "Abayas"],
                ["accessory", "Accessories"],
              ] as const
            ).map(([k, label]) => (
              <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
                {label}
              </button>
            ))}
          </div>
          <label className="hs-sort">
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
              <option value="featured">Featured</option>
              <option value="low">Price, low to high</option>
              <option value="high">Price, high to low</option>
            </select>
          </label>
        </div>
      </div>
      <ul className="hs-grid">
        {list.map((p) => (
          <li key={p.id} className={p.id === "sadu-trim" && filter !== "accessory" ? "is-feature" : undefined}>
            <Link className="hs-card" href={`/showcase/house-of-sadu/${p.id}/`}>
              <span className="hs-card-img">
                <Img src={p.img} alt={p.alt} sizes="(min-width: 1000px) 25vw, 50vw" widths={[480, 800]} />
                {p.isNew && <span className="hs-tag">New</span>}
              </span>
              <span className="hs-card-name">{p.name}</span>
              <span className="hs-card-meta">
                {p.colour}
                <strong>{aed(p.price)}</strong>
              </span>
            </Link>
            <button type="button" className="hs-quick" onClick={() => onOpen(p)} aria-label={`Quick view: ${p.name}`}>
              Quick view
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProductSheet({ product, close, add }: { product: Product | null; close: () => void; add: (l: Omit<Line, "key" | "qty">, qty: number) => void }) {
  const box = useDialog(product !== null, close);
  const [shown, setShown] = useState(0);
  const [size, setSize] = useState<string>("M");
  const [len, setLen] = useState<number>(56);
  const [qty, setQty] = useState(1);
  if (!product) return null;
  const pics = [{ src: product.img, alt: product.alt }, ...product.gallery];
  const pic = pics[Math.min(shown, pics.length - 1)];
  const abaya = product.kind === "abaya";
  return (
    <div className="hs-sheet" role="dialog" aria-modal="true" aria-labelledby="hs-p-h">
      <button type="button" className="hs-scrim" tabIndex={-1} aria-label="Close" onClick={close} />
      <div className="hs-sheet-box" ref={box}>
        <button type="button" className="hs-close" onClick={close} data-autofocus>
          Close
        </button>
        <div className="hs-p-gallery">
          <div className="hs-p-main">
            <Img key={pic.src} src={pic.src} alt={pic.alt} sizes="(min-width: 900px) 40vw, 100vw" widths={[480, 800, 1200]} className="hs-fade" />
          </div>
          {pics.length > 1 && (
            <div className="hs-p-thumbs" role="group" aria-label="Pictures">
              {pics.map((x, i) => (
                <button key={x.src} type="button" aria-pressed={i === shown} onClick={() => setShown(i)} aria-label={x.alt}>
                  <Img src={x.src} alt="" sizes="80px" widths={[240]} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="hs-p-info">
          <h2 id="hs-p-h">{product.name}</h2>
          <p className="hs-p-price">{aed(product.price)}</p>
          <p className="hs-p-colour">{product.colour}</p>
          <p>{product.line}</p>
          {abaya && (
            <>
              <fieldset className="hs-opts">
                <legend>Fit</legend>
                {SIZES.map((s) => (
                  <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>
                    {s}
                  </button>
                ))}
              </fieldset>
              <fieldset className="hs-opts">
                <legend>
                  Length, inches{" "}
                  <a href="#size" onClick={close}>
                    Find your length
                  </a>
                </legend>
                {LENGTHS.map((l) => (
                  <button key={l} type="button" aria-pressed={len === l} onClick={() => setLen(l)}>
                    {l}
                  </button>
                ))}
              </fieldset>
            </>
          )}
          <div className="hs-qty">
            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="One fewer">
              −
            </button>
            <output aria-live="polite">{qty}</output>
            <button type="button" onClick={() => setQty(Math.min(5, qty + 1))} aria-label="One more">
              +
            </button>
          </div>
          <button type="button" className="hs-btn hs-btn-wide" onClick={() => add(abaya ? { id: product.id, size, length: len } : { id: product.id }, qty)}>
            Add to bag, {aed(product.price * qty)}
          </button>
          <Link className="hs-p-full" href={`/showcase/house-of-sadu/${product.id}/`}>
            See the full page
          </Link>
          <dl className="hs-p-facts">
            <div>
              <dt>Fabric</dt>
              <dd>{product.fabric}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Free in the UAE over AED 500. Same day in Dubai if ordered by 14:00.</dd>
            </div>
            <div>
              <dt>Returns</dt>
              <dd>Fourteen days, unworn, with tags.</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

function Editorial() {
  return (
    <section className="hs-edit" aria-labelledby="hs-edit-h">
      <div className="hs-edit-img">
        <Img src={IMG.dunes} alt="A woman in the black Sadu Trim abaya walking through the dunes, the fabric lifting in the wind" sizes="(min-width: 900px) 42vw, 100vw" widths={[480, 800, 1200]} />
      </div>
      <Reveal className="hs-edit-copy">
        <p className="hs-kicker">The campaign</p>
        <h2 id="hs-edit-h">Salt and wind</h2>
        <p>Photographed on the salt flats and the dunes at the edge of the Empty Quarter, where the crepe catches every gust and the woven band holds the hem down.</p>
        <div className="hs-edit-plinth">
          <Img src={IMG.plinth} alt="The black Sadu Trim abaya on a sculpted plinth" sizes="(min-width: 900px) 18vw, 50vw" widths={[480, 800]} />
        </div>
      </Reveal>
    </section>
  );
}

function UpClose() {
  return (
    <section className="hs-close-up" aria-labelledby="hs-cu-h">
      <h2 id="hs-cu-h">Up close</h2>
      <ul>
        {DETAILS.map((src, i) => (
          <li key={src}>
            <Img src={src} alt={DETAIL_TEXT[i]} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
            <span>{DETAIL_TEXT[i]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Atelier() {
  return (
    <section id="atelier" className="hs-atelier" aria-labelledby="hs-at-h">
      <div className="hs-atelier-head">
        <h2 id="hs-at-h">From loom to fitting</h2>
        <p>Four pairs of hands, about three weeks, for each abaya.</p>
      </div>
      <ol>
        {CRAFT.map((c) => (
          <li key={c.t}>
            <div className="hs-at-img">
              <Img src={c.img} alt={c.alt} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
            </div>
            <h3>{c.t}</h3>
            <p>{c.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SizeGuide() {
  const [cm, setCm] = useState(140);
  const len = lengthFor(cm);
  return (
    <section id="size" className="hs-size" aria-labelledby="hs-size-h">
      <div className="hs-size-copy">
        <h2 id="hs-size-h">Find your length</h2>
        <p>Stand straight in the shoes you wear most. Measure from the top of your shoulder, beside the neck, down to the floor.</p>
        <label className="hs-range">
          <span>Shoulder to floor</span>
          <input type="range" min={125} max={165} step={1} value={cm} onChange={(e) => setCm(Number(e.target.value))} aria-valuetext={`${cm} centimetres`} />
          <output>{cm} cm</output>
        </label>
        <p className="hs-size-answer" aria-live="polite">
          Your length is <strong>{len} inches</strong>.
        </p>
      </div>
      <table className="hs-size-table">
        <caption>Fit, measured across the bust</caption>
        <thead>
          <tr>
            <th scope="col">Fit</th>
            <th scope="col">Bust, cm</th>
            <th scope="col">Usual size</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">S</th>
            <td>up to 92</td>
            <td>6 to 8</td>
          </tr>
          <tr>
            <th scope="row">M</th>
            <td>92 to 100</td>
            <td>10 to 12</td>
          </tr>
          <tr>
            <th scope="row">L</th>
            <td>100 to 110</td>
            <td>14 to 16</td>
          </tr>
          <tr>
            <th scope="row">XL</th>
            <td>110 to 122</td>
            <td>18 to 20</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "Appointment",
  message: "Preferred day and time",
  send: "Request an appointment",
  sending: "Sending…",
  sent: "Thank you. House of Sadu is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

function Boutique() {
  return (
    <section id="boutique" className="hs-boutique" aria-labelledby="hs-bq-h">
      <div className="hs-bq-img">
        <Img src={IMG.boutique} alt="The boutique: sand walls, rails of black, cream and rust garments, a low table and plants" sizes="100vw" widths={[800, 1200, 1600]} />
      </div>
      <div className="hs-bq-row">
        <div>
          <h2 id="hs-bq-h">The boutique</h2>
          <p>Sand walls, one long rail and a fitting room with daylight. Come in for a private fitting: we pin the length on you and hem it in three days.</p>
          <dl>
            <div>
              <dt>Where</dt>
              <dd>Warehouse 22, Alserkal Avenue, Al Quoz, Dubai</dd>
            </div>
            <div>
              <dt>Open</dt>
              <dd>Saturday to Thursday, 10:00 to 20:00</dd>
            </div>
            <div>
              <dt>Friday</dt>
              <dd>16:00 to 21:00</dd>
            </div>
          </dl>
        </div>
        <EnquiryForm site="house-of-sadu" lang="en" labels={LABELS} prefix="hs" interestOptions={["A private fitting", "A bridal appointment", "Something else"]} footnote={<span className="hs-small">Sent to Zenith Dubai, who designed this concept.</span>} />
      </div>
    </section>
  );
}

function Gifting() {
  return (
    <section className="hs-gifting" aria-labelledby="hs-gift-h">
      <div className="hs-gift-img">
        <Img src={IMG.packaging} alt="A black garment bag and a woven box holding rust pouches" sizes="(min-width: 900px) 45vw, 100vw" widths={[480, 800, 1200]} />
      </div>
      <Reveal className="hs-gift-copy">
        <h2 id="hs-gift-h">Delivered folded, never boxed flat</h2>
        <p>Every abaya travels in a black garment bag inside a woven box, so the band arrives without a crease. Add gift wrap in the bag and we tuck in a handwritten card.</p>
        <ul>
          <li>Free delivery in the UAE over AED 500</li>
          <li>Same day in Dubai when ordered by 14:00</li>
          <li>Three to five days to the GCC, duties included</li>
          <li>Returns within fourteen days</li>
        </ul>
      </Reveal>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="hs-faq" aria-labelledby="hs-faq-h">
      <h2 id="hs-faq-h">Questions</h2>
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

export default function SaduHome() {
  const [lines, setLines] = usePersist<Line[]>("hs-bag", []);
  const [product, setProduct] = useState<Product | null>(null);
  const [bag, setBag] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const add = (l: Omit<Line, "key" | "qty">, qty: number) => {
    const key = [l.id, l.size, l.length].filter(Boolean).join("|");
    setLines((ls) => (ls.some((x) => x.key === key) ? ls.map((x) => (x.key === key ? { ...x, qty: Math.min(5, x.qty + qty) } : x)) : [...ls, { ...l, key, qty }]));
    setProduct(null);
    setBag(true);
  };
  return (
    <div className="hs">
      <a href="#shop" className="hs-skip">
        Skip to the collection
      </a>
      <Header count={count} openBag={() => setBag(true)} />
      <a className="hs-concept" href="#faq">
        Concept website. House of Sadu is fictional.
      </a>
      <StepAside tag=".hs-concept" />
      <main>
        <Hero />
        <Band className="hs-band-full" />
        <Story />
        <Shop onOpen={setProduct} />
        <Editorial />
        <UpClose />
        <Band className="hs-band-full" />
        <Atelier />
        <SizeGuide />
        <Boutique />
        <Gifting />
        <Faq />
      </main>
      <Footer />
      <ProductSheet key={product?.id ?? "none"} product={product} close={() => setProduct(null)} add={add} />
      <Bag open={bag} close={() => setBag(false)} lines={lines} setLines={setLines} onCheckout={(s) => { setBag(false); setNote(s); }} />
      <Notice text={note} close={() => setNote(null)} />
    </div>
  );
}
