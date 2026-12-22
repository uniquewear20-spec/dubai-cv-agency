"use client";

// One page for each project, and its floor to finish yourself: a fresh grey pour that you grind open and polish with the
// pointer, in that project's own mix. The mix can be changed while you work, and goes with you to the enquiry.

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as PE } from "react";
import { PROJECTS, SCOPES, aed } from "@/lib/showcase/terrazzo-teak";
import { BINDERS, PROJECT_PAGES, SIZES, type Project } from "@/lib/showcase/terrazzo-teak-projects";
import { Img } from "../kit/Img";
import { Footer, Header } from "./Chrome";
import { Floor } from "./floor";

function Grind({ p }: { p: Project }) {
  const canvas = useRef<HTMLCanvasElement>(null), disc = useRef<HTMLDivElement>(null), floor = useRef<Floor | null>(null), down = useRef(false), turn = useRef(0);
  const [done, setDone] = useState(0), [busy, setBusy] = useState(false), [out, setOut] = useState<string[]>([]), [binder, setBinder] = useState(p.mix.binder), [size, setSize] = useState(p.mix.size), [held, setHeld] = useState(false);
  const recipe = (b: string, s: number, o: string[]) => ({ binder: BINDERS.find((x) => x.id === b)!.hex, size: s, chips: p.mix.chips.filter((c) => !o.includes(c[1])) });
  const first = useRef(recipe(p.mix.binder, p.mix.size, []));
  useEffect(() => {
    if (!canvas.current) return;
    const f = new Floor(canvas.current, first.current, setDone); floor.current = f;
    const o = new ResizeObserver(() => f.size()); o.observe(canvas.current);
    return () => { o.disconnect(); f.stop(); floor.current = null; };
  }, []);
  const change = (b: string, s: number, o: string[]) => { setBinder(b); setSize(s); setOut(o); floor.current?.pour(recipe(b, s, o)); };
  const put = (x: number, y: number) => { turn.current += 24; if (disc.current) disc.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${turn.current}deg)`; };
  const at = (e: PE): [number, number] => { const b = canvas.current!.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const pct = Math.round(done * 100), own = binder !== p.mix.binder || size !== p.mix.size || out.length > 0;
  const say = busy ? "Watch the edges. That is where a floor is judged." : pct === 0 ? "This is how it comes out of the pour. Rub it." : pct < 25 ? "Now you can see the stone. Keep going over it for the shine." : pct < 90 ? "Go over the dull parts again." : `That's it. The real one took ${p.days} days and more water.`;
  const mix = `${SIZES[size].name.toLowerCase()}${size === 2 ? "" : " chips"} in ${BINDERS.find((b) => b.id === binder)!.name.toLowerCase()}`;
  return (
    <section className="ttv-floor" aria-labelledby="ttv-f">
      <header><div><h2 id="ttv-f">Finish the {p.id === "cafe" ? "counter" : "floor"}</h2><p>{p.floor}</p></div><p className="ttv-pct" aria-live="polite"><strong>{pct}%</strong>{say}</p></header>
      <div className={`ttv-slab${held ? " is-held" : ""}`} onPointerEnter={() => setHeld(true)} onPointerLeave={() => { if (!down.current) setHeld(false); }}>
        <canvas ref={canvas} role="img" aria-label={`A terrazzo slab, ${pct} per cent polished: ${mix}`} onPointerDown={(e) => { down.current = true; setHeld(true); e.currentTarget.setPointerCapture(e.pointerId); const [x, y] = at(e); put(x, y); floor.current?.rub(x, y, true); }} onPointerMove={(e) => { const [x, y] = at(e); if (e.pointerType === "mouse" || down.current) { put(x, y); floor.current?.rub(x, y); } }} onPointerUp={(e) => { down.current = false; if (e.pointerType !== "mouse") { floor.current?.lift(); setHeld(false); } }} onPointerCancel={() => { down.current = false; floor.current?.lift(); }} onPointerOut={() => { if (!down.current) floor.current?.lift(); }} />
        <div className="ttv-disc" ref={disc} aria-hidden><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" /><circle cx="50" cy="50" r="17" />{Array.from({ length: 9 }, (_, i) => <path key={i} d="M50 5L56 30H44Z" transform={`rotate(${i * 40} 50 50)`} />)}</svg></div>
      </div>
      <div className="ttv-mix">
        <fieldset><legend>In the mix</legend>{p.mix.chips.map(([c, n, a]) => <label key={n}><input type="checkbox" checked={!out.includes(n)} onChange={() => change(binder, size, out.includes(n) ? out.filter((x) => x !== n) : [...out, n])} /><svg viewBox="0 0 24 24" aria-hidden><path d="M4 9L10 3L20 6L21 15L13 21L5 17Z" fill={c} stroke="rgba(41,35,28,.35)" /></svg>{n}<b>{a}%</b></label>)}</fieldset>
        <fieldset><legend>Held together by</legend><div>{BINDERS.map((b) => <button key={b.id} type="button" aria-pressed={binder === b.id} onClick={() => change(b.id, size, out)}><i style={{ background: b.hex }} />{b.name}</button>)}</div></fieldset>
        <fieldset><legend>Size of the chips</legend><div>{SIZES.map((s, i) => <button key={s.id} type="button" aria-pressed={size === i} onClick={() => change(binder, i, out)}>{s.name}</button>)}</div></fieldset>
        <div className="ttv-do">
          {pct < 100 ? <button type="button" className="tt2-btn tt2-btn-line" disabled={busy} onClick={() => { setBusy(true); setHeld(true); floor.current?.finish(put, () => { setBusy(false); setHeld(false); }); }}>Let the workshop finish it</button> : <button type="button" className="tt2-btn tt2-btn-line" onClick={() => floor.current?.again()}>Pour a new one</button>}
          <Link className="tt2-btn" href={`/showcase/terrazzo-teak/?like=${p.id}&mix=${SIZES[size].id}-${binder}#studio`}>{own ? "Start with your mix" : "Start with this floor"}</Link>
        </div>
      </div>
    </section>
  );
}

export default function ProjectPage({ id }: { id: string }) {
  const p = PROJECT_PAGES.find((x) => x.id === id)!, h = PROJECTS.find((x) => x.id === id)!, s = SCOPES.find((x) => x.id === p.scope)!;
  const near = (n: number) => Math.round((n * p.m2) / 1000) * 1000;
  return (
    <div className="tt2 ttv">
      <Header />
      <p className="ttv-concept">Concept website. TERRAZZO &amp; TEAK and this project are fictional.</p>
      <main>
        <section className="ttv-top" aria-labelledby="ttv-h">
          <div className="ttv-pic"><Img src={h.img} alt={h.alt} eager sizes="(min-width: 900px) 64vw, 100vw" widths={[800, 1200, 1600, 2000]} /></div>
          <div className="ttv-say"><p>{h.where}, {h.year}</p><h1 id="ttv-h">{h.name}</h1><p className="ttv-body">{p.body}</p>
            <dl><div><dt>Size</dt><dd>{p.m2} m²</dd></div><div><dt>Time</dt><dd>{p.weeks} weeks</dd></div><div><dt>Scope</dt><dd>{s.name}</dd></div><div><dt>A project like it</dt><dd>{aed(near(s.rate[0]))} to {aed(near(s.rate[1]))}</dd></div></dl>
          </div>
        </section>
        <Grind p={p} />
        <section className="ttv-changed"><dl>{p.changed.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
        <section className={`ttv-pics is-${p.pics.length}`} aria-label="Pictures">{p.pics.map((x) => <figure key={x.img}><span><Img src={x.img} alt="" sizes="(min-width: 900px) 48vw, 100vw" widths={[480, 800, 1200]} /></span><figcaption>{x.alt}</figcaption></figure>)}</section>
        <nav className="ttv-more" aria-label="Other projects">{PROJECTS.filter((x) => x.id !== id).map((x) => <Link key={x.id} href={`/showcase/terrazzo-teak/${x.id}/`}><span><Img src={x.img} alt="" sizes="(min-width: 900px) 25vw, 50vw" widths={[480, 800]} /></span><strong>{x.name}</strong>{x.where}</Link>)}</nav>
      </main>
      <Footer />
    </div>
  );
}
