"use client";

// LUMA GOLD, a fictional fine-jewellery house. Deep green like the inside of its boxes, gold for
// what you choose. Its working parts: a collection with filters and product sheets, a bag, and a ring
// builder that draws the ring as you choose form, gold, stone, size and engraving, and prices it the
// souk way (weight x rate + making + stone). Checkout stops at a concept notice. A Zenith Dubai concept.

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useDialog, useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { useBag } from "../kit/useBag";
import { ATELIER, CATS, CRAFT, DETAILS, FAQ, FORMS, GOLDS, IMG, PIECES, RATES, SIZES, STONES, aed, priceRing, type Build, type Piece } from "@/lib/showcase/luma-gold";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`lg-rv ${className}`}>
      {children}
    </div>
  );
}

function Logo() {
  return (
    <span className="lg-logo">
      <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden>
        <circle cx="16" cy="18" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="16" cy="6.5" r="4" className="lg-logo-pearl" />
      </svg>
      LUMA
    </span>
  );
}

const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0`;

/** The ring, drawn from the choices: band, setting, stone and engraving. */
function RingArt({ b }: { b: Build }) {
  const g = GOLDS.find((x) => x.id === b.gold)!;
  const top = b.form === "dune" ? 12 : 5;
  const stoneY = b.form === "crown" ? 112 : 120;
  return (
    <svg viewBox="0 0 400 300" className="lg-ring" role="img" aria-label={`${FORMS.find((f) => f.id === b.form)!.name} ring in ${g.name.toLowerCase()} gold${b.stone !== "none" && b.form !== "signet" ? ` with a ${STONES.find((s) => s.id === b.stone)!.name.toLowerCase()}` : ""}${b.engraving ? `, engraved ${b.engraving}` : ""}`}>
      <defs>
        <linearGradient id="lg-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={g.fill[0]} />
          <stop offset="0.5" stopColor={g.fill[1]} />
          <stop offset="1" stopColor={g.fill[2]} />
        </linearGradient>
        <radialGradient id="lg-p" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset="0.55" stopColor="#ebe3d4" />
          <stop offset="1" stopColor="#a99d88" />
        </radialGradient>
        <path id="lg-arc" d="M120 222 A 82 44 0 0 0 280 222" />
      </defs>
      <ellipse cx="200" cy="262" rx="120" ry="14" className="lg-ring-shadow" />
      <path d={`${ell(200, 190, 124, 76)}${ell(200, 190 + top, 108, 62 - top / 2)}`} fillRule="evenodd" fill="url(#lg-g)" />
      <path d={ell(200, 190, 124, 76)} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      {b.form === "signet" && (
        <>
          <ellipse cx="200" cy="118" rx="64" ry="32" fill="url(#lg-g)" />
          <ellipse cx="200" cy="116" rx="54" ry="24" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="2" />
          {b.engraving && (
            <text x="200" y="124" textAnchor="middle" className="lg-engrave-face">
              {b.engraving}
            </text>
          )}
        </>
      )}
      {b.form === "crown" &&
        [-34, -12, 12, 34].map((dx) => <ellipse key={dx} cx={200 + dx} cy={128 - Math.abs(dx) * 0.2} rx="13" ry="24" transform={`rotate(${dx * 0.9} ${200 + dx} 128)`} fill="url(#lg-g)" />)}
      {b.form !== "signet" && b.stone === "pearl" && <circle cx="200" cy={stoneY} r="24" fill="url(#lg-p)" />}
      {b.form !== "signet" && b.stone === "diamond" && (
        <g className="lg-diamond">
          <polygon points={`176,${stoneY - 6} 188,${stoneY - 22} 212,${stoneY - 22} 224,${stoneY - 6} 200,${stoneY + 22}`} />
          <path d={`M176 ${stoneY - 6}h48M188 ${stoneY - 22}l12 16 12-16M200 ${stoneY - 6}v28`} />
        </g>
      )}
      {b.form !== "signet" && b.engraving && (
        <text className="lg-engrave">
          <textPath href="#lg-arc" startOffset="50%" textAnchor="middle">
            {b.engraving}
          </textPath>
        </text>
      )}
    </svg>
  );
}

function Builder({ onAdd }: { onAdd: (b: Build, total: number) => void }) {
  const [b, setB] = useState<Build>({ form: "dune", gold: "y22", stone: "pearl", size: 54, engraving: "" });
  const p = priceRing(b);
  const set = (k: Partial<Build>) => setB((x) => ({ ...x, ...k, ...(k.form === "signet" ? { stone: "none" as const } : {}) }));
  return (
    <section id="builder" className="lg-builder" aria-labelledby="lg-b-h">
      <div className="lg-builder-stage">
        <RingArt b={b} />
        <p className="lg-builder-cap">Drawn as you choose. Each ring is made to order in four weeks.</p>
      </div>
      <div className="lg-builder-panel">
        <h2 id="lg-b-h">Build a ring</h2>
        <fieldset>
          <legend>Form</legend>
          <div className="lg-choices">
            {FORMS.map((f) => (
              <button key={f.id} type="button" aria-pressed={b.form === f.id} onClick={() => set({ form: f.id })}>
                <strong>{f.name}</strong>
                <span>{f.note}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Gold</legend>
          <div className="lg-swatches">
            {GOLDS.map((g) => (
              <button key={g.id} type="button" aria-pressed={b.gold === g.id} onClick={() => set({ gold: g.id })} aria-label={g.name}>
                <span style={{ background: `linear-gradient(135deg, ${g.fill[0]}, ${g.fill[1]} 55%, ${g.fill[2]})` }} />
                {g.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset disabled={b.form === "signet"}>
          <legend>Stone {b.form === "signet" && <em>a signet carries an engraving instead</em>}</legend>
          <div className="lg-pills">
            {STONES.map((s) => (
              <button key={s.id} type="button" aria-pressed={b.stone === s.id} onClick={() => set({ stone: s.id })}>
                {s.name}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="lg-row2">
          <label>
            <span>Size (EU)</span>
            <select value={b.size} onChange={(e) => set({ size: Number(e.target.value) })}>
              {SIZES.map((s) => (
                <option key={s} value={s}>
                  {s}, {(s / Math.PI).toFixed(1)} mm across
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Engraving, up to 12 letters</span>
            <input value={b.engraving} maxLength={12} onChange={(e) => set({ engraving: e.target.value })} placeholder="Free" />
          </label>
        </div>
        <dl className="lg-price">
          <div>
            <dt>
              Gold, {p.grams} g at {aed(p.g.rate)} a gram
            </dt>
            <dd>{aed(p.gold)}</dd>
          </div>
          <div>
            <dt>Making</dt>
            <dd>{aed(p.making)}</dd>
          </div>
          {p.stone > 0 && (
            <div>
              <dt>{p.s.name}</dt>
              <dd>{aed(p.stone)}</dd>
            </div>
          )}
          <div className="lg-price-total">
            <dt>Your ring</dt>
            <dd>{aed(p.total)}</dd>
          </div>
        </dl>
        <button type="button" className="lg-btn lg-btn-wide" onClick={() => onAdd(b, p.total)}>
          Add this ring to the bag
        </button>
        <p className="lg-small">Rates are examples for this concept, not live prices.</p>
      </div>
    </section>
  );
}

function PieceSheet({ piece, close, add }: { piece: Piece | null; close: () => void; add: (p: Piece) => void }) {
  const box = useDialog(piece !== null, close);
  if (!piece) return null;
  return (
    <div className="lg-layer" role="dialog" aria-modal="true" aria-labelledby="lg-p-h">
      <button type="button" className="lg-scrim" tabIndex={-1} aria-label="Close" onClick={close} />
      <div className="lg-sheet" ref={box}>
        <button type="button" className="lg-close" onClick={close} data-autofocus>
          Close
        </button>
        <div className="lg-sheet-imgs">
          <div className="lg-sheet-main">
            <Img src={piece.img} alt={piece.alt} sizes="(min-width: 900px) 36vw, 100vw" widths={[480, 800, 1200]} />
          </div>
          {piece.detail && (
            <div className="lg-sheet-detail">
              <Img src={piece.detail} alt="Close-up of the gold" sizes="(min-width: 900px) 16vw, 40vw" widths={[480]} />
            </div>
          )}
        </div>
        <div className="lg-sheet-info">
          <h2 id="lg-p-h">{piece.name}</h2>
          <p className="lg-sheet-price">{aed(piece.price)}</p>
          <p>{piece.line}</p>
          <dl>
            <div>
              <dt>Gold</dt>
              <dd>{piece.karat}</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd>{piece.grams} g</dd>
            </div>
            <div>
              <dt>Comes with</dt>
              <dd>A certificate of weight and karat, in a green velvet box</dd>
            </div>
          </dl>
          <button type="button" className="lg-btn lg-btn-wide" onClick={() => add(piece)}>
            Add to bag
          </button>
        </div>
      </div>
    </div>
  );
}

function Bag({ open, close, bag, onCheckout }: { open: boolean; close: () => void; bag: ReturnType<typeof useBag>; onCheckout: (s: string) => void }) {
  const box = useDialog(open, close);
  const [insured, setInsured] = useState(true);
  if (!open) return null;
  const delivery = bag.lines.length ? (insured ? 60 : 0) : 0;
  const total = bag.subtotal + delivery;
  return (
    <div className="lg-layer" role="dialog" aria-modal="true" aria-labelledby="lg-bag-h">
      <button type="button" className="lg-scrim" tabIndex={-1} aria-label="Close" onClick={close} />
      <div className="lg-bag" ref={box}>
        <div className="lg-bag-top">
          <h2 id="lg-bag-h">Your bag</h2>
          <button type="button" className="lg-close lg-close-static" onClick={close} data-autofocus>
            Close
          </button>
        </div>
        {bag.lines.length === 0 ? (
          <p className="lg-bag-empty">Nothing here yet.</p>
        ) : (
          <>
            <ul className="lg-lines">
              {bag.lines.map((l) => (
                <li key={l.key}>
                  <span className="lg-line-img">
                    <Img src={l.img} alt="" sizes="64px" widths={[240]} />
                  </span>
                  <span className="lg-line-text">
                    <strong>{l.name}</strong>
                    {l.note && <span>{l.note}</span>}
                    <span className="lg-line-qty">
                      <button type="button" aria-label="One fewer" onClick={() => bag.setQty(l.key, l.qty - 1)}>
                        −
                      </button>
                      {l.qty}
                      <button type="button" aria-label="One more" onClick={() => bag.setQty(l.key, l.qty + 1)}>
                        +
                      </button>
                      <button type="button" className="lg-text-btn" onClick={() => bag.remove(l.key)}>
                        Remove
                      </button>
                    </span>
                  </span>
                  <span>{aed(l.unit * l.qty)}</span>
                </li>
              ))}
            </ul>
            <label className="lg-check">
              <input type="checkbox" checked={insured} onChange={(e) => setInsured(e.target.checked)} />
              <span>Insured courier in the UAE, signed for, {aed(60)}. Untick to collect from the boutique.</span>
            </label>
            <dl className="lg-totals">
              <div>
                <dt>Pieces</dt>
                <dd>{aed(bag.subtotal)}</dd>
              </div>
              <div>
                <dt>{insured ? "Insured courier" : "Collect in the boutique"}</dt>
                <dd>{delivery ? aed(delivery) : "Free"}</dd>
              </div>
              <div className="lg-totals-all">
                <dt>Total</dt>
                <dd>{aed(total)}</dd>
              </div>
            </dl>
            <button type="button" className="lg-btn lg-btn-wide" onClick={() => onCheckout(`${bag.count} piece${bag.count > 1 ? "s" : ""}, ${aed(total)}.`)}>
              Continue to payment
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const LABELS: EnquiryLabels = {
  name: "Your name",
  email: "Email",
  interest: "Appointment",
  message: "What you have in mind",
  send: "Request an appointment",
  sending: "Sending…",
  sent: "Thank you. LUMA GOLD is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

export default function LumaGoldHome() {
  const bag = useBag("lg-bag");
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>("all");
  const [piece, setPiece] = useState<Piece | null>(null);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const noticeBox = useDialog(note !== null, () => setNote(null));
  const list = useMemo(() => PIECES.filter((p) => cat === "all" || p.cat === cat), [cat]);
  const addPiece = (p: Piece) => {
    bag.add({ key: p.id, id: p.id, name: p.name, note: `${p.karat}, ${p.grams} g`, img: p.img, unit: p.price });
    setPiece(null);
    setOpen(true);
  };
  const addRing = (b: Build, total: number) => {
    const f = FORMS.find((x) => x.id === b.form)!;
    const g = GOLDS.find((x) => x.id === b.gold)!;
    const key = `ring-${b.form}-${b.gold}-${b.stone}-${b.size}-${b.engraving}`;
    bag.add({ key, id: "ring", name: `${f.name} ring, built`, note: `${g.name}, ${STONES.find((s) => s.id === b.stone)!.name.toLowerCase()}, size ${b.size}${b.engraving ? `, "${b.engraving}"` : ""}`, img: IMG.plinth, unit: total });
    setOpen(true);
  };
  return (
    <div className="lg">
      <a href="#collection" className="lg-skip">
        Skip to the collection
      </a>
      <header className="lg-bar">
        <a href="#top" aria-label="LUMA GOLD, back to the top">
          <Logo />
        </a>
        <nav aria-label="Shop">
          <a href="#collection">Collection</a>
          <a href="#builder">Build a ring</a>
          <a href="#atelier">Atelier</a>
          <a href="#boutique">Boutique</a>
        </nav>
        <button type="button" className="lg-bag-btn" onClick={() => setOpen(true)} aria-label={`Bag, ${bag.count} pieces`}>
          Bag <span>{bag.count}</span>
        </button>
      </header>
      <a className="lg-concept" href="#faq">
        Concept website. LUMA GOLD is fictional.
      </a>
      <main>
        <section id="top" className="lg-hero" aria-label="LUMA GOLD">
          <Img src={IMG.hero} alt="A sculptural 22k gold ring holding a pearl, resting on ripples of sand in warm light" eager sizes="100vw" widths={[800, 1200, 1600]} />
          <div className="lg-hero-copy">
            <h1>
              Gold, <em>as it should feel</em>
            </h1>
            <p>Jewellery in 22k gold and Gulf pearls, made by hand in Dubai and priced by its weight.</p>
            <div className="lg-hero-cta">
              <a href="#collection" className="lg-btn">
                See the collection
              </a>
              <a href="#builder" className="lg-link">
                Build a ring
              </a>
            </div>
          </div>
        </section>
        <section className="lg-rates" aria-label="Example gold rates">
          <p>Gold today, per gram</p>
          <dl>
            {RATES.map((r) => (
              <div key={r.k}>
                <dt>{r.k}</dt>
                <dd>{aed(r.v)}</dd>
              </div>
            ))}
          </dl>
          <p className="lg-small">Examples for this concept, not live prices.</p>
        </section>
        <section id="collection" className="lg-collection" aria-labelledby="lg-c-h">
          <div className="lg-c-head">
            <h2 id="lg-c-h">The collection</h2>
            <div className="lg-pills" role="group" aria-label="Show">
              {CATS.map((c) => (
                <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <ul className="lg-grid">
            {list.map((p) => (
              <li key={p.id}>
                <button type="button" className="lg-card" onClick={() => setPiece(p)}>
                  <span className="lg-card-img">
                    <Img src={p.img} alt={p.alt} sizes="(min-width: 1000px) 25vw, 50vw" widths={[480, 800]} />
                  </span>
                  <span className="lg-card-name">{p.name}</span>
                  <span className="lg-card-meta">
                    {p.karat}, {p.grams} g<strong>{aed(p.price)}</strong>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <Builder onAdd={addRing} />
        <section className="lg-worn" aria-labelledby="lg-w-h">
          <div className="lg-worn-img">
            <Img src={IMG.worn} alt="A hand at the neck wearing a gold ring and a fine gold chain against black" sizes="(min-width: 900px) 42vw, 100vw" widths={[480, 800, 1200]} />
          </div>
          <Reveal className="lg-worn-copy">
            <h2 id="lg-w-h">Worn every day</h2>
            <p>22k gold is soft and warm and takes on the marks of the life around it. We finish it with a satin polish, so it looks better with every year rather than worse.</p>
            <ul className="lg-close-ups">
              {DETAILS.map((d, i) => (
                <li key={d}>
                  <Img src={d} alt={["Satin gold texture", "The lustre of a pearl", "A box clasp", "Hand engraving"][i]} sizes="160px" widths={[480]} />
                  <span>{["Satin gold", "Pearl lustre", "The clasp", "Engraving"][i]}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <section id="atelier" className="lg-atelier" aria-labelledby="lg-a-h">
          <h2 id="lg-a-h">From bench to box</h2>
          <ol>
            {CRAFT.map((c, i) => (
              <li key={c.t}>
                <div className="lg-at-img">
                  <Img src={ATELIER[i]} alt={c.alt} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </div>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="boutique" className="lg-boutique" aria-labelledby="lg-bq-h">
          <div className="lg-bq-img">
            <Img src={IMG.salon} alt="The jewellery salon: black velvet trays of gold and pearls on glass counters, warm light" sizes="100vw" widths={[800, 1200, 1600]} />
          </div>
          <div className="lg-bq-row">
            <div>
              <h2 id="lg-bq-h">The salon</h2>
              <p>One room of black velvet and glass on the first floor of a gold souk building in Deira. Pieces are brought to you on trays, and the scale sits on the counter where you can see it.</p>
              <dl>
                <div>
                  <dt>Where</dt>
                  <dd>First floor, Gold Souk, Deira, Dubai</dd>
                </div>
                <div>
                  <dt>Open</dt>
                  <dd>Every day, 10:00 to 22:00; Friday from 16:00</dd>
                </div>
              </dl>
            </div>
            <EnquiryForm site="luma-gold" lang="en" labels={LABELS} prefix="lg" interestOptions={["A private appointment", "A bridal set", "Selling or trading gold"]} footnote={<span className="lg-small">Sent to Zenith Dubai, who designed this concept.</span>} />
          </div>
        </section>
        <section className="lg-gift" aria-labelledby="lg-g-h">
          <div className="lg-gift-img">
            <Img src={IMG.box} alt="A deep green velvet jewellery box opened on a pearl pendant, petals around it" sizes="(min-width: 900px) 45vw, 100vw" widths={[480, 800, 1200]} />
          </div>
          <Reveal className="lg-gift-copy">
            <h2 id="lg-g-h">In the green box</h2>
            <p>Every piece leaves in our green velvet box with its certificate of weight and karat. Deliveries in the UAE go by insured courier and are signed for; or collect from the salon the same day.</p>
            <ul>
              <li>Free resizing for a year</li>
              <li>Cleaning and re-polishing, free, for life</li>
              <li>Old gold credited at the day&apos;s rate</li>
            </ul>
          </Reveal>
        </section>
        <section id="faq" className="lg-faq" aria-labelledby="lg-f-h">
          <h2 id="lg-f-h">Questions</h2>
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
      <footer className="lg-footer">
        <Logo />
        <p className="lg-small">LUMA GOLD is a fictional jeweller. Pieces, prices, rates and photographs are illustrative and AI-generated for this concept. Nothing can be bought here.</p>
        <p className="lg-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </footer>
      <PieceSheet key={piece?.id ?? "none"} piece={piece} close={() => setPiece(null)} add={addPiece} />
      <Bag open={open} close={() => setOpen(false)} bag={bag} onCheckout={(s) => { setOpen(false); setNote(s); }} />
      {note !== null && (
        <div className="lg-layer lg-notice" role="dialog" aria-modal="true" aria-labelledby="lg-n-h">
          <button type="button" className="lg-scrim" tabIndex={-1} aria-label="Close" onClick={() => setNote(null)} />
          <div className="lg-notice-box" ref={noticeBox}>
            <Logo />
            <h2 id="lg-n-h">Payment would start here</h2>
            <p className="lg-notice-sum">{note}</p>
            <p>LUMA GOLD is a concept website by Zenith Dubai. The jeweller is invented, so there is no payment step and nothing was ordered.</p>
            <div className="lg-notice-actions">
              <button type="button" className="lg-btn" onClick={() => setNote(null)} data-autofocus>
                Back to the collection
              </button>
              <Link href="/" className="lg-btn lg-btn-line">
                Want a website like this?
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
