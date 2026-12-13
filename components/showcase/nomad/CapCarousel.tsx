"use client";

// Caps and knits: the headwear range on one turning stage. The piece in front sets the light of the room (the
// stage takes on its colour) while its neighbours wait at the sides. Colour dots, arrows, a swipe or the arrow
// keys turn it; the piece in front opens its page or goes straight to the bag.

import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { aed, PRODUCTS, shotsOf } from "@/lib/showcase/nomad";
import { BASE } from "./Chrome";
import { ShotImg } from "./Shot";
import { useNomad } from "./store";
import { useLessMotion } from "./motion";

const ITEMS = PRODUCTS.filter((p) => p.category === "headwear").flatMap((p) =>
  p.colours.map((c) => ({ key: `${p.slug}-${c.id}`, p, c, shot: shotsOf(c)[0] })).filter((it) => it.shot?.src),
);

export function CapCarousel() {
  const [i, setI] = useState(0);
  const less = useLessMotion();
  const down = useRef<number | null>(null);
  const { setQuick } = useNomad();
  const n = ITEMS.length;
  if (n < 2) return null;
  const cur = ITEMS[i];
  const go = (k: number) => setI(((k % n) + n) % n);
  // nearest way round to each card, so the ring turns the short way
  const off = (k: number) => {
    let d = k - i;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
  };
  const onDown = (e: PointerEvent) => { down.current = e.clientX; };
  const onUp = (e: PointerEvent) => {
    if (down.current === null) return;
    const dx = e.clientX - down.current;
    down.current = null;
    if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      className={`du-caps${less ? " is-still" : ""}`}
      aria-labelledby="du-caps-h"
      aria-roledescription="carousel"
      style={{ ["--cap" as string]: cur.c.hex }}
      onKeyDown={onKey}
    >
      <div className="du-caps-head">
        <h2 id="du-caps-h" className="du-h2">Caps and knits</h2>
        <p>Five pieces for the head, dyed to sit with the rest of the collection.</p>
        <div className="du-caps-arrows">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous piece">
            <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>
          </button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next piece">
            <svg viewBox="0 0 16 16" aria-hidden><path d="m6 3 5 5-5 5" /></svg>
          </button>
        </div>
      </div>

      <div className="du-caps-stage" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => (down.current = null)}>
        {ITEMS.map((it, k) => {
          const d = off(k);
          const far = Math.abs(d) > 1;
          return (
            <button
              type="button"
              key={it.key}
              className={`du-caps-card${d === 0 ? " is-front" : ""}`}
              style={{ ["--d" as string]: d, ["--ad" as string]: Math.abs(d) }}
              onClick={() => go(k)}
              tabIndex={d === 0 || far ? -1 : 0}
              aria-hidden={d !== 0 && far ? true : undefined}
              aria-label={d === 0 ? `${it.p.name} in ${it.c.name.toLowerCase()}` : `Show the ${it.p.name}`}
            >
              <ShotImg shot={it.shot} sizes="(min-width: 900px) 30vw, 70vw" widths={[600, 900, 1200]} alt={it.shot.alt} />
            </button>
          );
        })}
      </div>

      <div className="du-caps-info" aria-live="polite">
        <p className="du-caps-name">{cur.p.name}</p>
        <p className="du-caps-meta">
          <span>{cur.c.name}</span>
          <span>{aed(cur.p.price)}</span>
        </p>
        <div className="du-caps-buy">
          <Link href={`${BASE}/product/${cur.p.slug}`}>View details</Link>
          <button type="button" onClick={() => setQuick(cur.p.slug)}>Quick add</button>
        </div>
      </div>

      <div className="du-caps-dots" role="group" aria-label="Pieces by colour">
        {ITEMS.map((it, k) => (
          <button
            type="button"
            key={it.key}
            aria-pressed={k === i}
            aria-label={`${it.p.name}, ${it.c.name}`}
            title={`${it.p.name}, ${it.c.name}`}
            onClick={() => go(k)}
            style={{ ["--dot" as string]: it.c.hex }}
          />
        ))}
      </div>
    </section>
  );
}
