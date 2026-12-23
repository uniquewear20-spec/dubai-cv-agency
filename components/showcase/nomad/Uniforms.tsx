"use client";

// Six uniforms standing in the evening light. Choose a figure and it steps forward; every piece on it can be opened from
// the figure or from the list, and the whole uniform goes into the bag in one size.
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { LOOKS, ONE, SIZES, aed, bySlug } from "@/lib/showcase/nomad/pieces";
import { useNomad } from "./store";
import { BASE, Pic } from "./ui";

const SHOE: Record<string, string> = { XS: "39", S: "40", M: "42", L: "43", XL: "44", XXL: "45" };

export default function Uniforms({ page = false }: { page?: boolean }) {
  const [at, setAt] = useState(1);
  const [size, setSize] = useState("M");
  const [over, setOver] = useState<string | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const { addMany } = useNomad();
  const look = LOOKS[at];
  const parts = useMemo(() => look.parts.map((x) => bySlug(x.slug)!), [look]);
  const fit = (slug: string) => {
    const p = bySlug(slug)!;
    const s = p.sizes[0] === ONE ? ONE : p.category === "footwear" ? SHOE[size] : size;
    return p.sizes.includes(s) && (p.stock[s] ?? 0) > 0 ? s : null;
  };
  const ready = parts.filter((p) => fit(p.slug));
  const missing = parts.filter((p) => !fit(p.slug));
  const total = ready.reduce((a, p) => a + p.price, 0);
  const H = page ? "h1" : "h2";
  return (
    <section className={`nm-uni${page ? " is-page" : ""}`} aria-label="Uniforms">
      <div className="nm-uni-stage">
        <div className="nm-uni-row" ref={row} role="group" aria-label="Choose a uniform">
          {LOOKS.map((l, i) => (
            <div key={l.id} className="nm-uni-fig" data-on={i === at ? "1" : undefined} style={{ "--d": i - at } as React.CSSProperties}>
              <button type="button" aria-pressed={i === at} aria-label={l.name} onClick={() => setAt(i)}>
                <Pic view={l.view} cut sizes="(max-width: 760px) 60vw, 30vw" alt="" draggable={false} />
              </button>
              {i === at &&
                l.parts.map((x) => {
                  const p = bySlug(x.slug)!;
                  return (
                    <Link key={x.slug} href={`${BASE}/product/${x.slug}/`} className="nm-dot" data-on={over === x.slug ? "1" : undefined} style={{ left: `${x.at[0] * 100}%`, top: `${x.at[1] * 100}%` }} aria-label={`${p.name}, ${aed(p.price)}`} onPointerEnter={() => setOver(x.slug)} onPointerLeave={() => setOver(null)}>
                      <i aria-hidden="true" />
                    </Link>
                  );
                })}
            </div>
          ))}
        </div>
      </div>
      <div className="nm-uni-side">
        <H className="nm-mid">{page ? "Six uniforms" : "Dressed, head to foot"}</H>
        <div aria-live="polite">
          <h3>{look.name}</h3>
          <p>{look.line}</p>
        </div>
        <ul>
          {parts.map((p) => (
            <li key={p.slug} data-on={over === p.slug ? "1" : undefined} onPointerEnter={() => setOver(p.slug)} onPointerLeave={() => setOver(null)}>
              <Link href={`${BASE}/product/${p.slug}/`}>{p.name}</Link>
              <span className="nm-small">{fit(p.slug) ? (fit(p.slug) === ONE ? "" : fit(p.slug)) : `Not in ${size}`}</span>
              <span className="nm-num">{aed(p.price)}</span>
            </li>
          ))}
        </ul>
        <div className="nm-uni-buy">
          <label>
            <span>Your size</span>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              {SIZES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button type="button" className="nm-btn" disabled={!ready.length} onClick={() => addMany(ready.map((p) => ({ slug: p.slug, size: fit(p.slug)! })))}>
            {missing.length ? `Add ${ready.length} of ${parts.length}` : "Add the uniform"}, {aed(total)}
          </button>
        </div>
        <div className="nm-uni-pick" role="group" aria-label="Uniforms">
          {LOOKS.map((l, i) => (
            <button key={l.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
              {l.name.replace(/^The /, "").replace(/ uniform/, "").replace(", hers", ", hers")}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
