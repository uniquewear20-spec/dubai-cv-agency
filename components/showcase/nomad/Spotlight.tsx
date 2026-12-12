"use client";

// The footwear spotlight: one shoe at a time, floating in a shaft of light on a dark stage. Scroll walks it
// through three moments (the shoe and the wordmark, the materials written large beside it, then the story and
// details); the arrows step to the next shoe in the range with a counter, like a product launch page.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { aed, bySlug } from "@/lib/showcase/nomad";
import { SPOTLIGHT } from "@/lib/showcase/nomad-spotlight";
import { BASE } from "./Chrome";
import { Wordmark } from "./Brand";
import { useNomad } from "./store";

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function Spotlight() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const { setQuick } = useNomad();
  const shoes = SPOTLIGHT.filter((s) => s.src && bySlug(s.slug));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const span = el.offsetHeight - window.innerHeight;
        const p = span > 0 ? clamp(-r.top / span) : 0;
        el.style.setProperty("--p", p.toFixed(4));
        el.style.setProperty("--a", clamp((p - 0.12) / 0.28).toFixed(4));
        el.style.setProperty("--b", clamp((p - 0.3) / 0.26).toFixed(4));
        el.style.setProperty("--c", clamp((p - 0.62) / 0.2).toFixed(4));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  if (!shoes.length) return null;
  const s = shoes[i % shoes.length];
  const p = bySlug(s.slug)!;
  const step = (d: number) => {
    setDir(d);
    setI((v) => (v + d + shoes.length) % shoes.length);
  };
  const n = (k: number) => String(k).padStart(3, "0");

  return (
    <section className="du-spot" ref={ref} aria-labelledby="du-spot-h" style={{ ["--n" as string]: shoes.length }}>
      <div className="du-spot-pin">
        <i className="du-spot-beams" aria-hidden />
        <div className="du-spot-mark" aria-hidden>
          <Wordmark width="100%" />
        </div>
        <figure className="du-spot-shoe" key={s.slug} data-dir={dir}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.src} alt={s.alt} draggable={false} decoding="async" />
        </figure>
        <h2 id="du-spot-h" className="du-spot-words" aria-label={s.words.join(" ")}>
          {s.words.map((w, k) => (
            <span key={k} style={{ ["--k" as string]: k, ["--x" as string]: s.offsets[k] ?? 0 }} aria-hidden>
              {w}
            </span>
          ))}
        </h2>
        <div className="du-spot-spec">
          <p className="du-spot-name">
            <span>{p.name}</span>
            <span>{s.code}</span>
          </p>
          <div className="du-spot-cols">
            <div>
              <h3>Story</h3>
              <p>{p.story}</p>
            </div>
            <div>
              <h3>Details</h3>
              <ul>
                {p.fabric.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="du-spot-buy">
            <span>{aed(p.price)}</span>
            <Link href={`${BASE}/product/${p.slug}`} className="du-spot-find">
              Find yours
            </Link>
            <button type="button" className="du-spot-quick" onClick={() => setQuick(p.slug)}>
              Choose a size
            </button>
          </div>
        </div>
        <nav className="du-spot-nav" aria-label="Shoes">
          <button type="button" onClick={() => step(-1)} aria-label="Previous shoe">
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M10 3 5 8l5 5" />
            </svg>
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next shoe">
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="m6 3 5 5-5 5" />
            </svg>
          </button>
          <span className="du-spot-count" aria-live="polite">
            {n(i + 1)}/{shoes.length}
          </span>
          <span className="du-spot-label">{p.name}</span>
        </nav>
      </div>
    </section>
  );
}
