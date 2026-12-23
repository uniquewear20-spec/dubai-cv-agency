"use client";

// The frame around MIRAGE OPTICS, shared by the shop and its product pages: the header with the bag, the bag itself, the payment notice, the footer and the drawing of a frame.

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { aed, FRAMES, RX, TINTS, type Shape } from "@/lib/showcase/mirage-optics";
import { Img } from "../kit/Img";
import { useBase } from "../kit/base";
import { useDialog, useReveal } from "../kit/hooks";
import { useBag } from "../kit/useBag";

export type Rx = (typeof RX)[number]["id"];

export type Cfg = { frame: Shape; tint: string; polar: boolean; rx: Rx; size: number };

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`mo-rv ${className}`}>
      {children}
    </div>
  );
}

export function Logo() {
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

export const SHAPES: Record<Shape, string> = {
  sarab: "M-268 -78C-268 -100 -252 -106 -232 -106L-72 -106C-50 -106 -40 -96 -40 -76L-44 22C-48 70 -82 96 -132 96L-176 96C-232 96 -264 66 -267 22Z",
  dune: "M-246 0A96 96 0 1 0 -54 0A96 96 0 1 0 -246 0Z",
  falcon: "M-262 -72C-252 -98 -200 -102 -150 -102L-62 -100C-42 -98 -36 -82 -40 -52C-50 30 -80 106 -150 106C-220 106 -264 52 -268 -8C-269 -38 -270 -56 -262 -72Z",
  qamar: "M-282 -100C-236 -82 -150 -94 -70 -94C-44 -94 -38 -78 -40 -54C-46 30 -86 90 -150 90C-214 90 -250 42 -260 -20C-265 -52 -272 -80 -282 -100Z",
  clip: "M-256 -74C-256 -92 -243 -100 -226 -100L-70 -100C-52 -100 -42 -90 -42 -72L-45 30C-48 72 -80 92 -125 92L-180 92C-224 92 -252 64 -255 24Z",
};

export const GOLD_FRAMES: Shape[] = ["falcon", "clip"];

/** The frame you are building, from the front: acetate or gold, and the lenses in your tint. */
export function FrameArt({ cfg }: { cfg: Cfg }) {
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

export function Bag({ open, close, bag, onCheckout }: { open: boolean; close: () => void; bag: ReturnType<typeof useBag>; onCheckout: (s: string) => void }) {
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

export function Header({ count, openBag }: { count: number; openBag: () => void }) {
  const base = useBase("mirage-optics");
  return (
    <header className="mo-bar">
      <a href={`${base}#mo-h1`} aria-label="MIRAGE OPTICS, back to the top">
        <Logo />
      </a>
      <nav aria-label="Shop">
        <a href={`${base}#frames`}>Frames</a>
        <a href={`${base}#finder`}>Find your frame</a>
        <a href={`${base}#studio`}>Lens studio</a>
        <a href={`${base}#store`}>Eye tests</a>
      </nav>
      <button type="button" className="mo-bag-btn" onClick={openBag} aria-label={`Bag, ${count} items`}>
        Bag <span>{count}</span>
      </button>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mo-footer">
      <Logo />
      <p className="mo-small">MIRAGE OPTICS is a fictional eyewear house. Frames, prices, the store and the photographs are illustrative and AI-generated for this concept. Nothing can be bought here.</p>
      <p className="mo-small">
        <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
      </p>
    </footer>
  );
}

export function Notice({ note, close }: { note: string | null; close: () => void }) {
  const box = useDialog(note !== null, close);
  if (note === null) return null;
  return (
    <div className="mo-layer mo-notice" role="dialog" aria-modal="true" aria-labelledby="mo-n-h">
      <button type="button" className="mo-scrim" tabIndex={-1} aria-label="Close" onClick={close} />
      <div className="mo-notice-box" ref={box}>
        <Logo />
        <h2 id="mo-n-h">Payment would start here</h2>
        <p className="mo-notice-sum">{note}</p>
        <p>MIRAGE OPTICS is a concept website by Zenith Dubai. The brand is invented, so there is no payment step and nothing was ordered.</p>
        <div className="mo-notice-actions">
          <button type="button" className="mo-btn" onClick={close} data-autofocus>
            Back to the frames
          </button>
          <Link href="/" className="mo-btn mo-btn-line">
            Want a website like this?
          </Link>
        </div>
      </div>
    </div>
  
  );
}
