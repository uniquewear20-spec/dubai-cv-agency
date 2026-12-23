"use client";

// The frame around House of Sadu, shared by the shop and its product pages: the woven band, the header with the bag, the bag itself and the payment notice.

import Link from "next/link";
import { useState, type ReactNode, useId } from "react";
import { aed, CODES, DELIVERY, GIFT_WRAP, PRODUCTS, type DeliveryId } from "@/lib/showcase/house-of-sadu";
import { Img } from "../kit/Img";
import { useBase } from "../kit/base";
import { useDialog, useReveal } from "../kit/hooks";

export type Line = { key: string; id: string; size?: string; length?: number; qty: number };

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`hs-rv ${className}`}>
      {children}
    </div>
  );
}

/** A strip of Sadu weave: stepped triangles and diamonds in black, rust and cream. */
export function Band({ className = "" }: { className?: string }) {
  const id = `hs-weave${useId().replace(/\W/g, "")}`;
  return (
    <svg className={`hs-band ${className}`} viewBox="0 0 240 24" preserveAspectRatio="none" aria-hidden>
      <defs>
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" className="hs-w-a" />
          <path d="M0 24L6 16l6 8 6-8 6 8Z" className="hs-w-b" />
          <path d="M12 3l5 5-5 5-5-5Z" className="hs-w-c" />
          <path d="M0 0h24v2H0z" className="hs-w-c" />
        </pattern>
      </defs>
      <rect width="240" height="24" fill={`url(#${id})`} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="hs-logo">
      <span className="hs-logo-mark" aria-hidden>
        <span />
        <span />
        <span />
      </span>
      House of Sadu
    </span>
  );
}

export function Header({ count, openBag }: { count: number; openBag: () => void }) {
  const base = useBase("house-of-sadu");
  return (
    <>
      <p className="hs-offer">Free delivery in the UAE over AED 500. First order: 10% off with WELCOME10.</p>
      <header className="hs-bar">
        <a href={`${base}#top`} aria-label="House of Sadu, back to the top" className="hs-bar-logo">
          <Logo />
        </a>
        <nav aria-label="Shop">
          <a href={`${base}#shop`}>Abayas</a>
          <a href={`${base}#shop`} onClick={() => dispatchEvent(new CustomEvent("hs:filter", { detail: "accessory" }))}>
            Accessories
          </a>
          <a href={`${base}#atelier`}>Atelier</a>
          <a href={`${base}#size`}>Size guide</a>
          <a href={`${base}#boutique`}>Boutique</a>
        </nav>
        <button type="button" className="hs-bag-btn" onClick={openBag} aria-label={`Bag, ${count} item${count === 1 ? "" : "s"}`}>
          Bag <span>{count}</span>
        </button>
      </header>
    </>
  );
}

export function Bag({ open, close, lines, setLines, onCheckout }: { open: boolean; close: () => void; lines: Line[]; setLines: (f: (l: Line[]) => Line[]) => void; onCheckout: (summary: string) => void }) {
  const base = useBase("house-of-sadu");
  const box = useDialog(open, close);
  const [delivery, setDelivery] = useState<DeliveryId>("standard");
  const [gift, setGift] = useState(false);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  if (!open) return null;
  const rows = lines.map((l) => ({ l, p: PRODUCTS.find((p) => p.id === l.id)! })).filter((r) => r.p);
  const sub = rows.reduce((a, r) => a + r.p.price * r.l.qty, 0);
  const off = applied ? sub * (CODES[applied] ?? 0) : 0;
  const d = DELIVERY.find((x) => x.id === delivery)!;
  const ship = rows.length === 0 ? 0 : sub - off >= d.freeOver ? 0 : d.price;
  const total = sub - off + ship + (gift && rows.length ? GIFT_WRAP : 0);
  const count = rows.reduce((a, r) => a + r.l.qty, 0);
  return (
    <div className="hs-bag" role="dialog" aria-modal="true" aria-labelledby="hs-bag-h">
      <button type="button" className="hs-scrim" tabIndex={-1} aria-label="Close" onClick={close} />
      <div className="hs-bag-box" ref={box}>
        <div className="hs-bag-top">
          <h2 id="hs-bag-h">Your bag</h2>
          <button type="button" className="hs-close" onClick={close} data-autofocus>
            Close
          </button>
        </div>
        {rows.length === 0 ? (
          <div className="hs-bag-empty">
            <p>Your bag is empty.</p>
            <a href={`${base}#shop`} className="hs-btn" onClick={close}>
              See the collection
            </a>
          </div>
        ) : (
          <>
            <ul className="hs-lines">
              {rows.map(({ l, p }) => (
                <li key={l.key}>
                  <span className="hs-line-img">
                    <Img src={p.img} alt="" sizes="72px" widths={[240]} />
                  </span>
                  <span className="hs-line-text">
                    <strong>{p.name}</strong>
                    <span>{l.size ? `${l.size}, ${l.length} in` : p.colour}</span>
                    <span className="hs-line-qty">
                      <button type="button" aria-label={`One fewer ${p.name}`} onClick={() => setLines((ls) => ls.map((x) => (x.key === l.key ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))}>
                        −
                      </button>
                      {l.qty}
                      <button type="button" aria-label={`One more ${p.name}`} onClick={() => setLines((ls) => ls.map((x) => (x.key === l.key ? { ...x, qty: Math.min(5, x.qty + 1) } : x)))}>
                        +
                      </button>
                      <button type="button" className="hs-text-btn" onClick={() => setLines((ls) => ls.filter((x) => x.key !== l.key))}>
                        Remove
                      </button>
                    </span>
                  </span>
                  <span className="hs-line-price">{aed(p.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <fieldset className="hs-delivery">
              <legend>Delivery</legend>
              {DELIVERY.map((x) => (
                <label key={x.id}>
                  <input type="radio" name="hs-delivery" checked={delivery === x.id} onChange={() => setDelivery(x.id)} />
                  <span>{x.name}</span>
                  <span>{sub - off >= x.freeOver ? "Free" : aed(x.price)}</span>
                </label>
              ))}
            </fieldset>
            <label className="hs-gift">
              <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} />
              <span>Gift wrap in our woven box, {aed(GIFT_WRAP)}</span>
            </label>
            <form
              className="hs-code"
              onSubmit={(e) => {
                e.preventDefault();
                const c = code.trim().toUpperCase();
                setApplied(CODES[c] ? c : "");
              }}
            >
              <label>
                <span>Offer code</span>
                <input value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" />
              </label>
              <button type="submit" className="hs-btn hs-btn-line">
                Apply
              </button>
              {applied === "" && <p className="hs-code-msg">That code isn&apos;t valid.</p>}
              {applied && <p className="hs-code-msg">{applied}: 10% off your first order.</p>}
            </form>
            <dl className="hs-totals">
              <div>
                <dt>Subtotal</dt>
                <dd>{aed(sub)}</dd>
              </div>
              {off > 0 && (
                <div>
                  <dt>Offer</dt>
                  <dd>−{aed(off)}</dd>
                </div>
              )}
              <div>
                <dt>Delivery</dt>
                <dd>{ship ? aed(ship) : "Free"}</dd>
              </div>
              {gift && (
                <div>
                  <dt>Gift wrap</dt>
                  <dd>{aed(GIFT_WRAP)}</dd>
                </div>
              )}
              <div className="hs-total">
                <dt>Total</dt>
                <dd>{aed(total)}</dd>
              </div>
            </dl>
            <button type="button" className="hs-btn hs-btn-wide" onClick={() => onCheckout(`${count} item${count > 1 ? "s" : ""}, ${aed(total)}, ${d.name.toLowerCase()}.`)}>
              Continue to payment
            </button>
            <p className="hs-small">Prices include VAT. Duties to GCC countries are included.</p>
          </>
        )}
      </div>
    </div>
  );
}

export function Notice({ text, close }: { text: string | null; close: () => void }) {
  const box = useDialog(text !== null, close);
  if (text === null) return null;
  return (
    <div className="hs-modal" role="dialog" aria-modal="true" aria-labelledby="hs-n-h">
      <button type="button" className="hs-scrim" tabIndex={-1} aria-label="Close" onClick={close} />
      <div className="hs-modal-box" ref={box}>
        <Band />
        <h2 id="hs-n-h">Payment would start here</h2>
        <p className="hs-modal-sum">{text}</p>
        <p>House of Sadu is a concept website by Zenith Dubai. The shop is invented, so there is no payment step and nothing was ordered. Your bag stays as it is.</p>
        <div className="hs-modal-actions">
          <button type="button" className="hs-btn" onClick={close} data-autofocus>
            Back to the shop
          </button>
          <Link href="/" className="hs-btn hs-btn-line">
            Want a website like this?
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="hs-footer">
      <Band className="hs-band-full" />
      <div className="hs-footer-in">
        <Logo />
        <p className="hs-small">House of Sadu is a fictional brand. Products, prices, the boutique and photographs are illustrative and AI-generated for this concept. Nothing can be bought here.</p>
        <p className="hs-small">
          <Link href="/showcase/">Concept, design and build by Zenith Dubai</Link>
        </p>
      </div>
    </footer>
  );
}
