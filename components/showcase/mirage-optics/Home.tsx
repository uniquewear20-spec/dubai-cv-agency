"use client";

// MIRAGE OPTICS, a fictional eyewear house making sunglasses for desert light. Sky blue and sand from
// its photographs, tortoiseshell for text, gold for what you choose. Unbounded for display, IBM Plex
// Sans for text. Its working parts: the try-on hero, a frame finder, a lens studio that draws the
// frame you build and prices it, product sheets, a bag and an eye test booking. Checkout stops at a
// concept notice. A Zenith Dubai concept.

import Link from "next/link";
import { useState } from "react";
import { aed, BENCH, EXTRAS, FACES, FAQ, findFrame, FITS, FRAMES, IMG, MACRO, POLAR_PRICE, RX, STEPS, TINTS, USES, type Extra, type Face, type Fit, type Frame, type Use } from "@/lib/showcase/mirage-optics";
import { EnquiryForm, type EnquiryLabels } from "../kit/EnquiryForm";
import { Img } from "../kit/Img";
import { useDialog } from "../kit/hooks";
import { useBag } from "../kit/useBag";
import { Bag, Footer, FrameArt, Header, Notice, Reveal, type Cfg, type Rx } from "./Chrome";
import { Hero, TRY, type TryId } from "./Hero";
import StepAside from "@/components/showcase/kit/StepAside";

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
      <Header count={bag.count} openBag={() => setOpen(true)} />
      <a className="mo-concept" href="#faq">
        Concept website. MIRAGE OPTICS is fictional.
      </a>
      <StepAside tag=".mo-concept" />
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
                <Link className="mo-card" href={`/showcase/mirage-optics/${f.id}/`}>
                  <span className="mo-card-img">
                    <Img src={f.img} alt={f.alt} sizes="(min-width: 1000px) 20vw, 50vw" widths={[480, 800]} />
                  </span>
                  <span className="mo-card-name">{f.name}</span>
                  <span className="mo-card-meta">
                    {f.kind}
                    <strong>{aed(f.price)}</strong>
                  </span>
                </Link>
                <button type="button" className="mo-quick" onClick={() => setSheet(f)} aria-label={`Quick view: ${f.name}`}>
                  Quick view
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
      <Footer />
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
      <Notice note={note} close={() => setNote(null)} />
    </div>
  );
}
