"use client";

// One page for each area. A large jointed figure stands inside a goniometer, the protractor physios use: you drag the
// limb to where yours stops today, and the page shows which ordinary things that already allows. The angle can be
// taken along to the first visit. It measures, it never diagnoses.

import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type PointerEvent as PE, type ReactNode } from "react";
import { PHYSIOS, RED_FLAGS, VISITS, aed, type AreaId, type PhysioId } from "@/lib/showcase/align";
import { JOINTS } from "@/lib/showcase/align-joints";
import { Img } from "../kit/Img";
import { dubaiDay, Footer, free, Header, hhmm, MON, noSub, WD } from "./Chrome";

type Fig = { box: string; base: number; dir: 1 | -1; r: number; still: ReactNode; limb: (d: number) => ReactNode };
const L = ({ d, w, c = "alj-b" }: { d: string; w: number; c?: string }) => <path d={d} strokeWidth={w} className={c} />;
const Foot = ({ x = 0, y = 0, c = "alj-b" }: { x?: number; y?: number; c?: string }) => <path d={`M${x - 22} ${y + 8}Q${x - 24} ${y - 26} ${x + 18} ${y - 22}Q${x + 74} ${y - 6} ${x + 80} ${y + 10}Q${x + 82} ${y + 20} ${x + 66} ${y + 20}H${x - 16}Q${x - 22} ${y + 18} ${x - 22} ${y + 8}Z`} className={`${c} is-solid`} />;

const FIGS: Record<AreaId, Fig> = {
  knee: { box: "-300 -270 600 580", base: 90, dir: 1, r: 262, still: <><L d="M24 -260V-196L30 236" w={52} c="alj-g" /><Foot x={30} y={250} c="alj-g" /><L d="M12 -330V-206" w={104} /><L d="M4 -206L0 0" w={66} /></>, limb: () => <><L d="M0 0V196" w={50} c="alj-m" /><Foot x={0} y={214} c="alj-m" /></> },
  hip: { box: "-210 -330 560 640", base: 90, dir: -1, r: 268, still: <><L d="M-6 0L-10 250" w={56} c="alj-g" /><Foot x={-10} y={268} c="alj-g" /><L d="M0 0L6 -168" w={96} /><circle cx="18" cy="-268" r="42" className="alj-b is-solid" /></>, limb: (d) => <><L d="M0 0V178" w={66} c="alj-m" /><g transform={`translate(0 178) rotate(${-d})`}><L d="M0 0V150" w={50} c="alj-m" /><Foot x={0} y={166} c="alj-m" /></g></> },
  neck: { box: "-290 -290 580 420", base: 270, dir: 1, r: 236, still: <><path d="M-226 30Q-214 -34 -92 -40H92Q214 -34 226 30Q214 84 92 74H-92Q-214 84 -226 30Z" className="alj-b is-solid" /></>, limb: () => <><path d="M-62 -4Q-62 -92 0 -96Q62 -92 62 -4Q58 66 0 70Q-58 66 -62 -4Z" className="alj-m is-solid" /><path d="M-13 -92L0 -120L13 -92Z" className="alj-m is-solid" /><circle cx="-64" cy="-2" r="12" className="alj-m is-solid" /><circle cx="64" cy="-2" r="12" className="alj-m is-solid" /></> },
  upper: { box: "-300 -290 600 470", base: 270, dir: 1, r: 246, still: <><rect x="-120" y="-116" width="240" height="250" rx="54" className="alj-g is-solid" /><L d="M-58 -30V-200M58 -30V-200" w={62} /></>, limb: () => <><path d="M-216 14Q-204 -46 -92 -50H92Q204 -46 216 14Q204 64 92 56H-92Q-204 64 -216 14Z" className="alj-m is-solid" /><path d="M-190 -6Q-120 -128 40 -104M190 -6Q120 -122 -40 -92" strokeWidth={34} className="alj-m" /><circle r="50" cy="-8" className="alj-h" /><path d="M-10 -56L0 -78L10 -56Z" className="alj-h" /></> },
  lower: { box: "-210 -340 620 650", base: 270, dir: 1, r: 304, still: <><L d="M-4 6L0 246" w={70} /><Foot x={0} y={264} /></>, limb: (d) => <><L d="M0 0Q-16 -90 6 -168" w={90} c="alj-m" /><circle cx="24" cy="-262" r="42" className="alj-m is-solid" /><g transform={`translate(4 -164) rotate(${-d})`}><L d="M0 0L10 92L22 176" w={32} c="alj-h2" /></g></> },
  shoulder: { box: "-240 -310 580 620", base: 90, dir: -1, r: 280, still: <><L d="M0 26V250" w={112} /><circle cx="14" cy="-104" r="46" className="alj-b is-solid" /><L d="M4 -30L8 -70" w={36} /></>, limb: () => <><L d="M0 0L4 116L2 208" w={42} c="alj-m" /><circle cx="2" cy="224" r="22" className="alj-m is-solid" /></> },
  elbow: { box: "-190 -322 520 640", base: 90, dir: -1, r: 246, still: <><L d="M-46 -188V240" w={110} c="alj-g" /><circle cx="-34" cy="-262" r="44" className="alj-g is-solid" /><L d="M-14 -170L0 0" w={48} /></>, limb: () => <><L d="M0 0V152" w={40} c="alj-m" /><path d="M-18 150H18L20 206Q0 226 -20 206Z" className="alj-m is-solid" /></> },
  wrist: { box: "-300 -290 620 420", base: 0, dir: -1, r: 266, still: <><path d="M-330 -48L0 -27A27 27 0 0 1 0 27L-330 54Z" className="alj-b is-solid" /></>, limb: () => <><path d="M0 -25C40 -37 86 -36 118 -27L212 -15Q225 -6 212 4L124 14C86 36 40 35 0 25Z" className="alj-m is-solid" /><path d="M34 18Q82 56 132 50" strokeWidth={22} className="alj-m" /></> },
  ankle: { box: "-250 -330 600 460", base: 270, dir: 1, r: 292, still: <><path d="M-250 74H350" className="alj-floor" /><path d="M-50 58Q-58 4 -16 -10H24Q70 18 158 34Q178 42 172 62Q170 72 158 72H-40Q-50 70 -50 58Z" className="alj-b is-solid" /></>, limb: (d) => <><L d="M0 0V-196" w={60} c="alj-m" /><g transform={`translate(0 -196) rotate(${-d * 1.6})`}><L d="M0 0L-70 -150" w={70} c="alj-h2" /></g></> },
};

function Goniometer({ id, deg, set }: { id: AreaId; deg: number; set: (d: number) => void }) {
  const j = JOINTS.find((x) => x.id === id)!, f = FIGS[id];
  const svg = useRef<SVGSVGElement>(null), held = useRef(false);
  const at = (d: number, r: number) => { const a = ((f.base + f.dir * d) * Math.PI) / 180; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; };
  const from = (e: PE) => {
    const m = svg.current?.getScreenCTM(); if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    let d = ((((Math.atan2(p.y, p.x) * 180) / Math.PI - f.base) * f.dir + 540) % 360) - 180;
    if (d < -90) d += 360;
    set(Math.round(Math.max(0, Math.min(j.max, d))));
  };
  const sweep = (d: number, r: number) => `M0 0L${at(0, r)}A${r} ${r} 0 ${d > 180 ? 1 : 0} ${f.dir === 1 ? 1 : 0} ${at(Math.max(0.1, d), r)}Z`;
  return (
    <div className="alj-gon">
      <svg ref={svg} viewBox={f.box} aria-hidden onPointerDown={(e) => { held.current = true; e.currentTarget.setPointerCapture(e.pointerId); from(e); }} onPointerMove={(e) => { if (held.current) from(e); }} onPointerUp={() => { held.current = false; }} onPointerCancel={() => { held.current = false; }}>
        <path d={sweep(j.max, f.r)} className="alj-range" />
        <path d={sweep(deg, f.r)} className="alj-sweep" />
        {Array.from({ length: Math.floor(j.max / 5) + 1 }, (_, i) => i * 5).map((d) => <path key={d} d={`M${at(d, f.r)}L${at(d, f.r - (d % 30 ? (d % 15 ? 9 : 15) : 24))}`} className="alj-tick" />)}
        {j.tasks.map(([n, d]) => <circle key={n} cx={at(d, f.r).split(" ")[0]} cy={at(d, f.r).split(" ")[1]} r="8" className={`alj-dot${deg >= d ? " is-in" : ""}`} />)}
        {f.still}
        <g transform={`rotate(${f.dir * deg})`}>{f.limb(f.dir * deg)}</g>
        <path d={`M0 0L${at(deg, f.r + 14)}`} className="alj-needle" />
        <circle r="13" className="alj-pin" />
      </svg>
      <label className="alj-slide"><span>{j.move}, as far as it goes without pain</span><input type="range" min={0} max={j.max} value={deg} onChange={(e) => set(+e.target.value)} aria-valuetext={`${deg} degrees`} /></label>
    </div>
  );
}

function Who({ id, who, deg }: { id: AreaId; who: PhysioId; deg: number | null }) {
  const today = useSyncExternalStore(noSub, dubaiDay, () => "");
  const p = PHYSIOS[who];
  const next = today ? Array.from({ length: 10 }, (_, i) => { const [y, m, d] = today.split("-").map(Number); const t = new Date(Date.UTC(y, m - 1, d + 1 + i)); return { t, free: free(who, t.toISOString().slice(0, 10), t.getUTCDay(), VISITS.assess.mins) }; }).find((x) => x.free.length) : undefined;
  return (
    <section className="alj-who" aria-labelledby="alj-w-h">
      <span className="al-mono" aria-hidden>{p.name[0]}</span>
      <div><h2 id="alj-w-h">You would see {p.name}</h2><p>{p.role}. A first assessment is {VISITS.assess.mins} minutes and {aed(VISITS.assess.aed)}; for sport, {VISITS.sports.mins} minutes and {aed(VISITS.sports.aed)}.</p></div>
      <div>
        <p className="alj-next">{next ? <>First free time: <strong>{WD[next.t.getUTCDay()]} {next.t.getUTCDate()} {MON[next.t.getUTCMonth()]}, {hhmm(next.free[0])}</strong></> : "\u00a0"}</p>
        <Link className="al-btn" href={`/showcase/align/?area=${id}${deg === null ? "" : `&deg=${deg}`}#finder`}>{deg === null ? "Choose a time" : `Take ${deg}° to your first visit`}</Link>
      </div>
    </section>
  );
}

export default function JointPage({ id }: { id: string }) {
  const j = JOINTS.find((x) => x.id === id)!;
  const [deg, setDeg] = useState(() => Math.round(j.typical * 0.62));
  const [mine, setMine] = useState(false);
  const who = ({ neck: "maya", upper: "maya", lower: "maya", shoulder: "omar", elbow: "omar", wrist: "omar", hip: "sara", knee: "sara", ankle: "sara" } as const)[j.id];
  const next = j.tasks.find(([, d]) => deg < d);
  return (
    <div className="al alj">
      <Header />
      <p className="alj-concept">Concept website. ALIGN is fictional, and nothing here is medical advice.</p>
      <main>
        <section className="alj-hero" aria-labelledby="alj-h">
          <div className="alj-say">
            <h1 id="alj-h">{j.name}</h1>
            <p className="alj-line">{j.line}</p>
            <p className="alj-deg" aria-live="polite"><strong>{deg}°</strong><span>{deg >= j.typical ? "Where most people stop, or past it" : `Most people reach about ${j.typical}°`}</span></p>
            <ul className="alj-tasks">
              {j.tasks.map(([n, d]) => <li key={n} className={deg >= d ? "is-in" : ""}><button type="button" onClick={() => { setDeg(d); setMine(true); }}><i aria-hidden /><span>{n}</span><b>{d}°</b></button></li>)}
            </ul>
            <p className="alj-hint">{next ? `${next[1] - deg}° more and you can ${next[0][0].toLowerCase()}${next[0].slice(1)}.`.replace("you can most of an ordinary day", "you have most of an ordinary day") : "That covers everything on this list."}</p>
          </div>
          <Goniometer id={j.id} deg={deg} set={(d) => { setDeg(d); setMine(true); }} />
        </section>
        <section className="alj-check" aria-labelledby="alj-c-h">
          <div>
            <h2 id="alj-c-h">What we check first</h2>
            <dl>{j.checks.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
          <div className="alj-pic"><Img src={j.img} alt={j.alt} sizes="(min-width: 900px) 42vw, 100vw" widths={[800, 1200]} /></div>
        </section>
        <section className="alj-plan" aria-labelledby="alj-p-h">
          <h2 id="alj-p-h">How a plan goes</h2>
          <ol>{j.plan.map((p) => { const [a, ...b] = p.split(": "); return <li key={a}><strong>{a}</strong><span>{b.join(": ").replace(/^./, (c) => c.toUpperCase())}</span></li>; })}</ol>
          <p>Your physio sets the numbers. You get every exercise on video before you leave.</p>
        </section>
        <Who id={j.id} who={who} deg={mine ? deg : null} />
        <section className="alj-doc" aria-labelledby="alj-d-h">
          <h2 id="alj-d-h">See a doctor first if you have</h2>
          <ul>{RED_FLAGS.map((r) => <li key={r}>{r}</li>)}</ul>
          <p>In an emergency in the UAE, call 998 for an ambulance.</p>
        </section>
        <nav className="alj-more" aria-label="Other areas">{JOINTS.map((x) => <Link key={x.id} href={`/showcase/align/${x.id}/`} aria-current={x.id === j.id ? "page" : undefined}>{x.name}</Link>)}</nav>
        <p className="alj-src">Angles are rounded from published measurements of healthy adults ({j.from}). Yours can be different and still be fine.</p>
      </main>
      <Footer />
    </div>
  );
}
