"use client";

// SHORELINE NO. 9, walked. The house is cut open along one line from the street to the water, and scrolling walks you
// along it at a person's pace: through the gate, the garden, the hall and the living room, past the pool and down to
// the sand, counting your steps. After it, the schedule of every room.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LEVELS, ROOMS } from "@/lib/showcase/shoreline";
import { LENGTH, STEP, STOPS, TX, ground } from "@/lib/showcase/shoreline-walk";
import { Img } from "../kit/Img";
import { Shell } from "./Chrome";
import { useShore } from "./state";

const U = 44, BASE = 570, H = 900;
const X = (m: number) => m * U, Y = (z: number) => BASE - z * U;
const box = (x: number, z: number, w: number, h: number) => ({ x: X(x), y: Y(z + h), width: w * U, height: h * U });

function Palm({ x, h, s = 1 }: { x: number; h: number; s?: number }) {
  const px = X(x), py = Y(h);
  return (
    <g className="shw-palm">
      <path d={`M${px - 6} ${Y(0)}Q${px + 14 * s} ${Y(h * 0.5)} ${px} ${py}`} />
      {[-170, -140, -100, -62, -28, 4, 32, 150, 184].map((a, i) => { const r = (a * Math.PI) / 180, L = (92 + (i % 3) * 16) * s, ex = px + Math.cos(r) * L, ey = py + Math.sin(r) * L * 0.62 + 34 * s; return <path key={a} d={`M${px} ${py}Q${px + Math.cos(r) * L * 0.62} ${py + Math.sin(r) * L * 0.8 - 10} ${ex} ${ey}Q${px + Math.cos(r) * L * 0.5} ${py + Math.sin(r) * L * 0.5 + 6} ${px} ${py}`} className="leaf" />; })}
    </g>
  );
}

function World() {
  const { lang } = useShore();
  const tx = TX[lang];
  const steps = Array.from({ length: 20 }, (_, i) => `H${X(60 + (i + 1) * 0.3)}V${Y(-(i + 1) * 0.17)}`).join("");
  return (
    <>
      <circle cx={X(97)} cy={Y(3.4)} r="62" className="shw-sun" />
      <path d={`M${X(84)} ${Y(-4.35)}H${X(130)}V${H + 40}H${X(66)}Z`} className="shw-water" />
      <path d={`M${X(-20)} ${Y(0)}H${X(22)}V${Y(-4)}H${X(58)}V${Y(-3.4)}H${X(66)}L${X(84)} ${Y(-4.5)}L${X(130)} ${Y(-8.7)}V${H + 40}H${X(-20)}Z`} className="shw-land" />
      {/* street, wall and gate */}
      <path d={`M${X(-20)} ${Y(0)}H${X(5.4)}`} className="shw-road" />
      <rect {...box(6.2, 0, 0.5, 3.4)} className="shw-white" /><rect {...box(8.4, 0, 0.5, 3.4)} className="shw-white" /><path d={`M${X(6.7)} ${Y(3)}H${X(8.4)}M${X(6.75)} ${Y(3)}V${Y(0)}`} className="shw-gate" />
      <path d={`M${X(8.9)} ${Y(-0.12)}H${X(21.6)}`} className="shw-rill" />
      {[[10.4, 7.6, 1], [13.2, 6.4, 0.86], [16, 8.2, 1.06], [19, 6.8, 0.9]].map(([x, h, s]) => <Palm key={x} x={x} h={h} s={s} />)}
      {[9.6, 11.8, 14.6, 17.4, 20.4].map((x) => <ellipse key={x} cx={X(x)} cy={Y(0.35)} rx="40" ry="26" className="shw-bush" />)}
      {/* the house, cut */}
      <rect {...box(22, 0.0, 22, 7.9)} className="shw-room" /><rect {...box(22, -3.4, 36, 3.1)} className="shw-room is-low" />
      <path className="shw-cut" d={[
        [21.7, -3.8, 38.6, 0.4], [21.7, -0.34, 36.6, 0.34], [21.7, 0, 0.3, 8.3], [33, 3.75, 13.6, 0.36], [21.7, 7.9, 24.9, 0.4], [44, 4.1, 0.24, 3.8], [21.7, -3.4, 0.4, 3.1], [30, -3.4, 0.22, 3.1], [39.4, -3.4, 0.22, 3.1], [48.8, -3.4, 0.22, 3.1], [57.9, -3.8, 0.4, 2.1], [21.7, 8.3, 0.2, 0.7], [46.4, 8.3, 0.2, 0.7],
      ].map(([x, z, w, h]) => `M${X(x)} ${Y(z)}h${w * U}v${-h * U}h${-w * U}z`).join("")} />
      <path d={`M${X(44)} ${Y(0)}V${Y(3.75)}M${X(33)} ${Y(4.1)}V${Y(7.9)}`} className="shw-glass" />
      {/* hall, living, suite, roof, rooms below */}
      <path d={`M${X(27)} ${Y(7.9)}v${1.7 * U}`} className="shw-line" />{[0, 1, 2].map((i) => <ellipse key={i} cx={X(27)} cy={Y(6.2 - i * 0.42)} rx={46 - i * 12} ry="8" className="shw-brass" />)}
      <path d={`M${X(23.2)} ${Y(0)}v-34h70v34M${X(30)} ${Y(0)}l${1.4 * U} ${-1.1 * U}M${X(31.8)} ${Y(0)}c0-60-26-90-10-150`} className="shw-line" />
      <path d={`M${X(34.6)} ${Y(0)}v-30q0-16 16-16h150q16 0 16 16v30zM${X(39.6)} ${Y(0)}v-18h74v18`} className="shw-soft" />
      <path d={`M${X(36.8)} ${Y(3.75)}v${0.9 * U}`} className="shw-line" /><ellipse cx={X(36.8)} cy={Y(2.75)} rx="30" ry="11" className="shw-brass" />
      <path d={`M${X(35.4)} ${Y(4.11)}v-58h12v30h126v28z`} className="shw-soft" /><path d={`M${X(40.6)} ${Y(4.11)}v-26q0-16 16-16h70q16 0 16 16v26z`} className="shw-white" />
      {[25, 29.4, 41].map((x) => <g key={x} className="shw-olive"><path d={`M${X(x)} ${Y(8.3)}v-46`} /><ellipse cx={X(x)} cy={Y(8.3) - 66} rx="44" ry="32" /></g>)}
      <path d={`M${X(33)} ${Y(8.3)}v-20h140v20z`} className="shw-soft" />
      {[31.4, 33, 34.6, 36.2].map((x) => <path key={x} d={`M${X(x)} ${Y(-3.4)}v-20h26v-24h12v44z`} className="shw-soft" />)}<path d={`M${X(39)} ${Y(-1)}v${1.7 * U}`} className="shw-screen" />
      <path d={`M${X(41)} ${Y(-3.4)}h90l-10-14h-70zM${X(41.6)} ${Y(-3.75)}l34-54M${X(45)} ${Y(-3.4)}v-70h60M${X(46.6)} ${Y(-3.4)}v-26h34v26`} className="shw-line" />
      <path d={`M${X(50)} ${Y(-3.4)}v-22h120v22zM${X(53.6)} ${Y(-3.4)}v-70h60v70`} className="shw-soft" />
      <g className="shw-names"><text x={X(25.8)} y={Y(-1.8)}>{tx.staff}</text><text x={X(34.6)} y={Y(-0.85)}>{tx.cinema}</text><text x={X(44)} y={Y(-0.85)}>{tx.gym}</text><text x={X(53)} y={Y(-0.85)}>{tx.spa}</text><text x={X(38.4)} y={Y(7.1)}>{tx.suite}</text><text x={X(35)} y={Y(9.4)}>{tx.roof}</text></g>
      {/* terrace, pool, steps, beach */}
      <path d={`M${X(45)} ${Y(0)}v-32h150v32M${X(44.9)} ${Y(0.74)}h164`} className="shw-line is-teak" />{[45.1, 46, 46.9, 47.8].map((x) => <path key={x} d={`M${X(x)} ${Y(0)}v-22h20v-24`} className="shw-line is-teak" />)}
      <path d={`M${X(50)} ${Y(0)}V${Y(-0.34)}H${X(50.4)}V${Y(-1.5)}H${X(57.2)}V${Y(-0.34)}H${X(58)}V${Y(0)}Z`} className="shw-poolwall" /><rect {...box(50.6, -1.36, 6.4, 1.26)} className="shw-pool" />
      <path d={`M${X(58.3)} ${Y(0)}H${X(60)}${steps}V${Y(-4)}H${X(58.3)}Z`} className="shw-white is-steps" />
      {[70, 74].map((x) => <g key={x}><path d={`M${X(x + 1)} ${Y(ground(x + 1))}V${Y(ground(x) + 2.5)}`} className="shw-line is-teak" /><path d={`M${X(x - 0.6)} ${Y(ground(x) + 2.2)}Q${X(x + 1)} ${Y(ground(x) + 3.1)} ${X(x + 2.6)} ${Y(ground(x) + 2.2)}Z`} className="shw-shade" /><path d={`M${X(x - 0.4)} ${Y(ground(x) + 0.35)}h70l34-26`} className="shw-line is-teak" /></g>)}
      <path d={`M${X(100)} ${Y(-4.35)}q60 26 150 0l-14 22h-122zM${X(101.6)} ${Y(-4.3)}v-120l64 96z`} className="shw-boat" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${X(85 + i * 3)} ${Y(-4.7 - i * 0.55)}${Array.from({ length: 16 }, () => "q20-10 40 0t40 0").join("")}`} className="shw-wave" />)}
    </>
  );
}

function Walker({ at }: { at: number }) {
  const s = Math.sin((at / STEP) * Math.PI), z = ground(at);
  return (
    <g className="shw-me" transform={`translate(${X(at)} ${Y(z)})`}>
      <path d={`M0 -36L${s * 15} 0M0 -36L${-s * 15} 0M0 -62L${-s * 11} -40M0 -62L${s * 11} -40`} /><path d="M0 -36V-62" className="b" /><circle cy="-73" r="7.4" />
    </g>
  );
}

function Walk() {
  const { lang } = useShore();
  const tx = TX[lang];
  const box = useRef<HTMLElement>(null);
  const [at, setAt] = useState(2);
  const [w, setW] = useState(1500);
  useEffect(() => {
    const el = box.current!;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), t = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      setAt(+(2 + t * (LENGTH - 6)).toFixed(2));
      setW(Math.round((H * innerWidth) / Math.max(360, innerHeight)));
    };
    const on = () => { raf ||= requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const i = STOPS.reduce((a, s, k) => (at >= s.from ? k : a), 0), stop = STOPS[i];
  const cam = Math.max(-200, X(at) - w * (w < 900 ? 0.5 : 0.42));
  const go = (k: number) => { const r = box.current!.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + ((STOPS[k].from + 1.4 - 2) / (LENGTH - 6)) * (r.height - innerHeight), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  return (
    <section className="shw" ref={box} aria-labelledby="shw-h">
      <div className="shw-stage">
        <svg viewBox={`${cam.toFixed(1)} 0 ${w} ${H}`} preserveAspectRatio="xMidYMid slice" direction="ltr" aria-hidden><World /><Walker at={at} /></svg>
        <div className={`shw-top${at > 7 ? " is-quiet" : ""}`}>
          <h1 id="shw-h">{tx.title}</h1>
          <p className="shw-count">{tx.step(Math.max(1, Math.round((at - 2) / STEP)))}</p>
        </div>
        <div className={`shw-card${i > 6 ? " is-high" : ""}`} key={i} aria-live="polite">
          {stop.img && <div><Img src={stop.img} alt="" sizes="(max-width: 700px) 40vw, 320px" widths={[480, 800]} /></div>}
          <div><h2>{stop.name[lang]}</h2><p>{stop.text[lang]}</p></div>
        </div>
        <ol className="shw-stops" aria-label={tx.title}>{STOPS.map((s, k) => <li key={s.from}><button type="button" aria-current={k === i ? "step" : undefined} onClick={() => go(k)}><span>{s.name[lang]}</span></button></li>)}</ol>
        {at < 3 && <p className="shw-hint">{tx.hint}</p>}
      </div>
    </section>
  );
}

function Body() {
  const { t, lang } = useShore();
  const tx = TX[lang];
  return (
    <>
      <Walk />
      <section className="shw-rooms" aria-labelledby="shw-r-h">
        <h2 id="shw-r-h">{tx.rooms}</h2>
        <div>
          {[2, 1, 0].map((k) => {
            const list = ROOMS.filter((r) => r.level === k);
            return (
              <div key={k}>
                <h3>{LEVELS[k][lang]}<span>{list.reduce((a, r) => a + r.m2, 0).toLocaleString("en")} m²</span></h3>
                <dl>{list.map((r) => <div key={r.id}><dt>{r.name[lang]}<small>{r.note[lang]}</small></dt><dd>{r.m2} m²</dd></div>)}</dl>
              </div>
            );
          })}
        </div>
        <Link href="/showcase/shoreline-9/#viewing" className="sh-btn sh-btn-sun">{tx.view}</Link>
        <p>{t.price}. {t.viewingIntro}</p>
      </section>
    </>
  );
}

export default function WalkPage() {
  return <Shell><Body /></Shell>;
}
