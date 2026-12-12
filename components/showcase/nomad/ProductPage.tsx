"use client";

// A product page: gallery with angles and zoom, colour and size, size guide, the proposed specification,
// fit and care, delivery and returns, related pieces and add to bag.

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CATEGORIES, DELIVERY, PRODUCTS, SIZE_GUIDE, SPEC_NOTE, aed, bySlug, shotsOf } from "@/lib/showcase/nomad";
import { useDialog } from "../kit/hooks";
import { Img } from "../kit/Img";
import { BASE, Icon, ProductCard, stockNote } from "./Chrome";
import { useNomad } from "./store";
import { ShotImg } from "./Shot";
import type { Shot } from "@/lib/showcase/nomad";

function Zoom({ shot, onClose }: { shot: Shot; onClose: () => void }) {
  const alt = shot.alt;
  const box = useDialog(true, onClose);
  const img = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
    img.current?.style.setProperty("transform-origin", `${x}% ${y}%`);
  };
  return (
    <div className="du-layer is-open du-zoom-layer">
      <div className="du-zoom" role="dialog" aria-modal="true" aria-label={`Zoomed: ${alt}`} ref={box} onPointerMove={move}>
        <button type="button" className="du-icon-btn du-zoom-close" onClick={onClose} aria-label="Close zoom" data-autofocus>
          <Icon name="close" />
        </button>
        <div className="du-zoom-img" ref={img}>
          <span className="du-zoom-frame">
            <ShotImg shot={shot} sizes="200vw" widths={[1600]} eager />
          </span>
        </div>
      </div>
    </div>
  );
}

function SizeGuide({ onClose }: { onClose: () => void }) {
  const box = useDialog(true, onClose);
  const [inch, setInch] = useState(false);
  const u = (cm: number) => (inch ? `${(cm / 2.54).toFixed(1)}` : `${cm}`);
  return (
    <div className="du-layer is-open">
      <button type="button" className="du-scrim" tabIndex={-1} aria-label="Close the size guide" onClick={onClose} />
      <div className="du-drawer" role="dialog" aria-modal="true" aria-labelledby="du-sg-h" ref={box}>
        <div className="du-drawer-head">
          <h2 id="du-sg-h">Size guide</h2>
          <button type="button" className="du-icon-btn" onClick={onClose} aria-label="Close the size guide" data-autofocus>
            <Icon name="close" />
          </button>
        </div>
        <div className="du-drawer-body">
          <div className="du-unit" role="group" aria-label="Units">
            <button type="button" aria-pressed={!inch} onClick={() => setInch(false)}>
              cm
            </button>
            <button type="button" aria-pressed={inch} onClick={() => setInch(true)}>
              in
            </button>
          </div>
          <table className="du-table">
            <caption className="du-sr">Garment measurements</caption>
            <thead>
              <tr>
                <th scope="col">Size</th>
                <th scope="col">Chest</th>
                <th scope="col">Length</th>
                <th scope="col">Sleeve</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_GUIDE.map((r) => (
                <tr key={r.size}>
                  <th scope="row">{r.size}</th>
                  <td>{u(r.chest)}</td>
                  <td>{u(r.length)}</td>
                  <td>{u(r.sleeve)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="du-small">Measured flat across the garment and doubled for the chest. Between sizes? Take the larger for the relaxed cut, the smaller for a closer fit.</p>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage({ slug }: { slug: string }) {
  const p = bySlug(slug)!;
  const q = useSearchParams();
  const router = useRouter();
  const { add, wish, toggleWish } = useNomad();
  const ci = Math.max(0, p.colours.findIndex((c) => c.id === q.get("colour")));
  const c = p.colours[ci];
  const [shot, setShot] = useState(0);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [need, setNeed] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [guide, setGuide] = useState(false);
  const closeZoom = useCallback(() => setZoom(false), []);
  const closeGuide = useCallback(() => setGuide(false), []);
  const shots = shotsOf(c);
  const cur = shots[Math.min(shot, shots.length - 1)];
  const liked = wish.includes(p.slug);
  const left = size ? (c.stock[size] ?? 0) : null;
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && (x.category === p.category || x.category === "headwear" || x.category === "accessories")).slice(0, 4);

  const pick = (i: number) => {
    setShot(0);
    router.replace(`${BASE}/product/${p.slug}?colour=${p.colours[i].id}`, { scroll: false });
  };
  const addToBag = () => {
    if (!size) {
      setNeed(true);
      document.querySelector(".du-buy .du-sizes")?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    if (!c.stock[size]) return;
    add(p.slug, c.id, size);
  };

  // arrow keys step through the gallery
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (zoom || guide || (e.target as HTMLElement).closest("input,select,textarea")) return;
      if (e.key === "ArrowRight") setShot((s) => (s + 1) % shots.length);
      if (e.key === "ArrowLeft") setShot((s) => (s - 1 + shots.length) % shots.length);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [shots.length, zoom, guide]);

  return (
    <div className="du-pdp">
      <nav className="du-crumbs" aria-label="Breadcrumb">
        <Link href={`${BASE}/shop`}>Shop</Link>
        <span aria-hidden>/</span>
        <Link href={`${BASE}/shop?c=${p.category}`}>{CATEGORIES.find((x) => x.id === p.category)?.name}</Link>
        <span aria-hidden>/</span>
        <span aria-current="page">{p.name}</span>
      </nav>
      <div className="du-pdp-main">
        <div className="du-gallery">
          <div className="du-thumbs" role="tablist" aria-label="Views">
            {shots.map((s, i) => (
              <button key={s.alt} type="button" role="tab" aria-selected={i === shot} aria-label={s.alt} onClick={() => setShot(i)}>
                <ShotImg shot={s} alt="" sizes="90px" widths={[240]} />
              </button>
            ))}
          </div>
          <button type="button" className="du-stage" onClick={() => setZoom(true)} data-cursor="Zoom" aria-label={`Zoom in: ${cur.alt}`}>
            <span key={cur.src + shot} className="du-stage-img">
              <ShotImg shot={cur} eager sizes="(min-width: 1000px) 55vw, 100vw" widths={[800, 1200, 1600]} />
            </span>
            <span className="du-stage-hint">
              <Icon name="zoom" /> {shot + 1} / {shots.length}
            </span>
          </button>
        </div>

        <div className="du-buy">
          <p className="du-label">{CATEGORIES.find((x) => x.id === p.category)?.name}</p>
          <h1 className="du-buy-h">{p.name}</h1>
          <p className="du-buy-price">{aed(p.price)}</p>
          <p className="du-buy-line">{p.line}</p>

          <div className="du-opt">
            <p className="du-opt-h">
              Colour <span>{c.name}</span>
            </p>
            <div className="du-swatch-row" role="group" aria-label="Colour">
              {p.colours.map((x, i) => (
                <button key={x.id} type="button" aria-pressed={i === ci} aria-label={x.name} onClick={() => pick(i)}>
                  <span>
                    <ShotImg shot={x.shots[0]} alt="" sizes="64px" widths={[240]} />
                  </span>
                  <i style={{ background: x.hex }} />
                </button>
              ))}
            </div>
          </div>

          {p.sizes.length > 1 && (
            <div className="du-opt">
              <p className="du-opt-h">
                Size {size && <span>{size}</span>}
                <button type="button" className="du-link-btn" onClick={() => setGuide(true)}>
                  Size guide
                </button>
              </p>
              <div className={`du-sizes${need ? " is-need" : ""}`} role="group" aria-label="Size">
                {p.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    aria-pressed={size === sz}
                    disabled={!c.stock[sz]}
                    onClick={() => {
                      setSize(sz);
                      setNeed(false);
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
              {need && (
                <p className="du-need" role="alert">
                  Choose a size first.
                </p>
              )}
            </div>
          )}
          {left !== null && <p className={`du-avail is-${stockNote(left).tone}`}>{stockNote(left).text}</p>}

          <div className="du-buy-actions">
            <button type="button" className="du-btn du-btn-full" onClick={addToBag} disabled={left === 0}>
              {left === 0 ? "Sold out in this size" : `Add to bag, ${aed(p.price)}`}
            </button>
            <button type="button" className={`du-wish-btn${liked ? " is-on" : ""}`} aria-pressed={liked} aria-label={liked ? "Remove from wishlist" : "Save to wishlist"} onClick={() => toggleWish(p.slug)}>
              <Icon name={liked ? "heart-on" : "heart"} />
            </button>
          </div>
          <p className="du-small">Free UAE delivery. Returns within 30 days. This is a concept store: nothing is charged and no order is sent.</p>

          <div className="du-acc">
            <details open>
              <summary>The piece</summary>
              <p>{p.story}</p>
              <p>
                <strong>Fit.</strong> {p.fit}
              </p>
            </details>
            <details>
              <summary>Proposed specification</summary>
              {p.spec.map((g) => (
                <div key={g.title} className="du-spec-group">
                  <h3>{g.title}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="du-small">{SPEC_NOTE}</p>
            </details>
            <details>
              <summary>Care</summary>
              <ul>
                {p.care.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </details>
            <details>
              <summary>Delivery and returns</summary>
              <ul>
                {DELIVERY.map((d) => (
                  <li key={d.id}>
                    {d.name}: {d.note}, {d.price ? aed(d.price) : "free"}
                  </li>
                ))}
              </ul>
              <p>Returns within 30 days, unworn with tags, collected free in the UAE.</p>
            </details>
          </div>
        </div>
      </div>

      <section className="du-related" aria-labelledby="du-rel-h">
        <h2 id="du-rel-h" className="du-h2">
          Wear it <em>with</em>
        </h2>
        <div className="du-grid-4">
          {related.map((r) => (
            <ProductCard key={r.slug} p={r} />
          ))}
        </div>
      </section>

      <div className="du-sticky-buy">
        <span>
          <strong>{p.name}</strong>
          <em>{aed(p.price)}</em>
        </span>
        <button type="button" className="du-btn" onClick={addToBag} disabled={left === 0}>
          {size ? "Add to bag" : "Choose size"}
        </button>
      </div>

      {zoom && <Zoom shot={cur} onClose={closeZoom} />}
      {guide && <SizeGuide onClose={closeGuide} />}
    </div>
  );
}
