"use client";

// One page for each service. The room is dark and the paper is on the desk: you carry the lantern, and read by it. Under
// it, a tool of its own for each service: who decides, what one per cent costs, the same money seen three ways, and what
// is ready if something happens. All of it is invented, and none of it is advice.

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FAMILY, HOLDINGS, KINDS, READY, READY_SAY, SERVICE_PAGES, TIERS, VIEWS, decide, type Sheet } from "@/lib/showcase/lantern-capital-services";
import { usePersist } from "../kit/hooks";
import { Footer, Header, Lantern } from "./Chrome";

type Id = (typeof SERVICE_PAGES)[number]["id"];
const m = (n: number) => `AED ${n.toLocaleString("en-US", { maximumFractionDigits: 1, minimumFractionDigits: 1 })}m`;
const money = (n: number) => (n >= 1e6 ? `AED ${(n / 1e6).toLocaleString("en-US", { maximumFractionDigits: 1 })} million` : `AED ${Math.round(n).toLocaleString("en-US")}`);

function Paper({ s, lit }: { s: Sheet; lit?: boolean }) {
  const T = lit ? "h2" : "p";
  return (
    <div className="lcv-paper" aria-hidden={lit ? undefined : true}>
      <div className="lcv-paper-top"><T className="lcv-paper-t">{s.title}</T><span>{s.date}</span></div>
      <p className="lcv-paper-lead">{s.lead}</p>
      <dl>{s.rows.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      <p className="lcv-paper-foot">{s.foot}</p>
    </div>
  );
}

function Desk({ id }: { id: Id }) {
  const p = SERVICE_PAGES.find((x) => x.id === id)!;
  const box = useRef<HTMLElement>(null);
  const [all, setAll] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const sheet = el.querySelector<HTMLElement>(".lcv-desk-sheet")!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches, fine = matchMedia("(pointer: fine)").matches;
    let id = 0, t0 = 0, x = 0, y = 0, tx = 0, ty = 0, own = false, seen = true, sw = 0, vx = 0;
    const put = () => { const r = sheet.getBoundingClientRect(), b = el.getBoundingClientRect(); el.style.setProperty("--x", `${x - (r.left - b.left)}px`); el.style.setProperty("--y", `${y - (r.top - b.top)}px`); el.style.setProperty("--lx", `${x}px`); el.style.setProperty("--ly", `${y}px`); el.style.setProperty("--sw", `${sw.toFixed(2)}deg`); };
    // Until somebody takes the lantern it is carried slowly down the page; on a phone it follows the scroll.
    const step = (now: number) => {
      t0 ||= now; const t = (now - t0) / 1000, r = sheet.getBoundingClientRect(), b = el.getBoundingClientRect();
      if (!own) { const f = fine ? 0.5 - 0.5 * Math.cos(Math.min(t * 0.22, 3.14159)) : Math.max(0, Math.min(1, (innerHeight * 0.62 - r.top) / r.height)); tx = r.left - b.left + r.width * (0.42 + 0.2 * Math.sin(t * 0.5)); ty = r.top - b.top + r.height * (0.1 + 0.8 * f); }
      const ox = x; x += (tx - x) * 0.11; y += (ty - y) * 0.11; vx += ((x - ox) * -1.1 - sw) * 0.05; vx *= 0.9; sw += vx; put();
      if (seen && !calm) id = requestAnimationFrame(step);
    };
    const r = sheet.getBoundingClientRect(), b = el.getBoundingClientRect(); x = tx = r.left - b.left + r.width * 0.42; y = ty = r.top - b.top + r.height * 0.16; put();
    const move = (e: PointerEvent) => { if (e.pointerType === "touch") return; const q = el.getBoundingClientRect(); own = true; tx = e.clientX - q.left; ty = e.clientY - q.top; if (calm) { x = tx; y = ty; put(); } };
    el.addEventListener("pointermove", move);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(id); if (seen && !calm) id = requestAnimationFrame(step); }); io.observe(el);
    return () => { cancelAnimationFrame(id); io.disconnect(); el.removeEventListener("pointermove", move); };
  }, []);
  return (
    <section ref={box} className={`lcv-desk${all ? " is-lit" : ""}`} aria-labelledby="lcv-h">
      <div className="lcv-desk-glow" aria-hidden />
      <div className="lcv-desk-say"><h1 id="lcv-h">{p.name}</h1><p>{p.line}</p><button type="button" aria-pressed={all} onClick={() => setAll((v) => !v)}>{all ? "Lights off" : "Turn on the lights"}</button></div>
      <div className="lcv-desk-sheet"><Paper s={p.sheet} /><div className="lcv-lit"><Paper s={p.sheet} lit /></div></div>
      <div className="lcv-held" aria-hidden><Lantern size={64} /></div>
    </section>
  );
}

function Decide() {
  const [kind, setKind] = useState<string>("invest"), [v, setV] = useState(56);
  const amount = Math.round(Math.pow(10, 4.7 + (v / 100) * 2.9) / 5e4) * 5e4, r = decide(kind, amount), t = TIERS[r.tier];
  return (
    <section className="lcv-tool" aria-labelledby="lcv-t">
      <div><h2 id="lcv-t">Who decides?</h2><p>Try a decision. The lanterns that light are the people who have to be asked.</p>
        <div className="lc-chips">{KINDS.map((k) => <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>{k.name}</button>)}</div>
        <label className="lcv-range"><span>{kind === "hire" ? "Salary for a year" : "How much"}<strong>{money(amount)}</strong></span><input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-valuetext={money(amount)} /></label>
        <div className="lcv-say" aria-live="polite"><strong>{t.t}</strong><p>{t.d} {r.why}</p></div>
      </div>
      <ul className="lcv-family">{FAMILY.map((f) => <li key={f.id} data-tier={f.tier} className={r.who.includes(f.id) ? "is-on" : ""}><Lantern glow={r.who.includes(f.id) ? 1 : 0} size={f.tier === 0 ? 46 : f.tier === 1 ? 40 : 34} /><span>{f.name}</span></li>)}</ul>
    </section>
  );
}

function Cost() {
  const [fee, setFee] = useState(1), [years, setYears] = useState(20);
  const at = (n: number, f: number) => 10 * Math.pow(1.05 * (1 - f / 100), n), top = at(years, 0), W = 720, H = 380;
  const pts = (f: number) => Array.from({ length: years + 1 }, (_, i) => `${((i / years) * W).toFixed(1)} ${(H - ((at(i, f) - 10) / (top - 10)) * (H - 30)).toFixed(1)}`);
  const a = pts(0), b = pts(fee), lost = at(years, 0) - at(years, fee);
  return (
    <section className="lcv-tool" aria-labelledby="lcv-t">
      <div><h2 id="lcv-t">What one per cent costs</h2><p>Ten million, growing by five per cent a year. The gold is what the fee takes, and what that money would have earned.</p>
        <label className="lcv-range"><span>All fees, every year<strong>{fee.toFixed(2)}%</strong></span><input type="range" min={0.25} max={2.5} step={0.05} value={fee} onChange={(e) => setFee(+e.target.value)} /></label>
        <label className="lcv-range"><span>Left alone for<strong>{years} years</strong></span><input type="range" min={5} max={30} value={years} onChange={(e) => setYears(+e.target.value)} /></label>
        <div className="lcv-say" aria-live="polite"><strong>{m(lost)}</strong><p>gone after {years} years, out of the {m(at(years, 0))} it would have been. Five per cent is a round number for the sum, not a promise.</p></div>
      </div>
      <svg className="lcv-chart" viewBox={`0 -10 ${W} ${H + 46}`} role="img" aria-label={`Without fees ${m(at(years, 0))}, with fees ${m(at(years, fee))} after ${years} years`}>
        <path d={`M${a.join("L")}L${[...b].reverse().join("L")}Z`} className="lcv-lost" /><path d={`M${b.join("L")}L${W} ${H}L0 ${H}Z`} className="lcv-left" /><path d={`M${a.join("L")}`} className="lcv-a" /><path d={`M${b.join("L")}`} className="lcv-b" />
        <text x={W - 8} y={12} textAnchor="end" className="is-a">{m(at(years, 0))} without fees</text><text x={W - 8} y={H - 16} textAnchor="end">{m(at(years, fee))} with them</text><text x={0} y={H + 28}>Today</text><text x={W} y={H + 28} textAnchor="end">{years} years</text>
      </svg>
    </section>
  );
}

function Views() {
  const [v, setV] = useState<(typeof VIEWS)[number]["id"]>("bank");
  const view = VIEWS.find((x) => x.id === v)!, all = HOLDINGS.reduce((a, h) => a + h.v, 0), sum = (g: string) => HOLDINGS.filter((h) => h[v] === g).reduce((a, h) => a + h.v, 0), most = 28.5;
  const place = HOLDINGS.map((h, i) => { const g = (view.groups as readonly string[]).indexOf(h[v]), under = HOLDINGS.slice(0, i).filter((x) => x[v] === h[v]).reduce((a, x) => a + x.v, 0); return { h, g, bottom: (under / most) * 100, tall: (h.v / most) * 100 }; });
  return (
    <section className="lcv-tool is-wide" aria-labelledby="lcv-t">
      <div><h2 id="lcv-t">The same money, three ways</h2><p>Twelve holdings, {m(all)}. Nothing moves between the views except the way you look.</p>
        <div className="lc-chips">{VIEWS.map((x) => <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => setV(x.id)}>{x.name}</button>)}</div>
        <div className="lcv-say" aria-live="polite"><p>{view.say}</p></div>
      </div>
      <div className="lcv-stacks">
        <div className="lcv-blocks">{place.map(({ h, g, bottom, tall }) => <span key={h.n} data-kind={h.kind} style={{ left: `${g * 25}%`, bottom: `${bottom}%`, height: `calc(${tall}% - 3px)` } as CSSProperties}><i>{h.n}</i><b>{h.v.toFixed(1)}</b></span>)}</div>
        <ul>{view.groups.map((g) => <li key={g}><strong>{sum(g).toFixed(1)}</strong>{g}</li>)}</ul>
      </div>
    </section>
  );
}

function Ready({ got, set }: { got: number[]; set: (f: (v: number[]) => number[]) => void }) {
  const n = got.length;
  return (
    <section className="lcv-tool" aria-labelledby="lcv-t">
      <div><h2 id="lcv-t">What is ready?</h2><p>Tick what exists today, on paper, somewhere another person could find it.</p>
        <ul className="lcv-ready">{READY.map((r, i) => <li key={r}><label><input type="checkbox" checked={got.includes(i)} onChange={() => set((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]))} />{r}</label></li>)}</ul>
      </div>
      <div className="lcv-fill"><Lantern glow={0.06 + (n / READY.length) * 0.94} size={210} /><p aria-live="polite"><strong>{n} of {READY.length}</strong>{READY_SAY[Math.min(4, Math.floor((n / READY.length) * 4.99))]}</p></div>
    </section>
  );
}

export default function ServicePage({ id }: { id: Id }) {
  const p = SERVICE_PAGES.find((x) => x.id === id)!;
  const [got, setGot] = usePersist<number[]>("lc.ready", []);
  return (
    <div className="lc lcv">
      <Header />
      <p className="lcv-concept">Concept website. LANTERN CAPITAL is fictional and not regulated, and nothing here is advice.</p>
      <main>
        <Desk id={id} />
        {id === "governance" ? <Decide /> : id === "investments" ? <Cost /> : id === "reporting" ? <Views /> : <Ready got={got} set={setGot} />}
        <section className="lcv-gets" aria-labelledby="lcv-g">
          <h2 id="lcv-g">What happens, and when</h2>
          <ol>{p.gets.map(([t, d, w]) => <li key={t}><span>{w}</span><strong>{t}</strong><p>{d}</p></li>)}</ol>
          <p>{p.with}</p>
        </section>
        <section className="lcv-meet"><h2>Bring it to a first meeting</h2><p>With a partner, without charge. {id === "succession" && got.length ? `Your list, ${got.length} of ${READY.length} ready, comes with the request.` : "You will leave with a page of notes either way."}</p><Link href={`/showcase/lantern-capital/?about=${id}${id === "succession" && got.length ? `&ready=${got.length}` : ""}#contact`} className="lc-btn">Request a meeting</Link></section>
        <nav className="lcv-more" aria-label="Other services">{SERVICE_PAGES.filter((x) => x.id !== id).map((x) => <Link key={x.id} href={`/showcase/lantern-capital/${x.id}/`}><strong>{x.name}</strong><span>{x.line}</span></Link>)}</nav>
      </main>
      <Footer />
    </div>
  );
}
