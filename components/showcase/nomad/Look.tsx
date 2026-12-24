"use client";

// Shop the look: every piece of a uniform in one panel, each with its own size, any of them left out, all of them into the
// bag at once.
import Link from "next/link";
import { useState } from "react";
import { LOOKS, ONE, aed, bySlug, type Look, type Piece } from "@/lib/showcase/nomad/pieces";
import { Sheet } from "./Sheet";
import { useNomad } from "./store";
import { BASE, Pic } from "./ui";

/** The size most people start from, if there is one left. */
const first = (p: Piece) => (p.sizes[0] === ONE ? (p.stock[ONE] ? ONE : "") : (["M", "42", "L", "S", "43", "41"].find((s) => p.sizes.includes(s) && p.stock[s]) ?? p.sizes.find((s) => p.stock[s]) ?? ""));

export function LookPanel() {
  const { look, setLook } = useNomad();
  const l = look === null ? undefined : LOOKS[look];
  return (
    <Sheet open={!!l} close={() => setLook(null)} label={l?.name ?? "Shop the look"} kind="side">
      {l && <Body key={l.id} l={l} />}
    </Sheet>
  );
}

function Body({ l }: { l: Look }) {
  const { addMany, setLook } = useNomad();
  const parts = l.parts.map((x) => bySlug(x.slug)!);
  const [size, setSize] = useState<Record<string, string>>(() => Object.fromEntries(parts.map((p) => [p.slug, first(p)])));
  const [out, setOut] = useState<string[]>([]);
  const chosen = parts.filter((p) => size[p.slug] && !out.includes(p.slug));
  const total = chosen.reduce((a, p) => a + p.price, 0);
  return (
    <>
      <div className="nm-panel-body">
        <p className="nm-look-line">{l.line}</p>
        <ul className="nm-lines nm-look-lines">
          {parts.map((p) => {
            const on = !!size[p.slug] && !out.includes(p.slug);
            return (
              <li key={p.slug} data-off={on ? undefined : "1"}>
                <Link href={`${BASE}/product/${p.slug}/`} className="nm-tile" onClick={() => setLook(null)} tabIndex={-1} aria-hidden="true">
                  <Pic view={p.stand} cut sizes="120px" alt="" />
                </Link>
                <div>
                  <Link href={`${BASE}/product/${p.slug}/`} onClick={() => setLook(null)}>
                    <b>{p.name}</b>
                  </Link>
                  <p className="nm-small">{p.colour.name}</p>
                  {p.sizes[0] === ONE ? (
                    <p className="nm-small">{size[p.slug] ? "One size" : "Sold out"}</p>
                  ) : (
                    <select aria-label={`Size of ${p.name}`} value={size[p.slug]} onChange={(e) => setSize((s) => ({ ...s, [p.slug]: e.target.value }))}>
                      {p.sizes.map((s) => (
                        <option key={s} value={s} disabled={!p.stock[s]}>
                          {p.stock[s] ? s : `${s}, sold out`}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
                <div className="nm-look-end">
                  <span className="nm-num">{aed(p.price)}</span>
                  <button type="button" className="nm-link" aria-pressed={!on} disabled={!size[p.slug]} onClick={() => setOut((o) => (o.includes(p.slug) ? o.filter((x) => x !== p.slug) : [...o, p.slug]))}>
                    {on ? "Leave out" : "Put back"}
                    <span className="nm-vh"> {p.name}</span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="nm-panel-foot">
        <p>
          <span>{chosen.length === parts.length ? "The whole uniform" : `${chosen.length} of ${parts.length} pieces`}</span>
          <b className="nm-num">{aed(total)}</b>
        </p>
        <button
          type="button"
          className="nm-btn nm-btn-full"
          disabled={!chosen.length}
          onClick={() => {
            setLook(null);
            addMany(chosen.map((p) => ({ slug: p.slug, size: size[p.slug] })));
          }}
        >
          Add to bag
        </button>
        <p className="nm-small">A concept store: nothing is charged and nothing is sent.</p>
      </div>
    </>
  );
}
