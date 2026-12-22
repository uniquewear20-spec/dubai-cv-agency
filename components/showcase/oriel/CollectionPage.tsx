"use client";

// ORIEL 88, one collection of floors. The lift is the page: ride it and the floor plate changes, with the homes that
// are free lit up. Open one for its plan, its rooms to the square foot and what it really takes to buy it in Dubai.

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ALT, COLLECTIONS, FLOORS, GRID, GRID_TEXT, IMG, fmtAED, heightOf, type CollectionId } from "@/lib/showcase/oriel";
import { CORE, KEEP, PLATE, STORY, TX, cheapest, costs, free, plate, sizes, type Home, type Kind } from "@/lib/showcase/oriel-plans";
import { Img } from "../kit/Img";
import { Shell } from "./Chrome";
import { useOriel } from "./state";

const HERO: Record<CollectionId, { src: string; alt: keyof typeof ALT; at: string; zoom: number }> = {
  canal: { src: IMG.aerial, alt: "aerial", at: "46% 100%", zoom: 2 },
  city: { src: IMG.aerial, alt: "aerial", at: "34% 34%", zoom: 1.7 },
  horizon: { src: IMG.view, alt: "view", at: "50% 40%", zoom: 1.02 },
  sky: { src: IMG.twilight, alt: "twilight", at: "41% 20%", zoom: 1.75 },
  crown: { src: IMG.twilight, alt: "twilight", at: "41% 6%", zoom: 2.7 },
};

function Furniture({ k, r: [x, y, w, h] }: { k: Kind; r: [number, number, number, number] }) {
  const cx = x + w / 2, cy = y + h / 2;
  switch (k) {
    case "bed": return <><rect x={cx - 2} y={cy - 2.2} width="4" height="4.4" rx=".3" /><path d={`M${cx - 2} ${cy - 1}h4`} /></>;
    case "living": return <><path d={`M${cx - 3.4} ${cy - 2.6}h6.8v1.5h-5.3v3.6h-1.5z`} /><rect x={cx - 0.6} y={cy + 0.2} width="2.6" height="1.6" rx=".3" /></>;
    case "dining": return <><rect x={cx - 1.2} y={cy - 2.4} width="2.4" height="4.8" rx=".4" />{[-1.6, 0, 1.6].map((d) => <g key={d}><circle cx={cx - 2.1} cy={cy + d} r=".55" /><circle cx={cx + 2.1} cy={cy + d} r=".55" /></g>)}</>;
    case "kitchen": return <><rect x={cx - 1.9} y={cy - 0.7} width="3.8" height="1.5" rx=".2" /><path d={`M${x + 0.5} ${y + 0.5}h${w - 1}v.9h${1 - w}z`} /></>;
    case "bath": return <><rect x={cx - 2} y={cy - 1} width="4" height="1.9" rx=".9" /></>;
    case "study": return <><rect x={cx - 1.7} y={cy - 0.8} width="3.4" height="1.5" rx=".2" /><circle cx={cx} cy={cy + 1.6} r=".6" /></>;
    case "pool": return <rect x={x + 1.4} y={y + 1.4} width={w - 6} height={h - 2.8} rx=".5" className="orp-water" />;
    case "dress": return <path d={`M${x + 0.6} ${y + 0.6}h1.3v${h - 1.2}h-1.3zM${x + w - 1.9} ${y + 0.6}h1.3v${h - 1.2}h-1.3z`} />;
    default: return null;
  }
}

function Plate({ homes, on, pick }: { homes: Home[]; on: Home; pick: (h: Home) => void }) {
  const { lang, t } = useOriel();
  const tx = TX[lang];
  const fins = Array.from({ length: 15 }, (_, i) => 4 + i * 2.57);
  return (
    <svg className="orp-plate" viewBox="-3 -3 50 50" direction="ltr" role="group" aria-label={tx.plate}>
      <g className="orp-fins">{fins.map((v) => <path key={v} d={`M${v} -.4v-1.5M${v} ${PLATE + 0.4}v1.5M-.4 ${v}h-1.5M${PLATE + 0.4} ${v}h1.5`} />)}</g>
      <rect width={PLATE} height={PLATE} rx="1.2" className="orp-slab" />
      {homes.map((h) => {
        const xs = h.rooms.flatMap((r) => [r.r[0], r.r[0] + r.r[2]]), ys = h.rooms.flatMap((r) => [r.r[1], r.r[1] + r.r[3]]);
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
        const me = h.code === on.code;
        return (
          <g key={h.code} className={`orp-home is-${h.status}${me ? " is-on" : ""}`} role="button" tabIndex={0} aria-pressed={me} aria-label={`${tx.home(h.code)}, ${t.beds(h.beds)}, ${t.status[h.status]}`} onClick={() => pick(h)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(h); } }}>
            {h.rooms.map((r, i) => <rect key={i} x={r.r[0]} y={r.r[1]} width={r.r[2]} height={r.r[3]} />)}
            <g className="orp-furn">{h.rooms.map((r, i) => <Furniture key={i} k={r.kind} r={r.r} />)}</g>
            {!me && <><circle cx={cx} cy={cy} r="3.1" /><text x={cx} y={cy + 0.9} textAnchor="middle">{h.code}</text></>}
          </g>
        );
      })}
      <g className="orp-core"><rect x={CORE} y={CORE} width={PLATE - CORE * 2} height={PLATE - CORE * 2} />{[0, 1, 2].map((i) => <path key={i} d={`M${CORE + 1.2 + i * 3.3} ${CORE + 1.2}h2.8v3.6h-2.8zl2.8 3.6m0-3.6l-2.8 3.6`} />)}<text x={PLATE / 2} y={PLATE / 2 + 3.2} textAnchor="middle">{tx.core}</text></g>
    </svg>
  );
}

function Body({ id }: { id: CollectionId }) {
  const { t, lang, open } = useOriel();
  const tx = TX[lang];
  const c = COLLECTIONS.find((x) => x.id === id)!;
  const first = cheapest(id);
  const start = id === "crown" ? 87 : (first?.floor ?? c.from);
  const [floor, setFloor] = useState(start);
  const [code, setCode] = useState(first?.code ?? "");
  const homes = plate(floor);
  const home = homes.find((h) => h.code === code) ?? homes.find((h) => h.status === "available") ?? homes[0];
  const m = heightOf(floor), k = floor / FLOORS, buy = costs(home.price), hero = HERO[id];
  const n = free(id);
  return (
    <>
      <section className="orp-hero" aria-labelledby="orp-h">
        <div className="orp-hero-pic" style={{ "--at": hero.at, "--z": hero.zoom } as CSSProperties}><Img src={hero.src} alt={ALT[hero.alt][lang]} eager sizes="180vw" widths={[1200, 1600]} /></div>
        <div className="orp-hero-text">
          <p>{tx.floors(c.from, c.to)}</p>
          <h1 id="orp-h">{c.name[lang]}</h1>
          <p className="orp-story">{STORY[id][lang]}</p>
          <dl>
            <div><dt>{tx.size}</dt><dd>{c.size[0] === c.size[1] ? c.size[0].toLocaleString("en") : `${c.size[0].toLocaleString("en")}–${c.size[1].toLocaleString("en")}`} {t.sqft}</dd></div>
            {first && <div><dt>{tx.from}</dt><dd>{fmtAED(first.price, lang)}</dd></div>}
            <div><dt>{t.status.available}</dt><dd>{tx.left(n)}</dd></div>
          </dl>
        </div>
      </section>
      <section className="orp-lift" id="lift" aria-labelledby="orp-l-h">
        <div className="orp-ride">
          <h2 id="orp-l-h">{c.from === c.to || id === "crown" ? tx.floors(87, 88) : tx.lift}</h2>
          <p className="orp-n" aria-live="polite">{floor}</p>
          {id !== "crown" && (
            <div className="orp-buttons">
              <button type="button" aria-label={t.down} disabled={floor <= c.from} onClick={() => setFloor((f) => f - 1)}>−</button>
              <input type="range" dir="ltr" min={c.from} max={c.to} value={floor} aria-label={t.floor} onChange={(e) => setFloor(Number(e.target.value))} />
              <button type="button" aria-label={t.up} disabled={floor >= c.to} onClick={() => setFloor((f) => f + 1)}>+</button>
            </div>
          )}
          <figure className="or-view">
            <div className="or-view-frame" style={{ "--k": k } as CSSProperties}><Img src={IMG.view} alt={ALT.view[lang]} sizes="(max-width: 900px) 100vw, 40vw" widths={[800, 1200]} /><span className="or-view-haze" aria-hidden /></div>
            <figcaption>{tx.up(m, Math.round(3.57 * Math.sqrt(m)))}</figcaption>
          </figure>
        </div>
        <div className="orp-plan">
          <Plate homes={homes} on={home} pick={(h) => setCode(h.code)} />
          {homes.length > 1 && <p>{tx.plate}</p>}
        </div>
      </section>
      <section className="orp-home-info" aria-live="polite">
        <div>
          <h2>{tx.home(home.code)}</h2>
          <p className="orp-sub">{t.beds(home.beds)}, {home.sqft.toLocaleString("en")} {t.sqft}. {t.facing}: {home.facing[lang]}.</p>
          <ul>{sizes(home).filter((r) => r.kind !== "hall").map((r, i) => <li key={i}><span>{r.name[lang]}</span><em>{r.sqft.toLocaleString("en")} {t.sqft}</em></li>)}</ul>
          {home.two && <p>{tx.upstairs}</p>}
        </div>
        <div className="orp-buy">
          <h3>{home.status === "sold" ? t.status.sold : tx.buy}</h3>
          {home.status !== "sold" && (
            <>
              <dl>
                <div><dt>{tx.price}</dt><dd>{fmtAED(home.price, lang)}</dd></div>
                <div><dt>{tx.dld}</dt><dd>{fmtAED(Math.round(buy.dld), lang)}</dd></div>
                <div><dt>{tx.admin}</dt><dd>{fmtAED(buy.admin, lang)}</dd></div>
                <div><dt>{tx.trustee}</dt><dd>{fmtAED(buy.trustee, lang)}</dd></div>
                <div><dt>{tx.agent}</dt><dd>{fmtAED(Math.round(buy.agent), lang)}</dd></div>
                <div className="is-sum"><dt>{tx.day}</dt><dd>{fmtAED(Math.round(buy.all), lang)}</dd></div>
              </dl>
              <p>{tx.keep(fmtAED(home.sqft * KEEP, lang))}</p>
              <p className="orp-note">{tx.note}</p>
              <button type="button" className="or-btn or-btn-solid" onClick={() => open("notice")}>{home.status === "available" ? tx.ask : tx.wait}</button>
            </>
          )}
        </div>
      </section>
      <section className="orp-inside" aria-labelledby="orp-i-h">
        <h2 id="orp-i-h">{tx.inside}</h2>
        <ul>{GRID.interiors.map((src, i) => <li key={src}><div><Img src={src} alt={GRID_TEXT.interiors[i].name[lang]} sizes="(max-width: 800px) 100vw, 50vw" widths={[600, 1000, 1400]} /></div><h3>{GRID_TEXT.interiors[i].name[lang]}</h3><p>{GRID_TEXT.interiors[i].note[lang]}</p></li>)}</ul>
      </section>
      <nav className="orp-stack" aria-labelledby="orp-s-h">
        <h2 id="orp-s-h">{tx.others}</h2>
        <ol>
          {[...COLLECTIONS].reverse().map((x) => (
            <li key={x.id} style={{ "--f": x.to - x.from + 1 } as CSSProperties}>
              <Link href={`/showcase/oriel-88/${x.id}/`} aria-current={x.id === id ? "page" : undefined}><strong>{x.name[lang]}</strong><span>{tx.floors(x.from, x.to)}</span></Link>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export default function CollectionPage({ id }: { id: string }) {
  return <Shell><Body id={id as CollectionId} /></Shell>;
}
