"use client";

// A CLOUDLINE villa page. The camera comes down the ridge to the villa you chose. Then the thing a buyer up here wants
// to know: where the sun is. The shadows of the house are worked out for the day and the minute, on its own plot.

import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { IMG, PLOTS, ROOMS_LIST, aed, statusLabel, type Plot } from "@/lib/showcase/cloudline";
import { BLOCKS, DECK, LAT, LON, MORE, POOL, TZ, corners, early, horizon, place, poolSun, scale, shadows, within } from "@/lib/showcase/cloudline-villas";
import { useDubaiNow } from "../kit/dubai";
import { Img } from "../kit/Img";
import { dayOfYear, hhmm, sunAt } from "../kit/sun";
import { Bar, Footer } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

const href = (id: string) => `/showcase/cloudline/${id.toLowerCase()}/`;
const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
const hm = (m: number) => `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;

function Sun({ p }: { p: Plot }) {
  const m = MORE[p.id];
  const now = useDubaiNow();
  const today = now ? dayOfYear(new Date(`${now.key}T12:00:00`)) : 356;
  const [season, setSeason] = useState(0);
  const days: [string, number][] = [["Today", today], ["Midsummer", 172], ["Equinox", 79], ["Midwinter", 355]];
  const n = days[season][1];
  const d = useMemo(() => early(n, p.elevation), [n, p.elevation]);
  const pool = useMemo(() => poolSun(m.turn, n, p.elevation), [m.turn, n, p.elevation]);
  const [v, setV] = useState(620);
  const min = d.up + (v / 1000) * (d.down - d.up);
  const s = sunAt(n, min, LAT, LON, TZ);
  const cast = shadows(m.turn, Math.max(s.alt, 0.6), s.az);
  const t = place(m.turn);
  const mid = t([(POOL[0] + POOL[2]) / 2, (POOL[1] + POOL[3]) / 2]);
  const shaded = cast.some((c) => within(mid, c));
  const R = 40;
  const spot = (alt: number, az: number): [number, number] => { const r = R * (1 - Math.max(0, alt) / 118), a = (az * Math.PI) / 180; return [Math.sin(a) * r, -Math.cos(a) * r]; };
  const arc = Array.from({ length: 41 }, (_, i) => { const q = sunAt(n, d.up + (i / 40) * (d.down - d.up), LAT, LON, TZ); return spot(q.alt, q.az); });
  const [sx, sy] = spot(s.alt, s.az);
  const warm = Math.max(0, 1 - Math.max(0, s.alt) / 26);
  return (
    <section className="clv-sun" id="sun" aria-labelledby="clv-s-h" style={{ "--warm": warm.toFixed(3) } as CSSProperties}>
      <div className="clv-sun-text">
        <h2 id="clv-s-h">Where the sun is</h2>
        <p>{m.days}</p>
        <div className="clv-seasons" role="group" aria-label="Day of the year">
          {days.map(([k], i) => <button key={k} type="button" aria-pressed={season === i} onClick={() => setSeason(i)}>{k}</button>)}
        </div>
        <label className="clv-hour">
          <strong>{hhmm(min)}</strong>
          <span>{shaded ? "The pool is in shade" : "The pool is in the sun"}</span>
          <input type="range" min={0} max={1000} value={v} style={{ "--at": `${v / 10}%` } as CSSProperties} aria-label="Time of day" aria-valuetext={`${hhmm(min)}, ${shaded ? "the pool is in shade" : "the pool is in the sun"}`} onChange={(e) => setV(Number(e.target.value))} />
        </label>
        <dl>
          <div><dt>Sunrise</dt><dd>{hhmm(d.up)}</dd></div>
          <div><dt>Sunset</dt><dd>{hhmm(d.down)}</dd></div>
          <div><dt>Sun on the pool</dt><dd>{hm(pool)}</dd></div>
        </dl>
        <p className="cl-small">At {p.elevation.toLocaleString("en-US")} metres the sun comes up {d.gain} minutes before it does on the coast. Worked out for Jebel Jais; the summit behind is left out.</p>
      </div>
      <svg className="clv-map" viewBox="-54 -46 108 92" role="img" aria-label={`${p.name} from above, north at the top, at ${hhmm(min)}`}>
        <g className="clv-contours">
          {[46, 38, 31, 25].map((r, i) => <path key={r} d={`M${-r * 1.1} ${r * 0.1}C${-r} ${-r * 0.7} ${-r * 0.3} ${-r * 0.95} ${r * 0.3} ${-r * 0.8}S${r * 1.15} ${-r * 0.1} ${r} ${r * 0.4} ${r * 0.2} ${r * 0.98} ${-r * 0.36} ${r * 0.8} ${-r * 1.12} ${r * 0.6} ${-r * 1.1} ${r * 0.1}Z`} style={{ "--i": i } as CSSProperties} />)}
        </g>
        <polygon points={pts(corners(DECK).map(t))} className="clv-deck" />
        <polygon points={pts(corners(POOL).map(t))} className="clv-pool" />
        <g className="clv-shadow">{cast.map((c, i) => <polygon key={i} points={pts(c)} />)}</g>
        <polygon points={pts(corners(BLOCKS[2].box).map(t))} className="clv-block" />
        <polygon points={pts(corners(BLOCKS[0].box).map(t))} className="clv-block" />
        <polygon points={pts(corners(BLOCKS[1].box).map(t))} className="clv-block is-upper" />
        <circle r={R} className="clv-ring" />
        <polyline points={pts(arc)} className="clv-arc" />
        {["N", "E", "S", "W"].map((c, i) => { const a = (i * Math.PI) / 2; return <text key={c} x={Math.sin(a) * (R + 3.2)} y={-Math.cos(a) * (R + 3.2) + 1.1} textAnchor="middle">{c}</text>; })}
        <line x1={sx} y1={sy} x2="0" y2="0" className="clv-ray" />
        <circle cx={sx} cy={sy} r="2.6" className="clv-disc" />
      </svg>
    </section>
  );
}

export default function VillaPage({ id }: { id: string }) {
  const p = PLOTS.find((x) => x.id.toLowerCase() === id)!;
  const m = MORE[p.id];
  const rest = PLOTS.filter((x) => x.id !== p.id);
  const stages = [0.2, 0.25, 0.3, 0.25];
  const names = ["To reserve", "When the ground is cut", "When the roof is on", "With the keys"];
  const lo = 1555, hi = 1625;
  return (
    <div className="cl clv">
      <a href="#sun" className="cl-skip">Skip to the sun study</a>
      <Bar />
      <Link className="cl-concept" href="/showcase/cloudline/#faq">Concept website. CLOUDLINE is fictional.</Link>
      <StepAside tag=".cl-concept" />
      <main>
        <section className="clv-hero" style={{ "--x": `${p.x}%`, "--y": `${p.y}%` } as CSSProperties} aria-labelledby="clv-h">
          <div className="clv-camera"><Img src={IMG.ridge} alt="The ridge from the air: five dark stone villas on a spur of rock above the clouds" eager sizes="260vw" widths={[1200, 1600]} /></div>
          <div className="clv-hero-text">
            <h1 id="clv-h">{p.name}</h1>
            <p>{m.line}</p>
          </div>
          <p className="clv-height"><strong>{p.elevation.toLocaleString("en-US")}</strong> metres</p>
        </section>
        <section className="clv-facts">
          <div>
            <p className="clv-lede">{m.land}</p>
            <p>{p.note} It faces {p.faces.charAt(0).toLowerCase() + p.faces.slice(1)}.</p>
          </div>
          <dl>
            <div><dt>Built</dt><dd>{p.built} m²</dd></div>
            <div><dt>Plot</dt><dd>{p.plot.toLocaleString("en-US")} m²</dd></div>
            <div><dt>Bedrooms</dt><dd>{p.beds}</dd></div>
            <div><dt>Horizon on a clear day</dt><dd>{horizon(p.elevation)} km</dd></div>
          </dl>
        </section>
        <Sun p={p} />
        <section className="clv-rooms" aria-labelledby="clv-r-h">
          <h2 id="clv-r-h">Inside</h2>
          <ul>
            {ROOMS_LIST.map((r) => (
              <li key={r.id}>
                <div><Img src={r.img} alt={r.alt} sizes="(min-width: 900px) 32vw, 80vw" widths={[480, 800, 1200]} /></div>
                <h3>{r.name}<span>{scale(p, r.area)} m²</span></h3>
                <p>{r.line}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="clv-price" aria-labelledby="clv-p-h">
          <div>
            <span className={`cl-status is-${p.status}`}>{statusLabel[p.status]}</span>
            <h2 id="clv-p-h">{p.status === "sold" ? "This one has gone" : aed(p.price)}</h2>
            <p>{p.status === "sold" ? "High Point was the first to go. Three of the others are still for sale." : p.status === "reserved" ? "Someone is deciding. Come up anyway, and we will call you first if they don't." : "The plot, the finished villa, and the road, water and power to it."}</p>
            <Link className="cl-btn" href={p.status === "sold" ? "/showcase/cloudline/#availability" : `/showcase/cloudline/?plot=${p.id}#viewing`}>{p.status === "sold" ? "See what is left" : "Come up and see it"}</Link>
          </div>
          {p.status !== "sold" && (
            <ol>
              {stages.map((s, i) => <li key={s + names[i]} style={{ "--s": s } as CSSProperties}><span>{names[i]}</span><strong>{aed(Math.round((p.price * s) / 10000) * 10000)}</strong><em>{s * 100}%</em></li>)}
            </ol>
          )}
        </section>
        <nav className="clv-ridge" aria-label="The other villas">
          <svg viewBox="0 0 1000 170" aria-hidden preserveAspectRatio="none"><path d="M0 170V98C90 92 130 82 200 80S330 72 400 68 520 58 600 52 720 24 800 18 940 46 1000 58V170Z" /></svg>
          <ul>
            {[...rest, p].sort((a, b) => a.elevation - b.elevation).map((x) => (
              <li key={x.id} style={{ "--e": ((x.elevation - lo) / (hi - lo)).toFixed(3) } as CSSProperties}>
                <Link href={href(x.id)} aria-current={x.id === p.id ? "page" : undefined}><strong>{x.name}</strong><span>{x.elevation.toLocaleString("en-US")} m</span><em>{x.status === "available" ? aed(x.price) : statusLabel[x.status]}</em></Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
