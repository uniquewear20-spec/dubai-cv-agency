"use client";

// The embroidery studio: pick a piece, its colour and a thread, type up to three initials, and watch them stitched
// under the NOMAD lockup on the photograph itself, in the cloth's own light, with a loupe that shows the stitches
// up close. The design goes into the bag as a note on the line. A concept: nothing is made, sent or charged.

import { useId, useMemo, useState } from "react";
import { aed, bySlug, type Mark, type Product, type Shot } from "@/lib/showcase/nomad";
import { useNomad } from "./store";
import { ShotImg } from "./Shot";

const PIECES = ["ridge-hoodie", "caravan-tee", "oasis-polo", "sirocco-shell"];
const THREADS = [
  { id: "cream", name: "Cream", hex: "#e6dac6", tone: "cream" as const },
  { id: "honey", name: "Honey", hex: "#e2ae5f", tone: "cream" as const, thread: "#eab667" },
  { id: "espresso", name: "Espresso", hex: "#3a2618", tone: "ink" as const, thread: "#3a2618" },
  { id: "black", name: "Black", hex: "#151210", tone: "ink" as const, thread: "#151210" },
];
type Thread = (typeof THREADS)[number];

/** the lockup re-threaded, and the initials stitched just under it */
function design(shot: Shot, thread: Thread, initials: string): { shot: Shot; focus: [number, number] } {
  const m0 = shot.anchor;
  const aspect = shot.aspect ?? 3 / 4;
  if (!m0) return { shot, focus: [0.5, 0.4] };
  // a photograph that already carries the embroidered logo only gets the initials; otherwise the preview stitches both
  const lock: Mark | null = shot.baked ? null : { ...m0, tone: thread.tone, thread: "thread" in thread ? thread.thread : undefined };
  const tw = m0.w * 0.8;
  // the lockup is about 0.86 as tall as wide; the initials 0.42; both measured in the photograph's width
  const dy = aspect * (m0.w * 0.43 + tw * 0.21 + m0.w * 0.12);
  const marks: Mark[] = lock ? [lock] : [];
  if (initials) marks.push({ kind: "text", text: initials, x: m0.x, y: m0.y + dy, w: tw, rot: m0.rot, tone: thread.tone, thread: "thread" in thread ? thread.thread : undefined });
  return { shot: { ...shot, marks }, focus: [m0.x, m0.y + (initials ? dy / 2 : 0)] };
}

export function Studio() {
  const uid = useId();
  const { add } = useNomad();
  const products = useMemo(() => PIECES.map((s) => bySlug(s)).filter(Boolean) as Product[], []);
  const [slug, setSlug] = useState(products[0]?.slug ?? "");
  const p = products.find((x) => x.slug === slug) ?? products[0];
  const [colourId, setColourId] = useState(p?.colours[0]?.id ?? "");
  const c = p?.colours.find((x) => x.id === colourId) ?? p?.colours[0];
  const [threadId, setThreadId] = useState("cream");
  const thread = THREADS.find((x) => x.id === threadId) ?? THREADS[0];
  const [raw, setRaw] = useState("");
  const initials = raw.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
  const [size, setSize] = useState<string | null>(null);
  const [need, setNeed] = useState(false);
  if (!p || !c) return null;
  const front = c.shots[0];
  const { shot, focus } = design(front, thread, initials);
  // the loupe: a tight view on the embroidery, inside the photograph's own crop
  const [vx, vy, vs] = front.view ?? [0, 0, 1];
  const ls = vs * 0.24;
  const loupe: Shot = { ...shot, view: [Math.min(vx + vs - ls, Math.max(vx, vx + focus[0] * vs - ls / 2)), Math.min(vy + vs - ls, Math.max(vy, vy + focus[1] * vs - ls / 2)), ls] };
  // marks are placed in fractions of the whole photograph, the view in fractions of it too: keep marks as they are
  const note = initials ? `Initials ${initials}, ${thread.name.toLowerCase()} thread` : thread.id !== "cream" ? `${thread.name} thread` : undefined;
  const left = size ? (c.stock[size] ?? 0) : null;

  const choose = (s: string) => {
    setSlug(s);
    const np = products.find((x) => x.slug === s);
    setColourId(np?.colours[0]?.id ?? "");
    setSize(null);
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!size) {
      setNeed(true);
      return;
    }
    if (!c.stock[size]) return;
    add(p.slug, c.id, size, 1, note);
  };

  return (
    <section className="du-sec du-studio" aria-labelledby={`${uid}-h`}>
      <div className="du-studio-head">
        <h2 id={`${uid}-h`} className="du-h2">
          The embroidery studio
        </h2>
        <p className="du-lead">Your initials, stitched under the camel in the thread you choose. See them on the piece, in its own light, before it goes in your bag.</p>
      </div>
      <div className="du-studio-grid">
        <div className="du-studio-stage">
          <figure className="du-studio-main">
            <ShotImg shot={shot} sizes="(min-width: 1000px) 46vw, 100vw" widths={[800, 1200, 1600]} alt={`${p.name} in ${c.name}${initials ? `, with ${initials} stitched under the NOMAD mark` : ""}`} />
          </figure>
          <figure className="du-studio-loupe" aria-hidden>
            <ShotImg shot={loupe} sizes="260px" widths={[400, 800]} alt="" />
          </figure>
        </div>

        <form className="du-studio-panel" onSubmit={submit}>
          <fieldset>
            <legend>
              <b>1</b> Piece
            </legend>
            <div className="du-studio-pieces">
              {products.map((x) => (
                <label key={x.slug} className={x.slug === p.slug ? "is-on" : ""}>
                  <input type="radio" name={`${uid}-piece`} value={x.slug} checked={x.slug === p.slug} onChange={() => choose(x.slug)} />
                  <span className="du-studio-thumb">
                    <ShotImg shot={{ ...x.colours[0].shots[0], marks: undefined }} sizes="80px" widths={[240]} alt="" />
                  </span>
                  <span>{x.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>
              <b>2</b> Colour <span>{c.name}</span>
            </legend>
            <div className="du-studio-dots">
              {p.colours.map((x) => (
                <label key={x.id} title={x.name}>
                  <input type="radio" name={`${uid}-colour`} value={x.id} checked={x.id === c.id} onChange={() => setColourId(x.id)} />
                  <span style={{ background: x.hex }} />
                  <span className="du-sr">{x.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>
              <b>3</b> Thread <span>{thread.name}</span>
            </legend>
            <div className="du-studio-dots">
              {THREADS.map((x) => (
                <label key={x.id} title={x.name}>
                  <input type="radio" name={`${uid}-thread`} value={x.id} checked={x.id === thread.id} onChange={() => setThreadId(x.id)} />
                  <span style={{ background: x.hex }} />
                  <span className="du-sr">{x.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="du-studio-field">
            <label htmlFor={`${uid}-ini`}>
              <b>4</b> Initials <span>Up to three letters</span>
            </label>
            <input id={`${uid}-ini`} className="du-studio-ini" value={raw} onChange={(e) => setRaw(e.target.value.replace(/[^A-Za-z]/g, "").slice(0, 3))} maxLength={3} autoComplete="off" spellCheck={false} placeholder="ABC" aria-describedby={`${uid}-ini-h`} />
            <p id={`${uid}-ini-h`} className="du-small">
              Letters A to Z. Leave it empty for the mark alone.
            </p>
          </div>

          <fieldset>
            <legend>
              <b>5</b> Size
            </legend>
            <div className={`du-sizes du-studio-sizes${need ? " is-need" : ""}`} role="group" aria-label="Size">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === s}
                  disabled={!c.stock[s]}
                  onClick={() => {
                    setSize(s);
                    setNeed(false);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            {need && (
              <p className="du-need" role="alert">
                Choose a size to add it to your bag.
              </p>
            )}
            {left !== null && left > 0 && left < 3 && <p className="du-small">Only {left} left in this size.</p>}
          </fieldset>

          <div className="du-studio-sum">
            <p>
              <strong>{p.name}</strong>
              <span>
                {c.name}
                {note ? `, ${note.charAt(0).toLowerCase()}${note.slice(1)}` : ""}
              </span>
            </p>
            <button type="submit" className="du-btn" disabled={left === 0}>
              Add to bag, {aed(p.price)}
            </button>
          </div>
          <p className="du-small">A concept store: the embroidery is a preview, and nothing is made, sent or charged.</p>
        </form>
      </div>
    </section>
  );
}
