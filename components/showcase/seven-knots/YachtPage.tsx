"use client";

// A SEVEN KNOTS yacht page. Lulu opens on one evening at anchor: scroll, or drag the clock, and the sun goes, the lights
// come on and the charter on offer changes with the hour. Both yachts have deck plans to scale you can walk through,
// and a drawing of how close to the beach each one can get.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IMG, PACKAGES, YACHTS, aed, type YachtId } from "@/lib/showcase/seven-knots";
import { CLEAR, MORE, SLOPE, type Deck, type Room } from "@/lib/showcase/seven-knots-yachts";
import { sized } from "@/lib/showcase/media";
import { useDubaiNow } from "../kit/dubai";
import { Img } from "../kit/Img";
import { hhmm, sunset } from "../kit/sun";
import { Footer, Header } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

type Y = (typeof YACHTS)[number];
const plan = (id: YachtId, charter: string) => `/showcase/seven-knots/?yacht=${id}&charter=${charter}#plan`;
const price = (y: Y, id: string) => (id === "night" ? y.overnight : y.hour * PACKAGES.find((p) => p.id === id)!.hours);
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => { const u = clamp(v); return u * u * (3 - 2 * u); };

// the scene starts 75 minutes before the real sunset off Abu Dhabi today and ends 135 minutes after it
const BEFORE = 75, SPAN = 210;
function Evening({ y }: { y: Y }) {
  const box = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const [at, setAt] = useState(0);
  const now = useDubaiNow();
  const down = now ? sunset(new Date(`${now.key}T12:00:00`), 24.47, 54.37, 4) : 17 * 60 + 40;
  useEffect(() => {
    const el = box.current!;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const t = clamp(-(r.top - 65) / (r.height - stage.current!.offsetHeight));
      const n = smooth((t - 0.34) / 0.38);
      stage.current!.style.setProperty("--n", n.toFixed(3));
      stage.current!.style.setProperty("--c", smooth((n - 0.3) / 0.2).toFixed(3));
      stage.current!.style.setProperty("--g", (smooth(t / 0.3) * (1 - smooth((t - 0.4) / 0.26))).toFixed(3));
      if (range.current) range.current.value = String(Math.round(t * 1000));
      setAt(Math.round((t * SPAN) / 5) * (5 / SPAN));
    };
    const on = () => { raf ||= requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const seek = (t: number) => {
    const r = box.current!.getBoundingClientRect();
    scrollTo({ top: r.top + scrollY - 65 + t * (r.height - stage.current!.offsetHeight), behavior: "instant" });
  };
  const min = Math.round((down - BEFORE + at * SPAN) / 5) * 5;
  const phase = at < 0.1 ? "Late afternoon" : at < 0.31 ? "Golden hour" : at < 0.4 ? "Sunset" : at < 0.72 ? "Dusk" : "At anchor, by moonlight";
  const offer = at < 0.1 ? "day" : at < 0.62 ? "sunset" : "night";
  const p = PACKAGES.find((x) => x.id === offer)!;
  const day = sized(IMG.hero, 1600);
  return (
    <section className="skp-cycle" ref={box} aria-labelledby="skp-h1">
      <div className="skp-stage" ref={stage}>
        <div className="skp-view">
          <div className="skp-plate">
            <div className="skp-day">
              {/* the day picture is wider than the night one: its sky and sea are mirrored to fill the frame */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={day} alt="" className="skp-up" />
              <Img src={IMG.hero} alt="Lulu, a navy motor yacht, off a low green island in late afternoon light" eager sizes="(max-width: 800px) 220vw, 112vw" widths={[1200, 1600]} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={day} alt="" className="skp-low" />
            </div>
            <div className="skp-gold" />
            <Img src={IMG.night} alt="" eager sizes="(max-width: 800px) 220vw, 112vw" widths={[1200, 1600]} className="skp-night" />
          </div>
        </div>
        <div className="skp-title">
          <h1 id="skp-h1">{y.name}</h1>
          <p>The name means {y.meaning}. {y.m} metres, {y.day} guests by day, {y.night} overnight.</p>
        </div>
        <div className="skp-hour">
          <div className="skp-clock">
            <time>{hhmm(min)}</time>
            <span>{phase}{at >= 0.1 && at < 0.4 ? `. The sun sets at ${hhmm(down)} today` : ""}</span>
          </div>
          <label className="skp-rail">
            <span>Scroll, or drag through the evening</span>
            <input ref={range} type="range" min={0} max={1000} defaultValue={0} aria-valuetext={`${hhmm(min)}, ${phase}`} onChange={(e) => seek(Number(e.target.value) / 1000)} />
          </label>
          <div className="skp-offer">
            <p><strong>{p.name}</strong>{p.when}. {aed(price(y, offer))}</p>
            <Link className="sk-btn" href={plan(y.id, offer)}>{offer === "night" ? "Plan a night on board" : offer === "sunset" ? "Plan a sunset" : "Plan a full day"}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Still({ y }: { y: Y }) {
  return (
    <section className="skp-still" aria-labelledby="skp-h1">
      <Img src={y.img} alt={y.alt} eager sizes="100vw" widths={[800, 1200, 1600, 2000]} />
      <div className="skp-title">
        <h1 id="skp-h1">{y.name}</h1>
        <p>The name means {y.meaning}. {y.m} metres, {y.day} guests by day, {y.night} overnight.</p>
        <Link className="sk-btn" href={plan(y.id, "day")}>Plan a day on {y.name}</Link>
      </div>
    </section>
  );
}

const S = 24; // units to a metre
function Fit({ r, b }: { r: Room; b: number }) {
  const [a, z] = r.x.map((v) => v * S);
  const [t, u] = (r.y ?? [-b / 2, b / 2]).map((v) => v * S);
  const cx = (a + z) / 2, cy = (t + u) / 2, w = z - a, h = u - t;
  switch (r.kind) {
    case "bed": return <><rect x={cx - 26} y={cy - 24} width="54" height="48" rx="5" /><path d={`M${cx + 12} ${cy - 24}v48`} /></>;
    case "twin": return <><rect x={a + 14} y={cy - 22} width="46" height="18" rx="4" /><rect x={a + 14} y={cy + 4} width="46" height="18" rx="4" /><path d={`M${a + 48} ${cy - 22}v18M${a + 48} ${cy + 4}v18`} /></>;
    case "sofa": return <><path d={`M${a + 16} ${t + 34}v-14h${w - 32}v14M${a + 16} ${u - 34}v14h${w - 32}v-14`} /><rect x={cx - w * 0.22} y={cy - 12} width={w * 0.44} height="24" rx="5" /></>;
    case "table": return <><rect x={cx - w * 0.3} y={cy - 17} width={w * 0.6} height="34" rx="7" />{[-0.22, 0, 0.22].map((k) => <g key={k}><circle cx={cx + w * k} cy={cy - 29} r="7" /><circle cx={cx + w * k} cy={cy + 29} r="7" /></g>)}</>;
    case "sun": return <>{[-1, 1].map((k) => <rect key={k} x={cx - 24} y={cy + (k < 0 ? -34 : 6)} width="52" height="28" rx="6" />)}</>;
    case "helm": return <><circle cx={a + 26} cy={cy} r="13" /><path d={`M${a + 26} ${cy - 13}v26M${a + 13} ${cy}h26`} /><rect x={a + 46} y={cy - 16} width="18" height="32" rx="5" /></>;
    case "galley": return <><path d={`M${a + 10} ${t + 22}h${w - 20}M${a + 10} ${u - 22}h${w - 20}`} /><rect x={cx - 11} y={cy - 26} width="22" height="52" rx="4" /></>;
    case "engine": return <><rect x={cx - w * 0.3} y={cy - 36} width={w * 0.6} height="26" rx="4" /><rect x={cx - w * 0.3} y={cy + 10} width={w * 0.6} height="26" rx="4" /></>;
    case "toys": return <><path d={`M${cx - 44} ${cy - 16}q30-20 78-12v24q-48 8-78-12Z`} /><path d={`M${cx - 34} ${cy + 28}h58`} strokeWidth="9" /></>;
    case "platform": return <path d={`M${cx - 8} ${-h / 2 + 16}V${h / 2 - 16}M${cx} ${-h / 2 + 16}V${h / 2 - 16}M${cx + 8} ${-h / 2 + 16}V${h / 2 - 16}`} />;
    default: return <>{[-1, 1].map((k) => <rect key={k} x={cx - 32} y={cy + (k < 0 ? -30 : 10)} width="60" height="18" rx="4" />)}</>;
  }
}

function Decks({ y }: { y: Y }) {
  const m = MORE[y.id];
  const start = m.decks.find((d) => d.rooms.some((r) => r.id === m.first))!;
  const [deck, setDeck] = useState<Deck>(start);
  const [room, setRoom] = useState<Room>(start.rooms.find((r) => r.id === m.first)!);
  const L = y.m * S, B = m.beam * S;
  const pick = (r: Room) => setRoom(r);
  const hull = `M4 0C${L * 0.05} ${-B * 0.3} ${L * 0.15} ${-B * 0.5} ${L * 0.32} ${-B * 0.5}H${L * 0.93}Q${L * 0.955} ${-B * 0.5} ${L * 0.955} ${-B * 0.4}V${B * 0.4}Q${L * 0.955} ${B * 0.5} ${L * 0.93} ${B * 0.5}H${L * 0.32}C${L * 0.15} ${B * 0.5} ${L * 0.05} ${B * 0.3} 4 0Z`;
  return (
    <section className="skp-decks" aria-labelledby="skp-d-h">
      <div className="skp-decks-head">
        <h2 id="skp-d-h">Walk around {y.name}</h2>
        <div className="skp-tabs" role="group" aria-label="Deck">
          {m.decks.map((d) => <button key={d.id} type="button" aria-pressed={deck.id === d.id} onClick={() => { setDeck(d); setRoom(d.rooms[Math.min(1, d.rooms.length - 1)]); }}>{d.name}</button>)}
        </div>
      </div>
      <div className="skp-plan-scroll">
        <svg className="skp-plan" viewBox={`-10 ${-B / 2 - 24} ${L + 20} ${B + 84}`} role="group" aria-label={`${deck.name} of ${y.name}, seen from above`}>
          <defs>
            <clipPath id="skp-hull"><path d={hull} /><rect x={L * 0.955} y={-B * 0.42} width={L * 0.045} height={B * 0.84} rx="6" /></clipPath>
          </defs>
          <path d={hull} className="skp-hull" />
          <rect x={L * 0.955} y={-B * 0.42} width={L * 0.045} height={B * 0.84} rx="6" className="skp-hull" />
          <g clipPath="url(#skp-hull)" key={deck.id}>
            <rect x={deck.from * S} y={-B / 2} width={(deck.to - deck.from) * S} height={B} className="skp-floor" />
            {deck.rooms.map((r) => {
              const [t, u] = r.y ?? [-m.beam / 2, m.beam / 2];
              return (
                <g key={r.id} className="skp-room" role="button" tabIndex={0} aria-pressed={room.id === r.id} aria-label={r.name} onClick={() => pick(r)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(r); } }}>
                  <rect x={r.x[0] * S} y={t * S} width={(r.x[1] - r.x[0]) * S} height={(u - t) * S} />
                  <g className="skp-fit"><Fit r={r} b={m.beam} /></g>
                </g>
              );
            })}
          </g>
          <path d={hull} className="skp-line" />
          <g className="skp-ruler" transform={`translate(0 ${B / 2 + 26})`}>
            <path d={`M0 0H${L}${Array.from({ length: Math.floor(y.m / 5) + 1 }, (_, i) => `M${i * 5 * S} -5v10`).join("")}`} />
            {[0, 10, 20, 30, 40].filter((v) => v <= y.m).map((v) => <text key={v} x={v * S} y="26" textAnchor={v === 0 ? "start" : v === y.m ? "end" : "middle"}>{v} m</text>)}
          </g>
        </svg>
      </div>
      <div className="skp-room-text" aria-live="polite">
        {room.img && <div className="skp-room-img" key={room.id}><Img src={room.img} alt="" sizes="(min-width: 900px) 40vw, 100vw" widths={[480, 800, 1200]} /></div>}
        <div>
          <h3>{room.name}</h3>
          <p>{room.text}</p>
          <ul className="skp-room-list">
            {deck.rooms.map((r) => <li key={r.id}><button type="button" className="sk-text-btn" aria-pressed={room.id === r.id} onClick={() => pick(r)}>{r.name}</button></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Shallows({ y }: { y: Y }) {
  // 1 metre along the bottom is 5 units; depth is drawn ten times larger so that you can read it
  const K = 6.4, D = 46;
  const near = (id: YachtId) => Math.round(((MORE[id].draft + CLEAR) * SLOPE) / 5) * 5;
  const ship = (x: Y) => {
    const d = near(x.id) * K, w = x.m * 4.2, dr = MORE[x.id].draft * D;
    return (
      <g key={x.id} className={x.id === y.id ? "is-this" : "is-other"} transform={`translate(${130 + d} 120)`}>
        <path d={`M0 0C6 ${dr * 0.8} ${w * 0.1} ${dr} ${w * 0.24} ${dr}H${w * 0.94}L${w} 0Z`} />
        <path d={`M0 0L${-w * 0.05} ${-w * 0.09}H${w}V0Z`} />
        <path d={`M${w * 0.2} ${-w * 0.09}L${w * 0.3} ${-w * 0.17}H${w * 0.78}L${w * 0.84} ${-w * 0.09}Z`} />
        <text x={w * 0.46} y={-w * 0.17 - 14} textAnchor="middle">{x.name}</text>
      </g>
    );
  };
  const other = YACHTS.find((x) => x.id !== y.id)!;
  return (
    <section className="skp-shallow" aria-labelledby="skp-s-h">
      <div>
        <h2 id="skp-s-h">{near(y.id)} metres from the sand</h2>
        <p>{y.name} draws {MORE[y.id].draft} metres, and the captain keeps {CLEAR * 100} centimetres under her. On the slope off the sandbank that puts her anchor about {near(y.id)} metres out. {y.id === "dana" ? "Close enough to swim to breakfast." : "The tender does the rest in a minute and a half."} {other.name} stops at {near(other.id)}.</p>
      </div>
      <svg viewBox="0 0 960 330" role="img" aria-label={`A cross-section of the beach: ${y.name} anchors ${near(y.id)} metres from the sand, ${other.name} ${near(other.id)}`}>
        <path className="skp-water" d={`M130 120H960V${120 + (830 / K / SLOPE) * D}Z`} />
        <path className="skp-sand" d={`M0 92Q80 96 130 120L960 ${120 + (830 / K / SLOPE) * D}V330H0Z`} />
        <path className="skp-surface" d="M130 120H960" />
        {YACHTS.map(ship)}
      </svg>
    </section>
  );
}

export default function YachtPage({ id }: { id: string }) {
  const y = YACHTS.find((x) => x.id === id)!;
  const m = MORE[y.id];
  const other = YACHTS.find((x) => x.id !== y.id)!;
  const rows: [string, string][] = [["Length", `${y.m} m`], ["Beam", `${m.beam} m`], ["Draft", `${m.draft} m`], ["Cabins", `${y.cabins}`], ["Crew", `${y.crew}`], ["Top speed", `${m.top} knots`], ["Hull", m.built], ["Fresh water", m.water]];
  return (
    <div className="sk skp">
      <a href="#prices" className="sk-skip">Skip to the prices</a>
      <Header />
      <Link className="sk-concept" href="/showcase/seven-knots/#faq">Concept website. SEVEN KNOTS is fictional.</Link>
      <StepAside tag=".sk-concept" />
      <main>
        {y.id === "lulu" ? <Evening y={y} /> : <Still y={y} />}
        <Decks y={y} />
        <section className="skp-facts" aria-label={`${y.name} in figures`}>
          <p className="skp-lede">{y.line}</p>
          <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>
        <Shallows y={y} />
        <section className="skp-prices" id="prices" aria-labelledby="skp-p-h">
          <div>
            <h2 id="skp-p-h">What she costs</h2>
            <p>Captain, crew and the first 30 nautical miles of fuel are in the price. VAT at 5 percent is added in the planner, where you also choose the stops and lunch.</p>
            <h3>Always on board</h3>
            <ul>{m.aboard.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
          <ul className="skp-rates">
            {PACKAGES.map((p) => (
              <li key={p.id}>
                <Link href={plan(y.id, p.id)}>
                  <strong>{p.name}</strong>
                  <span>{p.when}</span>
                  <em>{aed(price(y, p.id))}</em>
                  <b>Plan it</b>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <Link href={`/showcase/seven-knots/${other.id}/`} className="skp-other">
          <Img src={other.img} alt={other.alt} sizes="100vw" widths={[800, 1200, 1600]} />
          <span><strong>{other.name}</strong>{other.m} metres, from {aed(other.hour)} an hour</span>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
