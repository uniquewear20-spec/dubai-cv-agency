"use client";

// The whole range as one day. Twenty-six pieces stand on a dune in the order of the hours they are for; drag, swipe or use
// the arrow keys and the sky, the sun and the clock move with you.
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { layer } from "@/lib/showcase/nomad/photos";
import { HOURS, PIECES, aed, type HourId, type Piece } from "@/lib/showcase/nomad/pieces";
import { useNomad } from "./store";
import { BASE, Icon, Pic, clamp, isCalm, lerp } from "./ui";

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(" ")})`;
const mins = (c: string) => Number(c.slice(0, 2)) * 60 + Number(c.slice(3));
/** the first and last place of every hour in the line */
const SPAN = HOURS.map((h) => {
  const a = PIECES.findIndex((p) => p.hour === h.id);
  return { id: h.id, a, z: a + PIECES.filter((p) => p.hour === h.id).length - 1, sky: h.sky.map(hex), at: mins(h.clock) };
});
const MID = SPAN.map((s) => (s.a + s.z) / 2);
/** how the crest is lit at each hour: brightness, saturation */
const LIT = [[0.96, 0.92], [1.3, 0.72], [1.12, 1], [0.74, 0.92], [0.4, 0.5]];
/** how tall each kind of piece stands in the scene, so a cap is not the size of a jacket */
const TALL: Record<Piece["category"], number> = { outerwear: 1, fleece: 0.96, tops: 0.9, trousers: 1.08, headwear: 0.5, footwear: 0.44, bags: 0.7 };
const OWN: Record<string, number> = { "shamal-scarf": 1.16, "shamal-anorak": 1.22, "medina-court": 0.6, "erg-mid": 0.62, "falcon-crossbody": 0.44, "atlas-weekender": 0.6, "liwa-duffel": 0.68, "caravan-pack": 0.8, "erg-rolltop": 0.86, "nomad-cap": 0.46 };
export const heightOf = (p: Piece) => OWN[p.slug] ?? TALL[p.category];

export default function Hours() {
  const box = useRef<HTMLElement>(null);
  const line = useRef<HTMLOListElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState(0);
  const { setQuick } = useNomad();
  const p = PIECES[at];
  const hour = SPAN.findIndex((s) => at >= s.a && at <= s.z);

  const paint = useCallback(() => {
    const el = line.current;
    const st = box.current;
    if (!el || !st) return;
    const items = el.children as unknown as HTMLElement[];
    const w = items[0].offsetWidth;
    const f = clamp(el.scrollLeft / w, 0, PIECES.length - 1);
    let i = 0;
    while (i < MID.length - 2 && f > MID[i + 1]) i++;
    const t = clamp((f - MID[i]) / (MID[i + 1] - MID[i]));
    const s = t * t * (3 - 2 * t);
    const A = SPAN[i];
    const B = SPAN[i + 1];
    st.style.setProperty("--lum", lerp(LIT[i][0], LIT[i + 1][0], s).toFixed(3));
    st.style.setProperty("--sat", lerp(LIT[i][1], LIT[i + 1][1], s).toFixed(3));
    ["--s1", "--s2", "--s3"].forEach((n, k) => st.style.setProperty(n, mix(A.sky[k], B.sky[k], s)));
    const m = Math.round(lerp(A.at, B.at, t) + (f < MID[0] ? (f - MID[0]) * 14 : 0) + (f > MID[MID.length - 1] ? (f - MID[MID.length - 1]) * 14 : 0));
    if (clock.current) clock.current.textContent = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(((m % 60) + 60) % 60).padStart(2, "0")}`;
    // sunrise 05:20 on the left, sunset 18:20 on the right
    const day = (m - 320) / 780;
    st.style.setProperty("--sx", `${(6 + clamp(day, -0.1, 1.1) * 88).toFixed(2)}%`);
    st.style.setProperty("--sy", `${(74 - Math.sin(Math.PI * clamp(day, -0.12, 1.12)) * 58).toFixed(2)}%`);
    st.style.setProperty("--night", clamp((day - 0.98) / 0.12).toFixed(3));
    st.style.setProperty("--lean", (clamp(day, 0, 1) * 2 - 1).toFixed(3));
    st.style.setProperty("--go-x", (-f * 1.4).toFixed(2));
    for (let j = Math.max(0, Math.floor(f) - 3); j < Math.min(items.length, Math.ceil(f) + 4); j++) {
      const d = j - f;
      const q = Math.min(1.6, Math.abs(d));
      items[j].style.setProperty("--k", (1 - Math.min(1, q) * 0.36 - Math.max(0, q - 1) * 0.12).toFixed(3));
      items[j].style.setProperty("--x", (Math.sign(d) * Math.min(1, q) * -5).toFixed(2));
      items[j].style.setProperty("--dim", (Math.min(1, q) * 0.5).toFixed(3));
    }
    const near = Math.round(f);
    setAt((v) => (v === near ? v : near));
  }, []);

  useEffect(() => {
    const el = line.current;
    if (!el) return;
    let raf = 0;
    const on = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          paint();
        });
    };
    paint();
    el.addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    // the mouse can take hold of the line; touch and trackpads scroll it by themselves
    let down = false;
    let x0 = 0;
    let s0 = 0;
    let v = 0;
    let lx = 0;
    let lt = 0;
    let moved = 0;
    const start = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button) return;
      down = true;
      moved = 0;
      x0 = lx = e.clientX;
      lt = e.timeStamp;
      s0 = el.scrollLeft;
      v = 0;
    };
    const move = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) {
        el.dataset.held = "1";
        el.scrollLeft = s0 - dx;
        const dt = Math.max(1, e.timeStamp - lt);
        v = lerp(v, (e.clientX - lx) / dt, 0.4);
        lx = e.clientX;
        lt = e.timeStamp;
      }
    };
    const end = () => {
      if (!down) return;
      down = false;
      if (moved <= 4) return;
      const w = (el.children[0] as HTMLElement).offsetWidth;
      const to = clamp(Math.round((el.scrollLeft - v * 260) / w), 0, PIECES.length - 1);
      el.scrollTo({ left: to * w, behavior: isCalm() ? "auto" : "smooth" });
      window.setTimeout(() => delete el.dataset.held, 520);
    };
    const click = (e: MouseEvent) => {
      if (moved > 4) {
        e.preventDefault();
        e.stopPropagation();
        moved = 0;
      }
    };
    el.addEventListener("pointerdown", start);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerup", end);
    addEventListener("pointercancel", end);
    el.addEventListener("click", click, true);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", on);
      removeEventListener("resize", on);
      el.removeEventListener("pointerdown", start);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", end);
      removeEventListener("pointercancel", end);
      el.removeEventListener("click", click, true);
    };
  }, [paint]);

  const to = (i: number) => {
    const el = line.current;
    if (!el) return;
    const n = clamp(i, 0, PIECES.length - 1);
    el.scrollTo({ left: n * (el.children[0] as HTMLElement).offsetWidth, behavior: isCalm() ? "auto" : "smooth" });
  };

  return (
    <section
      className="nm-hours"
      id="hours"
      ref={box}
      aria-label="The range, hour by hour"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          to(at + (e.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div className="nm-hours-sky" aria-hidden="true">
        <i className="nm-hours-stars" />
        <i className="nm-hours-sun" />
        <svg className="nm-dune nm-dune-far" viewBox="0 0 2400 300" preserveAspectRatio="none">
          <path d="M0 210C180 170 330 96 520 92c170-4 270 96 460 104 210 8 330-128 560-132 200-4 300 110 480 122 150 10 260-40 380-66v180H0Z" />
        </svg>
        <picture>
          <source media="(max-width: 760px)" srcSet={layer("desert-crest-tall", "land", 1080)} />
          <img className="nm-hours-land" src={layer("desert-crest", "land", 2560)} alt="" loading="lazy" decoding="async" />
        </picture>
      </div>
      <header className="nm-hours-head">
        <h2 className="nm-mid">One day, <span>twenty-six</span> pieces</h2>
        <p className="nm-hours-clock nm-num" aria-hidden="true">
          <span ref={clock}>05:40</span>
        </p>
      </header>
      <ol className="nm-line" ref={line} aria-label="Pieces, from first light to night">
        {PIECES.map((x, i) => (
          <li key={x.slug} data-slug={x.slug} style={{ "--tall": heightOf(x) } as React.CSSProperties}>
            <Link href={`${BASE}/product/${x.slug}/`} aria-label={`${x.name}, ${aed(x.price)}`} tabIndex={i === at ? 0 : -1} draggable={false} onFocus={() => i !== at && to(i)} onClick={(e) => i !== at && (e.preventDefault(), to(i))}>
              <Pic view={x.stand} cut sizes="(max-width: 760px) 78vw, 40vw" alt="" draggable={false} eager={i < 2} />
            </Link>
          </li>
        ))}
      </ol>
      <div className="nm-hours-foot">
        <div className="nm-hours-now" aria-live="polite">
          <h3>{p.name}</h3>
          <p>{p.line}</p>
          <div className="nm-row">
            <span className="nm-num">{aed(p.price)}</span>
            <Link href={`${BASE}/product/${p.slug}/`} className="nm-link">
              See it closely
            </Link>
            <button type="button" className="nm-link" onClick={() => setQuick(p.slug)}>
              Quick add
            </button>
          </div>
        </div>
        <div className="nm-hours-nav">
          <div className="nm-hours-tabs" role="group" aria-label="Go to an hour">
            {HOURS.map((h, i) => (
              <button key={h.id} type="button" aria-pressed={i === hour} onClick={() => to(SPAN[i].a)}>
                {h.name}
              </button>
            ))}
          </div>
          <div className="nm-hours-step">
            <button type="button" className="nm-icon-btn" onClick={() => to(at - 1)} disabled={at === 0} aria-label="Piece before">
              <Icon name="left" />
            </button>
            <button type="button" className="nm-icon-btn" onClick={() => to(at + 1)} disabled={at === PIECES.length - 1} aria-label="Next piece">
              <Icon name="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export type { HourId };
