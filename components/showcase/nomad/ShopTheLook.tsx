"use client";

// Shop the look: the uniforms stand in a row on a pale studio floor, head to toe. Each piece carries a pin; tap
// it and the piece opens beside the figure with its price, colour and add-to-bag. A numbered timeline under the
// row follows the scroll and jumps to a look.

import Link from "next/link";
import { prefersLessMotion } from "./motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { aed, bySlug } from "@/lib/showcase/nomad";
import { LOOKS } from "@/lib/showcase/nomad-looks";
import { BASE } from "./Chrome";
import { useCutLooks } from "./Runway";
import { MarkArt, ShotImg } from "./Shot";
import { useNomad } from "./store";

type Open = { look: string; slug: string } | null;

export function ShopTheLook({ who }: { who?: "him" | "her" } = {}) {
  const mine = useMemo(() => (who ? LOOKS.filter((l) => l.who === who) : LOOKS), [who]);
  const looks = useCutLooks(mine);
  const { add, setQuick } = useNomad();
  const rowRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Open>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [added, setAdded] = useState<string | null>(null);

  // follow the row's scroll for the timeline
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const on = () => {
      const max = row.scrollWidth - row.clientWidth;
      const p = max > 0 ? row.scrollLeft / max : 0;
      setProgress(p);
      const figs = [...row.querySelectorAll<HTMLElement>(".du-stl-fig")];
      const mid = row.scrollLeft + row.clientWidth / 2;
      let best = 0, bd = Infinity;
      figs.forEach((f, i) => {
        const d = Math.abs(f.offsetLeft + f.offsetWidth / 2 - mid);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      setActive(best);
    };
    on();
    row.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      row.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [looks]);

  // close the card on Escape or a click elsewhere
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const down = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest(".du-stl-card") && !t.closest(".du-stl-pin")) setOpen(null);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", down);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", down);
    };
  }, [open]);

  const go = (i: number) => {
    const row = rowRef.current;
    const f = row?.querySelectorAll<HTMLElement>(".du-stl-fig")[i];
    if (!row || !f) return;
    const reduce = prefersLessMotion();
    row.scrollTo({ left: f.offsetLeft + f.offsetWidth / 2 - row.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
  };

  const n = looks?.length ?? 0;
  return (
    <section className="du-stl" aria-labelledby="du-stl-h">
      <div className="du-stl-head">
        <h2 id="du-stl-h" className="du-stl-title">Shop the look.</h2>
        <p className="du-stl-sub">Dressed head to toe. Tap a pin to see the piece.</p>
      </div>
      <div className="du-stl-row" ref={rowRef} aria-busy={!looks}>
        {(looks ?? []).map((l, i) => (
          <figure key={l.id} className="du-stl-fig" data-active={i === active || undefined}>
            <div className="du-stl-body">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.cut} alt={l.alt} draggable={false} decoding="async" />
              {l.marks?.map((m, k) => <MarkArt key={k} m={m} />)}
              <i className="du-stl-floor" aria-hidden />
              {l.pieces.map((pc) => {
                const p = bySlug(pc.slug);
                if (!p) return null;
                const isOpen = open?.look === l.id && open.slug === pc.slug;
                const left = pc.pin[0] > 0.5;
                return (
                  <div key={pc.slug} className="du-stl-pinwrap" style={{ left: `${pc.pin[0] * 100}%`, top: `${pc.pin[1] * 100}%` }}>
                    <button
                      type="button"
                      className="du-stl-pin"
                      aria-expanded={isOpen}
                      aria-label={`${p.name}, ${aed(p.price)}`}
                      onClick={() => setOpen(isOpen ? null : { look: l.id, slug: pc.slug })}
                    >
                      <span aria-hidden>+</span>
                    </button>
                    {isOpen && (
                      <div className={`du-stl-card${left ? " is-left" : ""}`} role="dialog" aria-label={p.name}>
                        <Link href={`${BASE}/product/${p.slug}`} className="du-stl-card-img" tabIndex={-1}>
                          <ShotImg shot={p.colours[0].shots[0]} sizes="160px" widths={[320]} alt="" />
                        </Link>
                        <div className="du-stl-card-meta">
                          <Link href={`${BASE}/product/${p.slug}`} className="du-stl-card-name">
                            {p.name}
                          </Link>
                          <span className="du-stl-card-price">{aed(p.price)}</span>
                          <span className="du-stl-card-col">{p.colours[0].name}</span>
                          <button
                            type="button"
                            className="du-stl-card-add"
                            onClick={() => {
                              if (p.sizes.length === 1) {
                                add(p.slug, p.colours[0].id, p.sizes[0]);
                                setAdded(p.slug);
                                window.setTimeout(() => setAdded((a) => (a === p.slug ? null : a)), 1600);
                              } else setQuick(p.slug);
                            }}
                          >
                            {added === p.slug ? "Added" : p.sizes.length === 1 ? "Add to bag" : "Choose a size"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <figcaption>
              <span>{String(i + 1).padStart(2, "0")}</span> {l.name}
            </figcaption>
          </figure>
        ))}
      </div>
      {n > 1 && (
        <nav className="du-stl-time" aria-label="Looks">
          <i className="du-stl-time-fill" style={{ transform: `scaleX(${Math.max(0.04, progress)})` }} aria-hidden />
          {(looks ?? []).map((l, i) => (
            <button key={l.id} type="button" aria-current={i === active || undefined} onClick={() => go(i)} aria-label={`Look ${i + 1}: ${l.name}`}>
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </nav>
      )}
    </section>
  );
}
