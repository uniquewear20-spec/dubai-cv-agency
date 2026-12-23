"use client";

// A THAHAB tent page. The photograph is the window: turn the evening and the same tent goes from the last sun to lit
// lanterns to the stars, on tonight's real sunset and moon. Then the tent from above, and what a night costs.

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ALT, GRID, ROOM_TEXT, TENTS, aed, moon } from "@/lib/showcase/thahab";
import { INCLUDED, MORE, TX, stars, type TentId } from "@/lib/showcase/thahab-tents";
import { useDubaiNow } from "../kit/dubai";
import { Img } from "../kit/Img";
import { hhmm, sunset } from "../kit/sun";
import { Shell } from "./Chrome";
import { useThahab } from "./state";

const smooth = (v: number) => { const u = Math.min(1, Math.max(0, v)); return u * u * (3 - 2 * u); };
const noSub = () => () => {};

function Evening({ id }: { id: TentId }) {
  const { lang } = useThahab();
  const tx = TX[lang], m = MORE[id], tent = TENTS.find((x) => x.id === id)!;
  const [v, setV] = useState(0);
  const now = useDubaiNow();
  const sun = now ? sunset(new Date(`${now.key}T12:00:00`), 23.1, 53.8, 4) : null;
  const lit = now ? moon(new Date(`${now.key}T12:00:00Z`)).lit : 0;
  const dots = useMemo(() => stars(id), [id]);
  const at = v / 1000;
  const phase = at < 0.2 ? 0 : at < 0.45 ? 1 : at < 0.74 ? 2 : 3;
  const mask = m.lamps.map(([x, y, r]) => `radial-gradient(ellipse ${r}% ${r * 1.33}% at ${x}% ${y}%, #000 8%, rgba(0,0,0,.5) 42%, transparent)`).join(",");
  const pic = { src: tent.img, sizes: "(max-width: 900px) 160vw, 100vw", widths: [800, 1200, 1600] };
  return (
    <section className="thp-evening" style={{ "--n": smooth((at - 0.16) / 0.6).toFixed(3), "--s": smooth((at - 0.5) / 0.45).toFixed(3), "--g": (smooth(at / 0.3) * (1 - smooth((at - 0.34) / 0.3))).toFixed(3) } as CSSProperties} aria-labelledby="thp-h">
      <div className="thp-pic">
        <div className="thp-plate">
          <Img {...pic} alt={ALT[id][lang]} eager />
          <span className="thp-glow" />
          <Img {...pic} alt="" className="thp-night" />
          <span className="thp-lamps" style={{ maskImage: mask, WebkitMaskImage: mask }}><Img {...pic} alt="" /></span>
          <svg viewBox="0 0 100 74.9" preserveAspectRatio="none" aria-hidden className="thp-sky">
            <defs>
              <linearGradient id="thp-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b22" stopOpacity=".86" /><stop offset="1" stopColor="#101a44" stopOpacity=".42" /></linearGradient>
              <filter id="thp-moonlit" colorInterpolationFilters="sRGB"><feColorMatrix values=".11 .10 .02 0 0  .07 .19 .03 0 0  .11 .22 .13 0 0  0 0 0 1 0" /></filter>
            </defs>
            {m.sky.map((p, i) => <polygon key={i} points={p.map(([x, y]) => `${x},${(y * 0.749).toFixed(2)}`).join(" ")} fill="url(#thp-dark)" />)}
            {dots.map((d, i) => <circle key={i} cx={d.x} cy={(d.y * 0.749).toFixed(2)} r={d.r} opacity={d.o} />)}
          </svg>
        </div>
      </div>
      <div className="thp-over">
        <h1 id="thp-h">{tent.name[lang]}</h1>
        <div className="thp-dial">
          <label htmlFor="thp-range"><strong>{tx.phase[phase]}</strong><span>{tx.evening}</span></label>
          <input id="thp-range" type="range" min={0} max={1000} value={v} dir="ltr" aria-valuetext={tx.phase[phase]} onChange={(e) => setV(Number(e.target.value))} />
          <p>{sun !== null ? tx.tonight(hhmm(sun), Math.round(lit * 100)) : " "}</p>
        </div>
      </div>
    </section>
  );
}

function Pegs({ x0, y0, x1, y1 }: { x0: number; y0: number; x1: number; y1: number }) {
  const w = (x1 - x0) / 4;
  const top = Array.from({ length: 5 }, (_, i) => x0 + i * w);
  return (
    <g className="thp-ropes">
      {top.map((x, i) => <path key={`t${i}`} d={`M${x} ${y0}L${x + (i - 2) * 9} ${y0 - 30}m-4 0h8`} />)}
      {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${x1} ${y0 + (y1 - y0) * k}h32m0-4v8`} />)}
    </g>
  );
}

function Plan({ id }: { id: TentId }) {
  const { lang } = useThahab();
  const p = TX[lang].plan;
  const boards = (x: number, y: number, w: number, h: number, down = false) => <path className="thp-boards" d={Array.from({ length: Math.floor((down ? w : h) / 13) }, (_, i) => (down ? `M${x + (i + 1) * 13} ${y}v${h}` : `M${x} ${y + (i + 1) * 13}h${w}`)).join("")} />;
  const bed = (x: number, y: number, w: number, h: number, dir: "r" | "l") => (
    <g className="thp-furn"><rect x={x} y={y} width={w} height={h} rx="4" /><path d={dir === "r" ? `M${x + w - 24} ${y}v${h}` : `M${x + 24} ${y}v${h}`} />{[[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="4.5" />)}</g>
  );
  if (id === "suite")
    return (
      <svg viewBox="-6 0 596 372" className="thp-plan" role="img" aria-label={TX[lang].layout}>
        <Pegs x0={188} y0={44} x1={532} y1={332} />
        <rect x="20" y="44" width="168" height="288" className="thp-deck" />
        {boards(20, 44, 168, 288)}
        <rect x="188" y="44" width="344" height="288" className="thp-canvas" />
        <path d="M188 44V108M188 268v64" className="thp-wall" />
        <path d="M436 44v110M436 226v106" className="thp-wall" />
        <rect x="286" y="106" width="136" height="164" rx="3" className="thp-rug" />
        {bed(342, 146, 84, 84, "r")}
        <g className="thp-furn">
          <rect x="214" y="70" width="38" height="38" rx="9" /><rect x="214" y="268" width="38" height="38" rx="9" /><circle cx="284" cy="80" r="13" /><rect x="286" y="296" width="76" height="24" rx="3" />
          <rect x="456" y="62" width="54" height="104" rx="26" /><path d="M456 236h56v36h-56zM470 254h.1M498 254h.1" /><path d="M456 292h56v28h-56zM456 292l56 28M512 292l-56 28" />
          <rect x="44" y="80" width="82" height="32" rx="6" /><rect x="44" y="128" width="82" height="32" rx="6" /><circle cx="104" cy="248" r="22" /><path d="M96 252q4-18 8-22 8 10 8 20" />
        </g>
        <g className="thp-names"><text x="104" y="300">{p.out}</text><text x="384" y="250">{p.bed}</text><text x="484" y="200">{p.bath}</text></g>
        <text x="6" y="188" className="thp-dunes" transform="rotate(-90 6 188)">{TX[lang].dunes}</text>
      </svg>
    );
  return (
    <svg viewBox="-6 0 672 506" className="thp-plan" role="img" aria-label={TX[lang].layout}>
      <Pegs x0={46} y0={44} x1={614} y1={354} />
      <rect x="46" y="354" width="568" height="116" className="thp-deck" />
      {boards(46, 354, 568, 116, true)}
      <rect x="46" y="44" width="568" height="310" className="thp-canvas" />
      <path d="M46 126h124M46 126V44M490 126h124M214 44v210M446 44v210M214 354v-30M446 354v-30" className="thp-wall" />
      <rect x="246" y="150" width="168" height="142" rx="3" className="thp-rug" />
      {bed(54, 180, 84, 84, "l")}{bed(522, 180, 84, 84, "r")}
      <g className="thp-furn">
        <path d="M252 158h150v26H278v84h-26z" /><rect x="296" y="206" width="66" height="36" rx="4" /><rect x="376" y="206" width="30" height="34" rx="9" />
        <rect x="60" y="60" width="84" height="44" rx="22" /><path d="M164 62h36v42h-36z" /><rect x="516" y="60" width="84" height="44" rx="22" /><path d="M460 62h36v42h-36z" />
        <rect x="470" y="386" width="106" height="52" rx="8" /><circle cx="330" cy="412" r="20" /><rect x="270" y="394" width="32" height="36" rx="9" /><rect x="358" y="394" width="32" height="36" rx="9" />
      </g>
      <g className="thp-names"><text x="96" y="296">{p.bed}</text><text x="564" y="296">{p.beds}</text><text x="330" y="132">{p.sit}</text><text x="150" y="418">{p.deck}</text><text x="130" y="146">{p.bath}</text><text x="532" y="146">{p.bath}</text></g>
      <text x="330" y="496" className="thp-dunes">{TX[lang].dunes}</text>
    </svg>
  );
}

function Body({ id }: { id: TentId }) {
  const { t, lang } = useThahab();
  const tx = TX[lang], m = MORE[id], tent = TENTS.find((x) => x.id === id)!, other = TENTS.find((x) => x.id !== id)!;
  const [nights, setNights] = useState(3);
  const ready = useSyncExternalStore(noSub, () => true, () => false);
  return (
    <>
      <Evening id={id} />
      <section className="thp-about">
        <div>
          <p className="thp-lede">{m.about[lang]}</p>
          <p className="thp-size">{t.sleeps(tent.sleeps)}. {tx.size(m.inside, m.outside)}.</p>
          <dl>{m.facts.map(([k, v]) => <div key={k.en}><dt>{k[lang]}</dt><dd>{v[lang]}</dd></div>)}</dl>
        </div>
        <Plan id={id} />
      </section>
      <section className="thp-price" aria-labelledby="thp-p-h">
        <div>
          <h2 id="thp-p-h">{tx.includes}</h2>
          <ul>{INCLUDED.map((x) => <li key={x.en}>{x[lang]}</li>)}</ul>
        </div>
        <div className="thp-sum" data-ready={ready}>
          <div className="thp-step">
            <span id="thp-n">{tx.nights}</span>
            <div role="group" aria-labelledby="thp-n">
              <button type="button" aria-label={tx.fewer} disabled={nights === 2} onClick={() => setNights((n) => n - 1)}>−</button>
              <output>{nights}</output>
              <button type="button" aria-label={tx.more} disabled={nights === 5} onClick={() => setNights((n) => n + 1)}>+</button>
            </div>
          </div>
          <p className="thp-total" aria-live="polite">{aed(tent.price * nights, lang)}</p>
          <p>{tx.each(aed(tent.price / tent.sleeps, lang), tent.sleeps)}</p>
          <Link href={`/showcase/thahab/?tent=${id}&nights=${nights}#sky`} className="th-btn th-btn-sun">{tx.choose}</Link>
        </div>
      </section>
      <section className="thp-inside" aria-label={tx.inside}>
        <ul>{GRID.room.map((src, i) => <li key={src}><Img src={src} alt={ROOM_TEXT[i][lang]} sizes="(max-width: 700px) 70vw, 25vw" widths={[400, 700]} /><p>{ROOM_TEXT[i][lang]}</p></li>)}</ul>
      </section>
      <Link href={`/showcase/thahab/${other.id}/`} className="thp-other">
        <Img src={other.img} alt={ALT[other.id as TentId][lang]} sizes="100vw" widths={[800, 1200, 1600]} />
        <span>{tx.other}<strong>{other.name[lang]}</strong></span>
      </Link>
    </>
  );
}

export default function TentPage({ id }: { id: string }) {
  return <Shell><Body id={id as TentId} /></Shell>;
}
