"use client";

// One page for each service, beside a head of hair you can touch. Each service answers in its own way: the line you cut
// at, the air you dry with, the shade you paint, the braid you pull down, the head you press, the light you move. The
// length, the look and the stylist go with you to the booking.

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as PE } from "react";
import { LENGTHS, LEVELS, PRODUCTS, SERVICES, STYLISTS, priceFor, type ServiceId } from "@/lib/showcase/salon-hala";
import { SERVICE_PAGES } from "@/lib/showcase/salon-hala-services";
import { Img } from "../kit/Img";
import { aed, Footer, Head, Header } from "./Chrome";
import { Hair, type RGB } from "./hair";

const LEN = [0.485, 0.62, 0.77, 0.93];
const tier = (l: number) => (l < 0.55 ? 0 : l < 0.69 ? 1 : l < 0.85 ? 2 : 3);
const rgb = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;

export default function ServicePage({ id }: { id: ServiceId }) {
  const s = SERVICES.find((x) => x.id === id)!, p = SERVICE_PAGES.find((x) => x.id === id)!;
  const canvas = useRef<HTMLCanvasElement>(null), hair = useRef<Hair | null>(null), down = useRef(false), hold = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const [y, setY] = useState(id === "cut" ? 0.86 : LEN[2]);
  const [look, setLook] = useState(id === "colour" ? "honey" : p.looks[0].id);
  const [braid, setBraid] = useState(0.55);
  const [cover, setCover] = useState(id === "colour" ? 0.45 : 0);
  const [who, setWho] = useState("any");
  const len = tier(y), able = STYLISTS.filter((x) => x.does.includes(id)), person = able.find((x) => x.id === who);
  const L = p.looks.find((x) => x.id === look)!;

  useEffect(() => {
    if (!canvas.current) return;
    const h = new Hair(canvas.current, id); hair.current = h;
    if (id === "braid") h.braid = 0.55;
    if (id === "colour") h.pattern("balayage", rgb("#d49a4f"));
    h.len = id === "cut" ? 0.86 : LEN[2]; h.touch();
    const o = new ResizeObserver(() => h.size()); o.observe(canvas.current);
    return () => { o.disconnect(); clearInterval(hold.current); h.stop(); hair.current = null; };
  }, [id]);

  const setLen = (v: number) => { const n = Math.max(0.465, Math.min(0.95, v)); setY(n); hair.current?.cut(n); };
  const choose = (k: string) => {
    setLook(k); const h = hair.current; if (!h) return; const hex = p.looks.find((x) => x.id === k)?.hex;
    if (id === "cut") h.curl = k === "soft" ? 0.55 : 0;
    if (id === "blow") { h.curl = k === "bouncy" ? 1 : 0; h.wave = k === "waves" ? 1 : 0; }
    if (id === "gloss") h.tint = hex ? rgb(hex) : null;
    if (id === "braid") h.tight = k === "tight" ? 1 : 0;
    h.touch();
  };
  const paint = (k: "none" | "roots" | "all" | "balayage") => { hair.current?.pattern(k, rgb(L.hex ?? "#d49a4f")); setCover(hair.current?.painted() ?? 0); };
  const at = (e: PE) => { const b = canvas.current!.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top, b.height] as const; };
  const move = (e: PE, on: boolean) => {
    const h = hair.current; if (!h) return; const [px, py, H] = at(e);
    if (id === "cut" && down.current) setLen(py / H);
    if (id === "colour" && down.current) { h.brush(px, py, rgb(L.hex!)); setCover(h.painted()); }
    if (id === "blow" || id === "gloss") h.pointer(px, py, on);
    if (id === "scalp" && down.current) h.pointer(px, py, true);
  };
  const press = (e: PE) => {
    down.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e, true);
    if (id === "scalp") { const [px, py] = at(e), go = () => hair.current?.press(px, py); go(); clearInterval(hold.current); hold.current = setInterval(go, 520); }
  };
  const lift = () => { down.current = false; clearInterval(hold.current); if (id !== "gloss") hair.current?.pointer(0, 0, false); };

  const price = priceFor(s, len, person?.level ?? "stylist"), mins = s.mins[len];
  const amount = cover < 0.04 ? "" : cover < 0.3 ? "a few pieces" : cover < 0.62 ? "balayage" : "all over";
  const note = id === "colour" ? (amount ? `${L.name}, ${amount}` : "") : id === "braid" ? `${L.name} braid` : L.name;
  const book = `/showcase/salon-hala/?service=${id}&len=${len}&who=${who}&look=${look}${id === "colour" && amount ? `&how=${amount.replace(/ /g, "-")}` : ""}#book`;
  return (
    <div className="sh shv">
      <Header />
      <p className="shv-concept">Concept website. SALON HALA is fictional, and nothing can be booked here.</p>
      <main>
        <section className="shv-hero" aria-labelledby="shv-h">
          <div className="shv-say">
            <h1 id="shv-h">{s.name.split(" ").map((w, i) => <span key={w}>{i ? " " : ""}{w}</span>)}</h1>
            <p className="shv-line">{p.line}</p>
            <p className="shv-do">{p.doThis}</p>
            <div className={`shv-looks${id === "colour" ? " is-shades" : ""}`} role="group" aria-label={id === "colour" ? "Shade" : "Finish"}>
              {p.looks.map((x) => <button key={x.id} type="button" aria-pressed={look === x.id} onClick={() => choose(x.id)}>{x.hex && <i style={{ background: x.hex }} />}{x.name}</button>)}
            </div>
            {id === "colour" && <div className="shv-fill"><button type="button" onClick={() => paint("roots")}>Roots</button><button type="button" onClick={() => paint("balayage")}>Balayage</button><button type="button" onClick={() => paint("all")}>All over</button><button type="button" onClick={() => paint("none")}>Wash it out</button></div>}
            {id === "braid" && <label className="shv-pull"><span>Braid it</span><input type="range" min={0} max={1} step={0.01} value={braid} onChange={(e) => { setBraid(+e.target.value); if (hair.current) { hair.current.braid = +e.target.value; hair.current.touch(); } }} /></label>}
            <fieldset className="shv-len">
              <legend>{id === "cut" ? "Cut to" : "Your hair now"}</legend>
              <div>{LENGTHS.map((l) => <button key={l.id} type="button" aria-pressed={len === l.id} onClick={() => setLen(LEN[l.id])}><Head len={l.id} /><span>{l.name}</span></button>)}</div>
            </fieldset>
            <div className="shv-who" role="group" aria-label="Stylist">
              <button type="button" aria-pressed={who === "any"} onClick={() => setWho("any")}>No preference</button>
              {able.map((x) => <button key={x.id} type="button" aria-pressed={who === x.id} onClick={() => setWho(x.id)}>{x.name}<small>{LEVELS[x.level].name}</small></button>)}
            </div>
            <div className="shv-buy"><p aria-live="polite"><strong>{person || s.aed[0] === s.aed[3] ? "" : "From "}{aed(price)}</strong><span>{mins} minutes, {LENGTHS[len].name.toLowerCase()}{note ? `, ${note.charAt(0).toLowerCase()}${note.slice(1)}` : ""}</span></p><Link href={book} className="sh-btn">Choose a time</Link></div>
          </div>
          <div className="shv-arch">
            <canvas ref={canvas} role="img" aria-label={`A head of dark hair seen from behind, ${LENGTHS[len].name.toLowerCase()}`} className={`is-${id}`} onPointerDown={press} onPointerMove={(e) => move(e, true)} onPointerUp={lift} onPointerCancel={lift} onPointerLeave={() => { if (!down.current) hair.current?.pointer(0, 0, false); }} />
            {id === "cut" && <div className="shv-cutline" style={{ top: `${y * 100}%` }}><span><svg viewBox="0 0 32 32" width="26" height="26" aria-hidden><path d="M12 11L27 25M20 11L5 25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /><circle cx="9" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="23" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></span><input type="range" min={46.5} max={95} step={0.5} value={y * 100} onChange={(e) => setLen(+e.target.value / 100)} aria-label="Where your hair ends" aria-valuetext={LENGTHS[len].name} /></div>}
          </div>
        </section>
        <section className="shv-hour" aria-labelledby="shv-t-h">
          <h2 id="shv-t-h">{mins} minutes</h2>
          <ol style={{ gridTemplateColumns: p.steps.map((x) => `minmax(0, ${Math.max(0.16, x[2])}fr)`).join(" ") }}>{p.steps.map(([t, d, f]) => <li key={t}><span>{Math.max(5, Math.round((mins * f) / 5) * 5)} min</span><strong>{t}</strong><p>{d}</p></li>)}</ol>
        </section>
        <section className="shv-notes">
          <div className="shv-pic"><Img src={s.img} alt={s.alt} sizes="(min-width: 900px) 34vw, 90vw" widths={[480, 800, 1200]} /></div>
          <div>
            <h2>Before</h2><p>{p.before}</p>
            <h2>After</h2>{p.after.map((x) => <p key={x}>{x}</p>)}
            <h3>From the shelf</h3>
            <ul>{p.take.map((t) => { const x = PRODUCTS.find((q) => q.id === t)!; return <li key={t}><span><Img src={x.img} alt={x.alt} sizes="90px" widths={[480]} /></span><div><strong>{x.name}</strong><small>{x.sizes[0].label}, {aed(x.sizes[0].aed)}</small></div><Link href={`/showcase/salon-hala/?take=${t}#shop`}>Set aside</Link></li>; })}</ul>
          </div>
        </section>
        <nav className="shv-more" aria-label="Other services">{SERVICES.filter((x) => x.id !== id).map((x) => <Link key={x.id} href={`/showcase/salon-hala/${x.id}/`}><span><Img src={x.img} alt="" sizes="(min-width: 900px) 18vw, 45vw" widths={[480]} /></span>{x.name}</Link>)}</nav>
      </main>
      <Footer />
    </div>
  );
}
