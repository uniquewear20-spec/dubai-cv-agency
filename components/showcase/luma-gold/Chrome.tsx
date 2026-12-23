"use client";

// The frame around LUMA GOLD, shared by the shop and its product pages: the header with the bag, the bag itself, the payment notice and the footer.

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { aed, type Build } from "@/lib/showcase/luma-gold";
import { Img } from "../kit/Img";
import { useBase } from "../kit/base";
import { useDialog, useReveal } from "../kit/hooks";
import { useBag } from "../kit/useBag";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`lg-rv ${className}`}>
      {children}
    </div>
  );
}

export function Logo() {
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

export function Bag({ open, close, bag, onCheckout }: { open: boolean; close: () => void; bag: ReturnType<typeof useBag>; onCheckout: (s: string) => void }) {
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

export function Header({ count, openBag }: { count: number; openBag: () => void }) {
  const base = useBase("luma-gold");
  return (
    <header className="lg-bar">
      <a href={`${base}#top`} aria-label="LUMA GOLD, back to the top">
        <Logo />
      </a>
      <nav aria-label="Shop">
        <a href={`${base}#collection`}>Collection</a>
        <a href={`${base}#builder`}>Build a ring</a>
        <a href={`${base}#atelier`}>Atelier</a>
        <a href={`${base}#boutique`}>Boutique</a>
      </nav>
      <button type="button" className="lg-bag-btn" onClick={openBag} aria-label={`Bag, ${count} pieces`}>
        Bag <span>{count}</span>
      </button>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="lg-footer">
      <Logo />
      <p className="lg-small">LUMA GOLD is a fictional jeweller. Pieces, prices, rates and photographs are illustrative and AI-generated for this concept. Nothing can be bought here.</p>
      <p className="lg-small">
        <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
      </p>
    </footer>
  );
}

export function Notice({ note, close }: { note: string | null; close: () => void }) {
  const box = useDialog(note !== null, close);
  if (note === null) return null;
  return (
    <div className="lg-layer lg-notice" role="dialog" aria-modal="true" aria-labelledby="lg-n-h">
      <button type="button" className="lg-scrim" tabIndex={-1} aria-label="Close" onClick={close} />
      <div className="lg-notice-box" ref={box}>
        <Logo />
        <h2 id="lg-n-h">Payment would start here</h2>
        <p className="lg-notice-sum">{note}</p>
        <p>LUMA GOLD is a concept website by Zenith Dubai. The jeweller is invented, so there is no payment step and nothing was ordered.</p>
        <div className="lg-notice-actions">
          <button type="button" className="lg-btn" onClick={close} data-autofocus>
            Back to the collection
          </button>
          <Link href="/" className="lg-btn lg-btn-line">
            Want a website like this?
          </Link>
        </div>
      </div>
    </div>
  
  );
}
