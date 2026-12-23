"use client";

// One piece, whole: it stands in the sky of its hour with everything needed to choose it beside it; below come its
// photographs, its mark, what it is made of, what it is worn with.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FlipGallery } from "@/components/ui/flip-gallery";
import { ALL_VIEWS, pic } from "@/lib/showcase/nomad/photos";
import { HOURS, LOOKS, ONE, PIECES, SIZE_GUIDE, SPEC_NOTE, aed, categoryOf, unitsOf, type Piece } from "@/lib/showcase/nomad/pieces";
import { Card, Sizes, stockNote } from "./Chrome";
import { heightOf } from "./Hours";
import { Sheet } from "./Sheet";
import { useNomad } from "./store";
import { BASE, Icon, Pic, clamp, isCalm } from "./ui";

export default function Product({ p }: { p: Piece }) {
  const { add, saved, toggleSaved } = useNomad();
  const single = p.sizes[0] === ONE;
  const [size, setSize] = useState<string | null>(single ? ONE : null);
  const [ask, setAsk] = useState(false);
  const [guide, setGuide] = useState(false);
  const [zoom, setZoom] = useState<number | null>(null);
  const [bar, setBar] = useState(false);
  const buy = useRef<HTMLButtonElement>(null);
  const sizeBox = useRef<HTMLDivElement>(null);
  const fig = useRef<HTMLDivElement>(null);
  const hour = HOURS.find((h) => h.id === p.hour)!;
  const kept = saved.includes(p.slug);
  const out = size ? !p.stock[size] : unitsOf(p) === 0;
  const looks = LOOKS.filter((l) => l.parts.some((x) => x.slug === p.slug));
  const next = useMemo(() => PIECES.filter((x) => x.slug !== p.slug && x.hour === p.hour && x.category !== p.category).concat(PIECES.filter((x) => x.slug !== p.slug && x.category === p.category)).slice(0, 4), [p]);

  useEffect(() => {
    const el = buy.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const put = () => {
    if (!size) {
      setAsk(true);
      sizeBox.current?.scrollIntoView({ block: "center", behavior: isCalm() ? "auto" : "smooth" });
      sizeBox.current?.querySelector("button")?.focus({ preventScroll: true });
      return;
    }
    add(p.slug, size);
  };
  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !fig.current || isCalm()) return;
    const r = e.currentTarget.getBoundingClientRect();
    fig.current.style.setProperty("--rx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    fig.current.style.setProperty("--ry", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const items = useMemo(() => p.views.map((v, i) => ({ src: pic(v, 840), alt: ALL_VIEWS[v].alt, title: ALL_VIEWS[v].name ?? (i ? "View" : "Front") })), [p]);

  return (
    <article className="nm-prod" style={{ "--s1": hour.sky[0], "--s2": hour.sky[1], "--s3": hour.sky[2] } as React.CSSProperties} data-night={p.hour === "night" ? "1" : undefined}>
      <div className="nm-prod-top">
        <div className="nm-prod-stage" onPointerMove={tilt}>
          <p className="nm-prod-hour">
            <Link href={`${BASE}/shop/?hour=${hour.id}`}>
              {hour.name}, <span className="nm-num">{hour.clock}</span>
            </Link>
          </p>
          <div className={`nm-prod-fig${p.slug === "shamal-scarf" ? " is-hung" : ""}`} ref={fig} style={{ "--tall": clamp(heightOf(p), 0.46, 1.1) } as React.CSSProperties}>
            <Pic view={p.stand} cut sizes="(max-width: 1020px) 90vw, 58vw" eager />
          </div>
          <button type="button" className="nm-prod-look" onClick={() => setZoom(p.views.indexOf(p.mark.view))}>
            <Pic view={p.mark.view} sizes="120px" alt="" />
            <span>See the mark</span>
          </button>
        </div>
        <div className="nm-prod-buy">
          <p className="nm-small">
            <Link href={`${BASE}/shop/?c=${p.category}`} className="nm-link">
              {categoryOf(p.category).name}
            </Link>
          </p>
          <h1>{p.name}</h1>
          <p className="nm-prod-price nm-num">{aed(p.price)}</p>
          <p>{p.line}</p>
          <p className="nm-prod-colour">
            <i style={{ background: p.colour.hex }} aria-hidden="true" />
            {p.colour.name}
          </p>
          <div ref={sizeBox} className="nm-prod-size" data-ask={ask && !size ? "1" : undefined}>
            <div className="nm-prod-size-top">
              <span role="status">{single ? stockNote(p, ONE) : size ? `${size}: ${stockNote(p, size).toLowerCase()}` : ask ? "Choose a size first" : "Size"}</span>
              {!single && (
                <button type="button" className="nm-link" onClick={() => setGuide(true)}>
                  Size guide
                </button>
              )}
            </div>
            <Sizes
              p={p}
              size={size}
              pick={(s) => {
                setSize(s);
                setAsk(false);
              }}
            />
            <p className="nm-small">{p.fit}</p>
          </div>
          <div className="nm-prod-act">
            <button type="button" className="nm-btn nm-btn-full" ref={buy} onClick={put} disabled={out && !!size}>
              {size && out ? "Sold out in this size" : "Add to bag"}
            </button>
            <button type="button" className="nm-icon-btn" aria-pressed={kept} aria-label={kept ? "Remove from saved" : "Save this piece"} onClick={() => toggleSaved(p.slug)}>
              <Icon name="heart" fill={kept} />
            </button>
          </div>
          <ul className="nm-prod-terms nm-small">
            <li>Free delivery in the UAE, two to three working days</li>
            <li>Returns within 30 days</li>
            <li>A concept store: nothing is charged or sent</li>
          </ul>
        </div>
      </div>

      <section className="nm-sec nm-prod-story">
        <p className="nm-mid">{p.story}</p>
      </section>

      <section className="nm-prod-views" aria-label="Photographs">
        <FlipGallery items={items} interval={0} className="nm-flip" label={`${p.name}: photographs`} openLabel="Look closer" onOpen={(i) => setZoom(i)} render={(i) => <Pic view={p.views[i]} sizes="(max-width: 760px) 100vw, 70vw" className="nm-flip-pic" alt="" />} />
      </section>

      <section className="nm-prod-mark">
        <button type="button" onClick={() => setZoom(p.views.indexOf(p.mark.view))} aria-label="Look closer at the mark">
          <Pic view={p.mark.view} sizes="(max-width: 1020px) 100vw, 55vw" />
        </button>
        <div>
          <h2 className="nm-mid">The mark on this piece</h2>
          <p>
            {p.mark.how}. {p.mark.where}.
          </p>
          <Link href={`${BASE}/craft/`} className="nm-link">
            How the mark is made
          </Link>
        </div>
      </section>

      <section className="nm-sec nm-prod-facts">
        <h2 className="nm-mid">What it is made of</h2>
        <div>
          {p.spec.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3>Care</h3>
            <ul>
              {p.care.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="nm-small">{SPEC_NOTE}</p>
      </section>

      {looks.length > 0 && (
        <section className="nm-prod-looks" aria-label="Worn with" data-n={Math.min(3, looks.length)}>
          <div>
            <h2 className="nm-mid">Worn with</h2>
            <p>
              {looks[0].name}: {looks[0].line.charAt(0).toLowerCase() + looks[0].line.slice(1)}
            </p>
            <ul>
              {looks[0].parts
                .filter((x) => x.slug !== p.slug)
                .map((x) => {
                  const o = PIECES.find((y) => y.slug === x.slug)!;
                  return (
                    <li key={x.slug}>
                      <Link href={`${BASE}/product/${o.slug}/`} className="nm-link">
                        {o.name}
                      </Link>
                      <span className="nm-num">{aed(o.price)}</span>
                    </li>
                  );
                })}
            </ul>
            <Link href={`${BASE}/lookbook/`} className="nm-btn nm-btn-line">
              See all six uniforms
            </Link>
          </div>
          {looks.slice(0, 3).map((l) => (
            <Pic key={l.id} view={l.view} cut sizes="(max-width: 760px) 50vw, 22vw" />
          ))}
        </section>
      )}

      <section className="nm-sec nm-prod-next">
        <h2 className="nm-mid">For the same hour</h2>
        <ul className="nm-grid">
          {next.map((x) => (
            <li key={x.slug}>
              <Card p={x} />
            </li>
          ))}
        </ul>
      </section>

      <div className="nm-prod-bar" data-on={bar ? "1" : undefined} inert={!bar}>
        <span className="nm-tile">
          <Pic view={p.stand} cut sizes="60px" alt="" />
        </span>
        <p>
          <b>{p.name}</b>
          <span className="nm-num">
            {aed(p.price)}
            {size && !single ? `, ${size}` : ""}
          </span>
        </p>
        <button type="button" className="nm-btn" onClick={put} disabled={out && !!size}>
          {size ? (out ? "Sold out" : "Add to bag") : "Choose a size"}
        </button>
      </div>

      <Zoom views={p.views} at={zoom} set={setZoom} name={p.name} />
      <Guide open={guide} close={() => setGuide(false)} shoes={p.category === "footwear"} pick={(s) => (setSize(s), setAsk(false), setGuide(false))} sizes={p.sizes} />
    </article>
  );
}

/* ------------------------------------------------------------------ look closer */

function Zoom({ views, at, set, name }: { views: string[]; at: number | null; set: (i: number | null) => void; name: string }) {
  const [near, setNear] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const i = at ?? 0;
  const go = useCallback(
    (n: number) => {
      setNear(false);
      set((n + views.length) % views.length);
    },
    [set, views.length],
  );
  useEffect(() => {
    if (at === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(at + 1);
      if (e.key === "ArrowLeft") go(at - 1);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [at, go]);
  const flip = (e: React.MouseEvent) => {
    const el = box.current!;
    const im = el.querySelector("img")!;
    const r = im.getBoundingClientRect();
    const fx = clamp((e.clientX - r.left) / r.width);
    const fy = clamp((e.clientY - r.top) / r.height);
    const to = !near;
    setNear(to);
    if (to)
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const n = im.getBoundingClientRect();
          el.scrollLeft = fx * n.width - el.clientWidth / 2;
          el.scrollTop = fy * n.height - el.clientHeight / 2;
        }),
      );
  };
  return (
    <Sheet open={at !== null} close={() => (setNear(false), set(null))} label={`${name}, close up`} kind="centre" title={<p className="nm-zoom-name">{ALL_VIEWS[views[i]].alt}</p>}>
      <div className="nm-zoom" data-near={near ? "1" : undefined}>
        <div className="nm-zoom-box" ref={box}>
          {at !== null && (
            <button type="button" onClick={flip} aria-label={near ? "Smaller" : "Larger"}>
              <Pic key={views[i]} view={views[i]} sizes={near ? "240vw" : "100vw"} zoom eager />
            </button>
          )}
        </div>
        <div className="nm-zoom-nav">
          <button type="button" className="nm-icon-btn" onClick={() => go(i - 1)} aria-label="Picture before">
            <Icon name="left" />
          </button>
          <span className="nm-num">
            {i + 1} of {views.length}
          </span>
          <button type="button" className="nm-icon-btn" onClick={() => go(i + 1)} aria-label="Next picture">
            <Icon name="right" />
          </button>
        </div>
      </div>
    </Sheet>
  );
}

/* ------------------------------------------------------------------ sizes in centimetres and inches */

const FEET = [
  ["39", "24.5", "6"], ["40", "25", "6.5"], ["41", "26", "7.5"], ["42", "26.5", "8"], ["43", "27.5", "9"], ["44", "28", "9.5"], ["45", "29", "10.5"], ["46", "29.5", "11"],
] as const;

export function SizeTable({ inch }: { inch: boolean }) {
  const v = (n: number) => (inch ? (n / 2.54).toFixed(1) : String(n));
  return (
    <table className="nm-table nm-num">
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
            <td>{v(r.chest)}</td>
            <td>{v(r.length)}</td>
            <td>{v(r.sleeve)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function ShoeTable({ inch }: { inch: boolean }) {
  return (
    <table className="nm-table nm-num">
      <thead>
        <tr>
          <th scope="col">EU</th>
          <th scope="col">UK</th>
          <th scope="col">Foot, {inch ? "in" : "cm"}</th>
        </tr>
      </thead>
      <tbody>
        {FEET.map(([eu, cm, uk]) => (
          <tr key={eu}>
            <th scope="row">{eu}</th>
            <td>{uk}</td>
            <td>{inch ? (Number(cm) / 2.54).toFixed(1) : cm}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Guide({ open, close, shoes, sizes, pick }: { open: boolean; close: () => void; shoes: boolean; sizes: readonly string[]; pick: (s: string) => void }) {
  const [inch, setInch] = useState(false);
  const [chest, setChest] = useState("");
  const cm = Number(chest) * (inch ? 2.54 : 1);
  // the garment measures about 14 cm more than the body
  const best = cm > 60 && cm < 140 ? SIZE_GUIDE.find((r) => r.chest - 12 >= cm && sizes.includes(r.size)) : undefined;
  return (
    <Sheet open={open} close={close} label="Size guide" kind="side">
      <div className="nm-panel-body nm-guide">
        <div className="nm-picks" role="group" aria-label="Units">
          <button type="button" className="nm-pick" aria-pressed={!inch} onClick={() => setInch(false)}>
            Centimetres
          </button>
          <button type="button" className="nm-pick" aria-pressed={inch} onClick={() => setInch(true)}>
            Inches
          </button>
        </div>
        {shoes ? (
          <ShoeTable inch={inch} />
        ) : (
          <>
            <label className="nm-field">
              <span>Your chest, measured under the arms, in {inch ? "inches" : "centimetres"}</span>
              <input inputMode="decimal" value={chest} onChange={(e) => setChest(e.target.value.replace(/[^\d.]/g, ""))} placeholder={inch ? "38" : "96"} />
            </label>
            {best && (
              <p role="status">
                We would take <b>{best.size}</b>.{" "}
                <button type="button" className="nm-link" onClick={() => pick(best.size)}>
                  Choose {best.size}
                </button>
              </p>
            )}
            <SizeTable inch={inch} />
            <p className="nm-small">Measured on the garment, laid flat. A design proposal; nothing has been produced.</p>
          </>
        )}
      </div>
    </Sheet>
  );
}
