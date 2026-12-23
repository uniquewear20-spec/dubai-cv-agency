"use client";

// The Dune Runner, close: one large picture that changes with the part you ask about.
import Link from "next/link";
import { useState } from "react";
import { aed, bySlug } from "@/lib/showcase/nomad/pieces";
import { BASE, Pic, useIn } from "./ui";

const PARTS = [
  { view: "dune-runner-air", name: "The whole shoe", text: "Sand suede over cream mesh, low and light, with a webbing loop at the heel to pull it on." },
  { view: "dune-runner-light", name: "The sole", text: "Its side wall rises and falls the way a ridge line does. No two waves are the same height." },
  { view: "dune-runner-heel", name: "The heel", text: "The camel stitched in ivory on the suede, small, on both sides." },
  { view: "dune-runner-sole", name: "Underneath", text: "Gum rubber, cut in short blocks for loose ground." },
];

export default function Runner() {
  const [at, setAt] = useState(0);
  const ref = useIn<HTMLElement>();
  const p = bySlug("dune-runner")!;
  return (
    <section className="nm-run" ref={ref} aria-label="Dune Runner">
      <div className="nm-run-pics">
        {PARTS.map((x, i) => (
          <Pic key={x.view} view={x.view} sizes="100vw" className={i === at ? "is-on" : undefined} alt={i === at ? undefined : ""} />
        ))}
      </div>
      <div className="nm-run-text">
        <h2 className="nm-big">Dune Runner</h2>
        <div className="nm-run-parts">
          {PARTS.map((x, i) => (
            <button key={x.view} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
              {x.name}
            </button>
          ))}
        </div>
        <p aria-live="polite">{PARTS[at].text}</p>
        <Link href={`${BASE}/product/dune-runner/`} className="nm-btn">
          See the shoe, {aed(p.price)}
        </Link>
      </div>
    </section>
  );
}
