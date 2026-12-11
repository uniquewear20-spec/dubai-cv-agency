"use client";

// MIRAGE OPTICS, a fictional eyewear house making sunglasses for desert light. Sky blue and sand from
// its photographs, tortoiseshell for text, gold for what you choose. Unbounded for display, IBM Plex
// Sans for text. Its working parts: the try-on hero, a frame finder, a lens studio that draws the
// frame you build and prices it, product sheets, a bag and an eye test booking. Checkout stops at a
// concept notice. A Zenith Dubai concept.

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { useDialog, useReveal } from "../kit/hooks";
import { Img } from "../kit/Img";
import { useBag } from "../kit/useBag";
import { BENCH, EXTRAS, FACES, FAQ, FITS, FRAMES, IMG, MACRO, POLAR_PRICE, RX, STEPS, TINTS, USES, aed, findFrame, type Extra, type Face, type Fit, type Frame, type Shape, type Use } from "@/lib/showcase/mirage-optics";
import { Hero, TRY, type TryId } from "./Hero";

type Rx = (typeof RX)[number]["id"];
type Cfg = { frame: Shape; tint: string; polar: boolean; rx: Rx; size: number };

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`mo-rv ${className}`}>
      {children}
    </div>
  );
}

function Logo() {
  return (
    <span className="mo-logo">
      <svg width="30" height="14" viewBox="0 0 60 28" aria-hidden>
        <path d="M2 6h22c3 0 4 2 4 5l-1 4c-1 7-5 11-12 11h-1C7 26 3 21 2 14z M58 6H36c-3 0-4 2-4 5l1 4c1 7 5 11 12 11h1c7 0 11-5 12-12z" fill="currentColor" />
        <path d="M28 9c1-2 3-2 4 0" stroke="currentColor" strokeWidth="2.5" fill="none" />
      </svg>
      MIRAGE
    </span>
  );
}

const SHAPES: Record<Shape, string> = {
  sarab: "M-268 -78C-268 -100 -252 -106 -232 -106L-72 -106C-50 -106 -40 -96 -40 -76L-44 22C-48 70 -82 96 -132 96L-176 96C-232 96 -264 66 -267 22Z",
  dune: "M-246 0A96 96 0 1 0 -54 0A96 96 0 1 0 -246 0Z",
  falcon: "M-262 -72C-252 -98 -200 -102 -150 -102L-62 -100C-42 -98 -36 -82 -40 -52C-50 30 -80 106 -150 106C-220 106 -264 52 -268 -8C-269 -38 -270 -56 -262 -72Z",
  qamar: "M-282 -100C-236 -82 -150 -94 -70 -94C-44 -94 -38 -78 -40 -54C-46 30 -86 90 -150 90C-214 90 -250 42 -260 -20C-265 -52 -272 -80 -282 -100Z",
  clip: "M-256 -74C-256 -92 -243 -100 -226 -100L-70 -100C-52 -100 -42 -90 -42 -72L-45 30C-48 72 -80 92 -125 92L-180 92C-224 92 -252 64 -255 24Z",
};
const GOLD_FRAMES: Shape[] = ["falcon", "clip"];

/** The frame you are building, from the front: acetate or gold, and the lenses in your tint. */
function FrameArt({ cfg }: { cfg: Cfg }) {
  const t = TINTS.find((x) => x.id === cfg.tint)!;
  const gold = GOLD_FRAMES.includes(cfg.frame);
  const d = SHAPES[cfg.frame];
  const rim = gold ? "url(#mo-fa-gold)" : "url(#mo-fa-tort)";
  const fill = t.id === "clear" ? "rgba(235, 244, 250, 0.35)" : "url(#mo-fa-lens)";
  return (
    <svg viewBox="-320 -150 640 300" className="mo-frame-art" role="img" aria-label={`${FRAMES.find((f) => f.id === cfg.frame)!.name} frame with ${t.name.toLowerCase()} lenses${cfg.polar ? ", polarised" : ""}`}>
      <defs>
        <pattern id="mo-fa-tort" width="70" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <rect width="70" height="70" fill="#6b3a16" />
          <ellipse cx="14" cy="16" rx="12" ry="7" fill="#2a1406" opacity=".85" />
          <ellipse cx="46" cy="34" rx="14" ry="8" fill="#3b1d09" opacity=".8" />
          <ellipse cx="26" cy="54" rx="9" ry="6" fill="#c98a3d" opacity=".75" />
          <ellipse cx="58" cy="8" rx="7" ry="5" fill="#e0a85a" opacity=".6" />
          <ellipse cx="60" cy="60" rx="10" ry="6" fill="#241105" opacity=".8" />
          <ellipse cx="34" cy="6" rx="6" ry="4" fill="#b06e2a" opacity=".7" />
        </pattern>
        <linearGradient id="mo-fa-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dc95" />
          <stop offset=".5" stopColor="#c99a3e" />
          <stop offset="1" stopColor="#8d6520" />
        </linearGradient>
        <linearGradient id="mo-fa-lens" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.mirror ?? t.swatch} stopOpacity={t.mirror ? 1 : 0.92} />
          <stop offset=".55" stopColor={t.swatch} stopOpacity={t.gradient ? 0.55 : 0.92} />
          <stop offset="1" stopColor={t.gradient ? t.swatch : "#1d140c"} stopOpacity={t.gradient ? 0.12 : 0.92} />
        </linearGradient>
        <linearGradient id="mo-fa-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="0" cy="132" rx="250" ry="10" className="mo-frame-shadow" />
      {[1, -1].map((sx) => (
        <g key={sx} transform={`scale(${sx} 1)`}>
          <path d={d} fill={fill} />
          <path d={d} fill="url(#mo-fa-shine)" opacity={t.mirror ? 0.9 : 0.5} />
          <path d={d} fill="none" stroke={rim} strokeWidth={gold ? (cfg.frame === "clip" ? 4 : 7) : 22} strokeLinejoin="round" />
          {!gold && <circle cx="-262" cy="-64" r="5" fill="url(#mo-fa-gold)" />}
        </g>
      ))}
      {cfg.frame === "falcon" ? (
        <g fill="none" stroke="url(#mo-fa-gold)" strokeWidth="6">
          <path d="M-46 -98H46" />
          <path d="M-42 -52C-20 -70 20 -70 42 -52" />
        </g>
      ) : cfg.frame === "clip" ? (
        <g fill="url(#mo-fa-gold)">
          <rect x="-48" y="-104" width="96" height="9" rx="4" />
          <rect x="-8" y="-122" width="16" height="22" rx="5" />
        </g>
      ) : cfg.frame === "dune" ? (
        <path d="M-56 -36C-32 -66 32 -66 56 -36" fill="none" stroke="url(#mo-fa-gold)" strokeWidth="7" />
      ) : (
        <path d="M-44 -66C-20 -84 20 -84 44 -66" fill="none" stroke="url(#mo-fa-tort)" strokeWidth="22" />
      )}
    </svg>
  );
}

function Studio({ cfg, set, onAdd }: { cfg: Cfg; set: (c: Partial<Cfg>) => void; onAdd: () => void }) {
  const f = FRAMES.find((x) => x.id === cfg.frame)!;
  const t = TINTS.find((x) => x.id === cfg.tint)!;
  const rx = RX.find((x) => x.id === cfg.rx)!;
  const polar = cfg.polar && t.id !== "clear" ? POLAR_PRICE : 0;
  const total = f.price + t.price + polar + rx.price;
  return (
    <section id="studio" className="mo-studio" aria-labelledby="mo-s-h">
      <div className="mo-studio-stage">
        <FrameArt cfg={cfg} />
        <p className="mo-studio-note">
          {t.name}, category {t.cat}. {t.note}.
        </p>
      </div>
      <div className="mo-studio-panel">
        <h2 id="mo-s-h">Lens studio</h2>
        <p className="mo-lede">Choose a frame and the lenses to go in it. Prescriptions are made in our Dubai lab and fitted in the store.</p>
        <fieldset>
          <legend>Frame</legend>
          <div className="mo-chips">
            {FRAMES.map((x) => (
              <button key={x.id} type="button" aria-pressed={cfg.frame === x.id} onClick={() => set({ frame: x.id, size: x.sizes[Math.floor((x.sizes.length - 1) / 2)] })}>
                {x.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Lenses</legend>
          <div className="mo-tints">
            {TINTS.map((x) => (
              <button key={x.id} type="button" aria-pressed={cfg.tint === x.id} onClick={() => set({ tint: x.id, ...(x.id === "clear" ? { polar: false } : {}) })}>
                <span style={{ background: x.mirror ? `linear-gradient(160deg, ${x.mirror}, ${x.swatch} 60%, #1d140c)` : x.gradient ? `linear-gradient(180deg, ${x.swatch}, rgba(255,255,255,.4))` : x.swatch }} />
                <strong>{x.name}</strong>
                <em>{x.price ? `+ ${aed(x.price)}` : `Category ${x.cat}`}</em>
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mo-row2">
          <label className="mo-switch">
            <input type="checkbox" checked={cfg.polar && t.id !== "clear"} disabled={t.id === "clear"} onChange={(e) => set({ polar: e.target.checked })} />
            <span>Polarised, + {aed(POLAR_PRICE)}</span>
          </label>
          <label>
            <span>Prescription</span>
            <select value={cfg.rx} onChange={(e) => set({ rx: e.target.value as Rx })}>
              {RX.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                  {x.price ? `, + ${aed(x.price)}` : ""}
                </option>
              ))}
            </select>
          </label>
          {f.sizes[0] > 0 && (
            <label>
              <span>Lens width</span>
              <select value={cfg.size} onChange={(e) => set({ size: Number(e.target.value) })}>
                {f.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s} mm
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
        <dl className="mo-price">
          <div>
            <dt>
              {f.name}, {f.kind.toLowerCase()}
            </dt>
            <dd>{aed(f.price)}</dd>
          </div>
          <div>
            <dt>{t.name} lenses</dt>
            <dd>{t.price ? aed(t.price) : "Included"}</dd>
          </div>
          {polar > 0 && (
            <div>
              <dt>Polarised</dt>
              <dd>{aed(polar)}</dd>
            </div>
          )}
          {rx.price > 0 && (
            <div>
              <dt>{rx.name}</dt>
              <dd>{aed(rx.price)}</dd>
            </div>
          )}
          <div className="mo-price-total">
            <dt>Your glasses</dt>
            <dd>{aed(total)}</dd>
          </div>
        </dl>
        <button type="button" className="mo-btn mo-btn-wide" onClick={onAdd}>
          Add to bag
        </button>
        {cfg.rx !== "none" && <p className="mo-small">We will ask for your prescription after you order, or test your eyes in the store.</p>}
      </div>
    </section>
  );
}

function Finder({ onTry, onAdd }: { onTry: (c: Cfg) => void; onAdd: (c: Cfg) => void }) {
  const [face, setFace] = useState<Face | null>(null);
  const [use, setUse] = useState<Use | null>(null);
  const [fit, setFit] = useState<Fit | null>(null);
  const done = face && use && fit ? findFrame(face, use, fit) : null;
  const cfg: Cfg | null = done ? { frame: done.frame.id, tint: done.tint.id, polar: done.polar, rx: "none", size: done.size } : null;
  return (
    <section id="finder" className="mo-finder" aria-labelledby="mo-f-h">
      <div className="mo-finder-q">
        <h2 id="mo-f-h">Find your frame</h2>
        <p className="mo-lede">Three questions. We will suggest a frame, a lens and a size, which you can change in the lens studio.</p>
        <fieldset>
          <legend>Your face is closest to</legend>
          <div className="mo-faces">
            {FACES.map((x) => (
              <button key={x.id} type="button" aria-pressed={face === x.id} onClick={() => setFace(x.id)}>
                <svg viewBox="0 0 100 100" aria-hidden>
                  <path d={x.path} />
                </svg>
                {x.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>You will wear them mostly for</legend>
          <div className="mo-chips">
            {USES.map((x) => (
              <button key={x.id} type="button" aria-pressed={use === x.id} onClick={() => setUse(x.id)}>
                {x.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Your glasses now feel</legend>
          <div className="mo-chips">
            {FITS.map((x) => (
              <button key={x.id} type="button" aria-pressed={fit === x.id} onClick={() => setFit(x.id)}>
                {x.name}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="mo-finder-a" aria-live="polite">
        {done && cfg ? (
          <div className="mo-result">
            <div className="mo-result-img">
              <Img src={done.frame.img} alt={done.frame.alt} sizes="(min-width: 900px) 30vw, 80vw" widths={[480, 800]} />
            </div>
            <h3>{done.frame.name}</h3>
            <p className="mo-result-sub">
              {done.tint.name} lenses{done.polar ? ", polarised" : ""}
              {done.size ? `, ${done.size} mm lens width` : ""}
            </p>
            <ul>
              {done.why.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <div className="mo-result-cta">
              <button type="button" className="mo-btn" onClick={() => onAdd(cfg)}>
                Add to bag
              </button>
              <button type="button" className="mo-btn mo-btn-line" onClick={() => onTry(cfg)}>
                Change it in the lens studio
              </button>
            </div>
          </div>
        ) : (
          <div className="mo-result mo-result-empty">
            <p>Answer the three questions and your frame appears here.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function FrameSheet({ frame, close, onAdd, onStudio }: { frame: Frame | null; close: () => void; onAdd: (f: Frame, size: number) => void; onStudio: (f: Frame) => void }) {
  const box = useDialog(frame !== null, close);
  const [size, setSize] = useState(frame ? frame.sizes[Math.floor((frame.sizes.length - 1) / 2)] : 0);
  if (!frame) return null;
  return (
    <div className="mo-layer" role="dialog" aria-modal="true" aria-labelledby="mo-sheet-h">
      <button type="button" className="mo-scrim" tabIndex={-1} aria-label="Close" onClick={close} />
      <div className="mo-sheet" ref={box}>
        <button type="button" className="mo-close" onClick={close} data-autofocus>
          Close
        </button>
        <div className="mo-sheet-imgs">
          <div className="mo-sheet-main">
            <Img src={frame.img} alt={frame.alt} sizes="(min-width: 900px) 40vw, 100vw" widths={[480, 800, 1200]} />
          </div>
          <div className="mo-sheet-detail">
            <Img src={frame.detail} alt="A close-up of the materials" sizes="160px" widths={[480]} />
          </div>
        </div>
        <div className="mo-sheet-info">
          <p className="mo-sheet-kind">{frame.kind}</p>
          <h2 id="mo-sheet-h">{frame.name}</h2>
          <p className="mo-sheet-price">{aed(frame.price)}</p>
          <p>{frame.line}</p>
          <dl>
            <div>
              <dt>Made of</dt>
              <dd>{frame.material}</dd>
            </div>
            <div>
              <dt>Lenses</dt>
              <dd>Desert brown, category 3, UV400. Other tints and prescriptions in the lens studio.</dd>
            </div>
          </dl>
          {frame.sizes[0] > 0 ? (
            <fieldset className="mo-sheet-sizes">
              <legend>Lens width</legend>
              <div className="mo-chips">
                {frame.sizes.map((s) => (
                  <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>
                    {s} mm
                  </button>
                ))}
              </div>
            </fieldset>
          ) : (
            <p className="mo-small">Sized to your own glasses when you collect it in the store.</p>
          )}
          <div className="mo-sheet-cta">
            <button type="button" className="mo-btn mo-btn-wide" onClick={() => onAdd(frame, size)}>
              Add to bag
            </button>
            <button type="button" className="mo-btn mo-btn-line mo-btn-wide" onClick={() => onStudio(frame)}>
              Choose other lenses
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bag({ open, close, bag, onCheckout }: { open: boolean; close: () => void; bag: ReturnType<typeof useBag>; onCheckout: (s: string) => void }) {
  const box = useDialog(open, close);
  const [how, setHow] = useState<"courier" | "store">("courier");
  const [gift, setGift] = useState(false);
  if (!open) return null;
  const extra = bag.lines.length && gift ? 35 : 0;
  const total = bag.subtotal + extra;
  return (
    <div className="mo-layer" role="dialog" aria-modal="true" aria-labelledby="mo-bag-h">
      <button type="button" className="mo-scrim" tabIndex={-1} aria-label="Close" onClick={close} />
      <div className="mo-bag" ref={box}>
        <div className="mo-bag-top">
          <h2 id="mo-bag-h">Your bag</h2>
          <button type="button" className="mo-close mo-close-static" onClick={close} data-autofocus>
            Close
          </button>
        </div>
        {bag.lines.length === 0 ? (
          <p className="mo-bag-empty">Your bag is empty. Start with a frame, or let the finder choose one.</p>
        ) : (
          <>
            <ul className="mo-lines">
              {bag.lines.map((l) => (
                <li key={l.key}>
                  <span className="mo-line-img">
                    <Img src={l.img} alt="" sizes="64px" widths={[240]} />
                  </span>
                  <span className="mo-line-text">
                    <strong>{l.name}</strong>
                    {l.note && <span>{l.note}</span>}
                    <span className="mo-line-qty">
                      <button type="button" aria-label={`One fewer ${l.name}`} onClick={() => bag.setQty(l.key, l.qty - 1)}>
                        −
                      </button>
                      {l.qty}
                      <button type="button" aria-label={`One more ${l.name}`} onClick={() => bag.setQty(l.key, l.qty + 1)}>
                        +
                      </button>
                      <button type="button" className="mo-text-btn" onClick={() => bag.remove(l.key)}>
                        Remove
                      </button>
                    </span>
                  </span>
                  <span>{aed(l.unit * l.qty)}</span>
                </li>
              ))}
            </ul>
            <fieldset className="mo-how">
              <legend>Delivery</legend>
              <label>
                <input type="radio" name="mo-how" checked={how === "courier"} onChange={() => setHow("courier")} />
                <span>Courier in the UAE, two working days, free</span>
              </label>
              <label>
                <input type="radio" name="mo-how" checked={how === "store"} onChange={() => setHow("store")} />
                <span>Collect and have them fitted in the store</span>
              </label>
            </fieldset>
            <label className="mo-check">
              <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} />
              <span>Gift box with a handwritten card, {aed(35)}</span>
            </label>
            <dl className="mo-totals">
              <div>
                <dt>Items</dt>
                <dd>{aed(bag.subtotal)}</dd>
              </div>
              {extra > 0 && (
                <div>
                  <dt>Gift box</dt>
                  <dd>{aed(extra)}</dd>
                </div>
              )}
              <div>
                <dt>{how === "courier" ? "Courier" : "Collect in store"}</dt>
                <dd>Free</dd>
              </div>
              <div className="mo-totals-all">
                <dt>Total</dt>
                <dd>{aed(total)}</dd>
              </div>
            </dl>
            <button type="button" className="mo-btn mo-btn-wide" onClick={() => onCheckout(`${bag.count} item${bag.count > 1 ? "s" : ""}, ${aed(total)}, ${how === "courier" ? "by courier" : "collected in store"}.`)}>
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
  message: "A day and time that suits you",
  send: "Book the appointment",
  sending: "Sending…",
  sent: "Thank you. MIRAGE OPTICS is a concept, so your request went to Zenith Dubai, who built this site. They will reply about a website like this one.",
  errs: {
    missing: "Please add your name and email.",
    email: "That email address doesn't look right.",
    rate: "Too many requests in a short time. Please try again later.",
    invalid: "Something went wrong with the form. Please try again.",
    unavailable: "Requests can't be sent right now. Please try again later.",
  },
};

const CLOSE_UPS = ["The five-barrel hinge", "Tortoiseshell acetate", "A lens, cut to the frame", "The temple tip, in gold"];

export default function MirageHome() {
  const bag = useBag("mo-bag");
  const [cfg, setCfg] = useState<Cfg>({ frame: "sarab", tint: "brown", polar: false, rx: "none", size: 52 });
  const [sheet, setSheet] = useState<Frame | null>(null);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const noticeBox = useDialog(note !== null, () => setNote(null));
  const set = (c: Partial<Cfg>) => setCfg((x) => ({ ...x, ...c }));
  const toStudio = () => document.getElementById("studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const addCfg = (c: Cfg) => {
    const f = FRAMES.find((x) => x.id === c.frame)!;
    const t = TINTS.find((x) => x.id === c.tint)!;
    const rx = RX.find((x) => x.id === c.rx)!;
    const polar = c.polar && t.id !== "clear";
    const unit = f.price + t.price + (polar ? POLAR_PRICE : 0) + rx.price;
    const note = [`${t.name}${polar ? ", polarised" : ""}`, c.rx !== "none" ? rx.name.toLowerCase() : "", f.sizes[0] > 0 ? `${c.size} mm` : ""].filter(Boolean).join(", ");
    bag.add({ key: `${c.frame}-${c.tint}-${polar}-${c.rx}-${c.size}`, id: c.frame, name: f.name, note, img: f.img, unit });
    setSheet(null);
    setOpen(true);
  };
  const addExtra = (x: Extra) => {
    bag.add({ key: x.id, id: x.id, name: x.name, img: x.img, unit: x.price });
    setOpen(true);
  };
  const heroTint: TryId = (TRY as readonly string[]).includes(cfg.tint) ? (cfg.tint as TryId) : "brown";
  return (
    <div className="mo">
      <a href="#frames" className="mo-skip">
        Skip to the frames
      </a>
      <header className="mo-bar">
        <a href="#mo-h1" aria-label="MIRAGE OPTICS, back to the top">
          <Logo />
        </a>
        <nav aria-label="Shop">
          <a href="#frames">Frames</a>
          <a href="#finder">Find your frame</a>
          <a href="#studio">Lens studio</a>
          <a href="#store">Eye tests</a>
        </nav>
        <button type="button" className="mo-bag-btn" onClick={() => setOpen(true)} aria-label={`Bag, ${bag.count} items`}>
          Bag <span>{bag.count}</span>
        </button>
      </header>
      <a className="mo-concept" href="#faq">
        Concept website. MIRAGE OPTICS is fictional.
      </a>
      <main>
        <Hero tint={heroTint} onTint={(id) => set({ tint: id })} />
        <section id="frames" className="mo-frames" aria-labelledby="mo-fr-h">
          <div className="mo-head">
            <h2 id="mo-fr-h">Five frames</h2>
            <p className="mo-lede">Each one comes with desert brown lenses, category 3 and UV400. Change them in the lens studio.</p>
          </div>
          <ul className="mo-frame-list">
            {FRAMES.map((f) => (
              <li key={f.id}>
                <button type="button" className="mo-card" onClick={() => setSheet(f)}>
                  <span className="mo-card-img">
                    <Img src={f.img} alt={f.alt} sizes="(min-width: 1000px) 20vw, 50vw" widths={[480, 800]} />
                  </span>
                  <span className="mo-card-name">{f.name}</span>
                  <span className="mo-card-meta">
                    {f.kind}
                    <strong>{aed(f.price)}</strong>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <h3 className="mo-sub">To go with them</h3>
          <ul className="mo-extras">
            {EXTRAS.map((x) => (
              <li key={x.id}>
                <span className="mo-extra-img">
                  <Img src={x.img} alt={x.alt} sizes="(min-width: 1000px) 12vw, 30vw" widths={[480]} />
                </span>
                <span className="mo-extra-text">
                  <strong>{x.name}</strong>
                  <span>{x.line}</span>
                </span>
                <span className="mo-extra-buy">
                  {aed(x.price)}
                  <button type="button" className="mo-btn mo-btn-small" onClick={() => addExtra(x)} aria-label={`Add ${x.name} to bag`}>
                    Add
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <Finder
          onTry={(c) => {
            setCfg(c);
            toStudio();
          }}
          onAdd={addCfg}
        />
        <Studio cfg={cfg} set={set} onAdd={() => addCfg(cfg)} />
        <section className="mo-campaign" aria-labelledby="mo-c-h">
          <Img src={IMG.campaign} alt="Tortoiseshell sunglasses with engraved gold temples lying on a dune, the sky reflected in the lenses" sizes="100vw" widths={[800, 1200, 1600]} />
          <div className="mo-campaign-copy">
            <h2 id="mo-c-h">Sarab means mirage</h2>
            <p>Our first frame, in desert brown, on the sand an hour after sunrise.</p>
          </div>
        </section>
        <section className="mo-up" aria-labelledby="mo-u-h">
          <Reveal className="mo-head">
            <h2 id="mo-u-h">Up close</h2>
            <p className="mo-lede">What you pay for in a pair of MIRAGE: the parts that take the strain, and the ones you see every time you put them on.</p>
          </Reveal>
          <ul className="mo-macro">
            {MACRO.map((m, i) => (
              <li key={m}>
                <span className="mo-macro-img">
                  <Img src={m} alt={CLOSE_UPS[i]} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </span>
                <span>{CLOSE_UPS[i]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="mo-bench" aria-labelledby="mo-b-h">
          <h2 id="mo-b-h">Four days on the bench</h2>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.t}>
                <div className="mo-bench-img">
                  <Img src={BENCH[i]} alt={s.alt} sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} />
                </div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="store" className="mo-store" aria-labelledby="mo-st-h">
          <div className="mo-store-img">
            <Img src={IMG.store} alt="The store: lit wooden shelves, rattan tables and tall windows onto palm trees" sizes="100vw" widths={[800, 1200, 1600]} />
          </div>
          <div className="mo-store-row">
            <div>
              <h2 id="mo-st-h">Eye tests and fittings</h2>
              <p>Our optometrist tests eyes in the store every day, in thirty minutes. Bring any MIRAGE frame back and we will warm it and shape it to your ears again, for free, as often as you like.</p>
              <dl>
                <div>
                  <dt>Where</dt>
                  <dd>Jumeirah Beach Road, Umm Suqeim, Dubai</dd>
                </div>
                <div>
                  <dt>Open</dt>
                  <dd>Every day, 10:00 to 21:00</dd>
                </div>
                <div>
                  <dt>Eye test</dt>
                  <dd>{aed(150)}, refunded with any prescription order</dd>
                </div>
              </dl>
            </div>
            <EnquiryForm site="mirage-optics" lang="en" labels={LABELS} prefix="mo" interestOptions={["An eye test", "A fitting for my frame", "Help choosing a frame"]} footnote={<span className="mo-small">Sent to Zenith Dubai, who designed this concept.</span>} />
          </div>
        </section>
        <section className="mo-gift" aria-labelledby="mo-g-h">
          <div className="mo-gift-img">
            <Img src={IMG.gift} alt="A leather case opened on a tortoiseshell pouch, beside a tortoiseshell cup and a vase of pampas grass" sizes="(min-width: 900px) 50vw, 100vw" widths={[480, 800, 1200]} />
          </div>
          <Reveal className="mo-gift-copy">
            <h2 id="mo-g-h">Delivery, gifts and returns</h2>
            <ul>
              <li>
                <strong>Free delivery in the UAE</strong>
                <span>By courier in two working days, or collect and have them fitted in the store.</span>
              </li>
              <li>
                <strong>A gift box</strong>
                <span>Leather case, lens cloth and a card written by hand, for {aed(35)}.</span>
              </li>
              <li>
                <strong>Fourteen days to change your mind</strong>
                <span>Return any frame without prescription lenses, unworn, for a full refund.</span>
              </li>
              <li>
                <strong>Two years on every hinge</strong>
                <span>If a hinge or joint fails, we repair or replace the frame.</span>
              </li>
            </ul>
          </Reveal>
        </section>
        <section id="faq" className="mo-faq" aria-labelledby="mo-q-h">
          <h2 id="mo-q-h">Questions</h2>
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
      <footer className="mo-footer">
        <Logo />
        <p className="mo-small">MIRAGE OPTICS is a fictional eyewear house. Frames, prices, the store and the photographs are illustrative and AI-generated for this concept. Nothing can be bought here.</p>
        <p className="mo-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </footer>
      <FrameSheet
        key={sheet?.id ?? "none"}
        frame={sheet}
        close={() => setSheet(null)}
        onAdd={(f, size) => addCfg({ frame: f.id, tint: "brown", polar: false, rx: "none", size })}
        onStudio={(f) => {
          set({ frame: f.id, size: f.sizes[Math.floor((f.sizes.length - 1) / 2)] });
          setSheet(null);
          toStudio();
        }}
      />
      <Bag open={open} close={() => setOpen(false)} bag={bag} onCheckout={(s) => { setOpen(false); setNote(s); }} />
      {note !== null && (
        <div className="mo-layer mo-notice" role="dialog" aria-modal="true" aria-labelledby="mo-n-h">
          <button type="button" className="mo-scrim" tabIndex={-1} aria-label="Close" onClick={() => setNote(null)} />
          <div className="mo-notice-box" ref={noticeBox}>
            <Logo />
            <h2 id="mo-n-h">Payment would start here</h2>
            <p className="mo-notice-sum">{note}</p>
            <p>MIRAGE OPTICS is a concept website by Zenith Dubai. The brand is invented, so there is no payment step and nothing was ordered.</p>
            <div className="mo-notice-actions">
              <button type="button" className="mo-btn" onClick={() => setNote(null)} data-autofocus>
                Back to the frames
              </button>
              <Link href="/" className="mo-btn mo-btn-line">
                Want a website like this?
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
