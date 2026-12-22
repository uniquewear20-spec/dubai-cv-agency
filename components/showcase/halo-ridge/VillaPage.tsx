"use client";

// One of Halo Ridge's three villas, drawn in three dimensions. Scroll and the roof lifts off, then the floors part, and
// every room is a button. Below, the crescent with the plots this villa can stand on, and what each stage would cost.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PAYMENT, RESIDENCES, SCENES, UI, UI2, type Lang } from "@/lib/showcase/halo-ridge";
import { HOUSES, NOTES, PLOTS, TX, type Kind, type Room, type VillaId } from "@/lib/showcase/halo-ridge-villas";
import { Img } from "../kit/Img";
import { useQuery } from "../kit/query";

const still = (id: string) => SCENES.find((s) => s.id === id)!.still.url!;
const fmt = (n: number) => n.toLocaleString("en-US");
const S = 20, C = Math.cos(Math.PI / 6), WALL = 1.25, STOREY = 3.7;
const iso = (x: number, y: number, z: number): [number, number] => [(x - y) * C * S, (x + y) * 0.5 * S - z * S];
const P = (...p: [number, number, number][]) => p.map((q) => iso(...q).map((v) => v.toFixed(1)).join(",")).join(" ");

/** A box on the floor: top and the two sides you can see. */
function Box({ x, y, w, d, h, z = 0, c = "is-wood" }: { x: number; y: number; w: number; d: number; h: number; z?: number; c?: string }) {
  return (
    <g className={`hrv-box ${c}`}>
      <polygon className="t" points={P([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} />
      <polygon className="l" points={P([x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z])} />
      <polygon className="r" points={P([x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z])} />
    </g>
  );
}
function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const [a, b] = iso(x, y, 0), t = 2.6 * S * s;
  return <g className="hrv-tree"><path d={`M${a} ${b}v${-t}`} /><circle cx={a} cy={b - t * 1.25} r={1.5 * S * s} /><circle cx={a + 14 * s} cy={b - t * 1.05} r={1 * S * s} /></g>;
}
function Things({ r }: { r: Room }) {
  const { x, y, w, h } = r, cx = x + w / 2, cy = y + h / 2;
  switch (r.kind as Kind) {
    case "bed": return <><Box x={cx - 1.1} y={cy - 1.1} w={2.2} d={2.2} h={0.5} c="is-linen" /><Box x={cx - 1.1} y={cy - 1.4} w={2.2} d={0.3} h={1.1} /></>;
    case "living": return <><Box x={x + 1.4} y={y + 1.4} w={3.8} d={1} h={0.6} c="is-linen" /><Box x={x + 1.4} y={y + 2.4} w={1} d={2.4} h={0.6} c="is-linen" /><Box x={x + 3.3} y={y + 3.2} w={1.5} d={1} h={0.35} /><Box x={x + w - (w > 9 ? 5 : 3)} y={y + h - 3.4} w={w > 9 ? 3.4 : 1.4} d={w > 9 ? 1.3 : 2.4} h={0.75} /></>;
    case "kitchen": return <><Box x={x + 0.5} y={y + 0.4} w={w - 1} d={0.7} h={0.95} c="is-stone" /><Box x={cx - 1.6} y={cy + 0.3} w={3.2} d={1.1} h={0.95} c="is-stone" /></>;
    case "study": return <><Box x={cx - 1} y={cy - 0.5} w={2} d={0.9} h={0.75} /><Box x={x + 0.4} y={y + 0.4} w={Math.min(3, w - 1)} d={0.4} h={1.15} /></>;
    case "majlis": return <><Box x={x + 0.6} y={y + 0.6} w={w - 1.2} d={0.9} h={0.45} c="is-lake" /><Box x={x + 0.6} y={y + 1.5} w={0.9} d={h - 2.2} h={0.45} c="is-lake" /><Box x={cx} y={cy} w={1.2} d={1.2} h={0.35} /></>;
    case "gym": return <><Box x={x + 1.2} y={y + 1.4} w={0.8} d={2} h={0.9} c="is-stone" /><Box x={x + 3} y={y + 1.4} w={0.8} d={2} h={0.9} c="is-stone" /></>;
    case "hall": return <Box x={x + 0.7} y={y + 0.6} w={1.2} d={3} h={0.8} c="is-stone" />;
    case "court": return <><Tree x={cx} y={y + h * 0.36} s={h > 10 ? 1.15 : 1} />{h > 10 && <Box x={x + 2} y={y + h - 6} w={2} d={4.4} h={1.1} c="is-lake" />}</>;
    case "pool": return w > h ? <polygon className="hrv-water" points={P([x + 1, y + 1.3, 0], [x + w - 1, y + 1.3, 0], [x + w - 1, y + h - 0.6, 0], [x + 1, y + h - 0.6, 0])} /> : <polygon className="hrv-water" points={P([x + 2.6, y + 0.6, 0], [x + w - 0.8, y + 0.6, 0], [x + w - 0.8, y + h - 0.6, 0], [x + 2.6, y + h - 0.6, 0])} />;
    case "roof": return <><Box x={x + 2} y={y + 1.6} w={4} d={1} h={0.5} c="is-linen" /><Box x={x + 2} y={y + 2.6} w={1} d={2.6} h={0.5} c="is-linen" /><Box x={x + w - 5} y={y + h - 3.6} w={3} d={1.2} h={0.75} /></>;
    case "plant": return <><Box x={x + 1.2} y={y + 1.2} w={1.6} d={2} h={1.1} c="is-stone" /><Box x={x + 3.6} y={y + 1.2} w={1.6} d={2} h={1.1} c="is-stone" /></>;
    default: return null;
  }
}

function House({ id, lang }: { id: VillaId; lang: Lang }) {
  const tx = TX[lang], house = HOUSES[id], [W, D] = house.size, n = house.floors.length;
  const box = useRef<HTMLElement>(null);
  const layers = useRef<(SVGGElement | null)[]>([]);
  const [pick, setPick] = useState<{ f: number; r: string }>({ f: 0, r: house.floors[0].rooms.find((x) => x.kind === "living")!.id });
  const room = house.floors[pick.f].rooms.find((x) => x.id === pick.r)!;
  const gap = n === 3 ? 8.2 : 9.6;
  useEffect(() => {
    const el = box.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const draw = () => {
      raf = 0;
      const b = el.getBoundingClientRect();
      const t = calm.matches ? 1 : Math.min(1, Math.max(0, -b.top / Math.max(1, (b.height - innerHeight) * 0.82)));
      layers.current.forEach((g, i) => {
        if (!g) return;
        // the roof goes first, then each floor below it
        const k = n - i, from = (k * 0.22) / n, u = Math.min(1, Math.max(0, (t - from) / 0.6)), e = u * u * (3 - 2 * u);
        const lift = i === 0 ? 0 : Math.min(i, n - 1) * STOREY + (i === n ? 0.5 : 0) + e * (i * gap - (i === n ? gap * 0.35 : 0));
        g.setAttribute("transform", `translate(0 ${(-lift * S).toFixed(1)})`);
        if (i === n) g.style.opacity = String(1 - Math.max(0, (e - 0.62) * 2.6));
      });
    };
    const on = () => { raf ||= requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, [n, gap]);
  const top = ((n - 1) * (STOREY + gap) + 3.4) * S, x0 = -D * C * S - 20, vw = (W + D) * C * S + 40, vh = (W + D) * 0.5 * S + top + 34;
  const area = room.w * room.h;
  return (
    <section className="hrv-house" ref={box} aria-labelledby="hrv-l-h">
      <div className="hrv-stage">
        <svg viewBox={`${x0} ${-top} ${vw} ${vh}`} direction="ltr" role="group" aria-label={tx.lift}>
          {house.floors.map((f, i) => (
            <g key={f.id} ref={(el) => { layers.current[i] = el; }} className={`hrv-floor${pick.f === i ? " is-on" : ""}`}>
              <Box x={-0.3} y={-0.3} w={W + 0.6} d={D + 0.6} h={0.4} z={-0.4} c="is-slab" />
              {[...f.rooms].sort((a, b) => a.x + a.y - b.x - b.y).map((r) => {
                const open = r.kind === "court" || r.kind === "pool" || r.kind === "roof";
                const on = pick.f === i && pick.r === r.id;
                return (
                  <g key={r.id} className={`hrv-room is-${r.kind}${on ? " is-on" : ""}`} role="button" tabIndex={0} aria-pressed={on} aria-label={`${r.name[lang]}, ${r.w * r.h} ${tx.m2}`} onClick={() => setPick({ f: i, r: r.id })} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setPick({ f: i, r: r.id }); } }}>
                    <polygon className="hrv-tile" points={P([r.x, r.y, 0], [r.x + r.w, r.y, 0], [r.x + r.w, r.y + r.h, 0], [r.x, r.y + r.h, 0])} />
                    {!open && r.kind !== "void" && <><polygon className="hrv-wall is-a" points={P([r.x, r.y, 0], [r.x + r.w, r.y, 0], [r.x + r.w, r.y, WALL], [r.x, r.y, WALL])} /><polygon className="hrv-wall is-b" points={P([r.x, r.y, 0], [r.x, r.y + r.h, 0], [r.x, r.y + r.h, WALL], [r.x, r.y, WALL])} /></>}
                    <Things r={r} />
                  </g>
                );
              })}
            </g>
          ))}
          <g ref={(el) => { layers.current[n] = el; }} className="hrv-lid"><Box x={-0.5} y={-0.5} w={W + 1} d={D + 1} h={0.5} z={2.8} c="is-roof" /></g>
        </svg>
        <div className="hrv-side">
          <h2 id="hrv-l-h">{tx.lift}</h2>
          <p>{tx.hint}</p>
          <div className="hr-tabs" role="group" aria-label={UI.floors[lang]}>
            {house.floors.map((f, i) => <button key={f.id} type="button" aria-pressed={pick.f === i} onClick={() => setPick({ f: i, r: f.rooms[0].id })}>{f.name[lang]}</button>)}
          </div>
          <div className="hrv-card" key={`${pick.f}${pick.r}`} aria-live="polite">
            {room.scene && <div className="hrv-photo"><Img src={still(room.scene)} alt={room.name[lang]} sizes="(max-width: 860px) 100vw, 30vw" widths={[480, 800]} /></div>}
            <h3>{room.name[lang]}<span>{area} {tx.m2}</span></h3>
            <p>{NOTES[room.kind][lang]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Crescent({ id, lang, q }: { id: VillaId; lang: Lang; q: string }) {
  const tx = TX[lang];
  const mine = PLOTS.filter((p) => p.type === id), free = mine.filter((p) => p.status === "available");
  const [code, setCode] = useState(free[0]?.code ?? "");
  const plot = free.find((p) => p.code === code);
  return (
    <section className="hrv-place" aria-labelledby="hrv-p-h">
      <div className="hrv-map">
        <svg viewBox="0 40 1000 470" direction="ltr" role="group" aria-label={tx.pick}>
          <ellipse cx="500" cy="446" rx="128" ry="62" className="hrv-lake" />
          <text x="500" y="452" textAnchor="middle" className="hrv-lake-t">{tx.lake}</text>
          {[199, 261, 323].map((R) => <path key={R} d={`M${500 - R * 1.12} 418A${R * 1.12} ${R} 0 0 1 ${500 + R * 1.12} 418`} className="hrv-street" />)}
          {PLOTS.map((p) => {
            const me = p.type === id, live = me && p.status === "available";
            return (
              <g key={p.code} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`} className={`hrv-plot${me ? " is-me" : ""} is-${p.status}${plot?.code === p.code ? " is-on" : ""}`} role={live ? "button" : undefined} tabIndex={live ? 0 : undefined} aria-pressed={live ? plot?.code === p.code : undefined} aria-label={live ? `${UI2.plot[lang]} ${p.code}, AED ${fmt(p.aed)}` : undefined} onClick={live ? () => setCode(p.code) : undefined} onKeyDown={live ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setCode(p.code); } } : undefined}>
                <rect x="-15" y="-13" width="30" height="26" rx="2" /><rect x="-10" y="-9" width={p.type === "ridge" ? 20 : p.type === "lake" ? 17 : 14} height="13" className="h" />
              </g>
            );
          })}
        </svg>
        <p>{tx.pick}</p>
      </div>
      <div className="hrv-pay" aria-live="polite">
        <h2 id="hrv-p-h">{tx.tree}</h2>
        {plot ? (
          <>
            <div className="hr-tabs" role="group" aria-label={UI2.plot[lang]}>{free.map((p) => <button key={p.code} type="button" aria-pressed={p.code === plot.code} onClick={() => setCode(p.code)}>{p.code}</button>)}</div>
            <p className="hrv-price">AED {fmt(plot.aed)}</p>
            <h3>{tx.pay}</h3>
            <ol>{PAYMENT.map((s) => <li key={s.share}><span>{s.label[lang]}</span><strong>AED {fmt((plot.aed * s.share) / 100)}</strong><em>{s.share}%</em></li>)}</ol>
            <Link href={`/showcase/halo-ridge/?plot=${plot.code}${q ? "&lang=ar" : ""}#enquire`} className="hr-btn">{tx.ask}</Link>
          </>
        ) : (
          <><p>{tx.none}</p><Link href={`/showcase/halo-ridge/${q}#enquire`} className="hr-btn">{tx.ask2}</Link></>
        )}
        <p className="hr-small">{UI.paymentNote[lang]}</p>
      </div>
    </section>
  );
}

export default function VillaPage({ id }: { id: string }) {
  const want = useQuery("lang");
  const [own, setOwn] = useState<Lang | null>(null);
  const lang: Lang = own ?? (want === "ar" ? "ar" : "en");
  const v = RESIDENCES.find((x) => x.id === id)!, house = HOUSES[v.id], tx = TX[lang], q = lang === "ar" ? "?lang=ar" : "";
  const ft = lang === "ar" ? "قدم²" : "ft²";
  const free = PLOTS.filter((p) => p.type === v.id && p.status === "available");
  return (
    <div className="hr hrv" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <header className="hr-bar" data-solid="1">
        <Link href={`/showcase/halo-ridge/${q}`} className="hr-mark" style={{ textDecoration: "none" }}>{lang === "ar" ? "هالو ريدج" : "Halo Ridge"}</Link>
        <span className="hr-tag">{UI.tag[lang]}</span>
        <span className="hr-note">{UI.concept[lang]}</span>
        <Link href={`/showcase/halo-ridge/${q}#availability`} className="hr-back">{UI2.avail[lang]}</Link>
        <button type="button" className="hr-lang" lang={lang === "en" ? "ar" : "en"} onClick={() => setOwn(lang === "en" ? "ar" : "en")}>{UI.lang[lang]}</button>
      </header>
      <main>
        <section className="hrv-top" aria-labelledby="hrv-h">
          <div className="hrv-top-text">
            <h1 id="hrv-h">{v.name[lang]}</h1>
            <p>{house.story[lang]}</p>
            <dl>
              <div><dt>{UI.beds[lang]}</dt><dd>{v.beds}</dd></div>
              <div><dt>{UI.built[lang]}</dt><dd>{fmt(v.built)} {ft}</dd></div>
              <div><dt>{UI.plot[lang]}</dt><dd>{fmt(v.plot)} {ft}</dd></div>
              {free.length > 0 && <div><dt>{tx.from}</dt><dd>AED {fmt(Math.min(...free.map((p) => p.aed)))}</dd></div>}
            </dl>
          </div>
          <div className="hrv-top-pic"><Img src={still(house.hero)} alt={v.note[lang]} eager sizes="(max-width: 860px) 100vw, 60vw" widths={[800, 1200, 1600]} /></div>
        </section>
        <House key={v.id} id={v.id} lang={lang} />
        <Crescent key={`c-${v.id}`} id={v.id} lang={lang} q={q} />
        <nav className="hrv-others" aria-label={tx.others}>
          {RESIDENCES.filter((x) => x.id !== v.id).map((x) => (
            <Link key={x.id} href={`/showcase/halo-ridge/${x.id}/${q}`}>
              <span className="hrv-o-pic"><Img src={still(HOUSES[x.id].hero)} alt="" sizes="(max-width: 860px) 100vw, 50vw" widths={[600, 1000]} /></span>
              <h3>{x.name[lang]}</h3>
              <p>{x.beds} {UI.beds[lang]}, {fmt(x.built)} {ft}. {x.note[lang]}.</p>
            </Link>
          ))}
        </nav>
      </main>
      <footer className="hr-foot"><p>{UI.footer[lang]}</p><Link href="/showcase/">{UI.back[lang]}</Link></footer>
    </div>
  );
}
