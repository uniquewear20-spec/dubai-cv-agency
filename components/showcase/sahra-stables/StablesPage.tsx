"use client";

// SAHRA STABLES, the stable block, for someone who already has horses. Put yours in the twelve boxes: each one gets a
// brass plate and looks out over its door, and the page works out what they eat, drink and need in a day, which paddocks
// they use and which can rest. Then the covered arena, set up for what you ride.

import Link from "next/link";
import { useState } from "react";
import { IMG, MATERIALS } from "@/lib/showcase/sahra-stables";
import { BOXES, COATS, ENDS, KINDS, NAMES, SCHOOL, START, need, type Horse } from "@/lib/showcase/sahra-stables-boxes";
import { usePersist } from "../kit/hooks";
import { Img } from "../kit/Img";
import { Footer, Header } from "./Chrome";
import StepAside from "@/components/showcase/kit/StepAside";

/** A horse looking over its half door, to the left; drawn once and coloured. */
function Head({ h }: { h: Horse }) {
  const c = COATS.find((x) => x.id === h.coat)!;
  const k = h.kind === "pony" ? 0.84 : 1;
  return (
    <g transform={`translate(${100 - 100 * k} ${150 - 150 * k}) scale(${k})`} className="ssb-head">
      <path d="M150 156C156 118 150 92 132 70 124 58 116 50 108 46L104 28 96 42C84 46 74 56 66 70 54 88 40 104 32 116 28 124 32 134 42 135 52 136 62 128 72 122 84 116 94 118 100 128 106 138 106 148 104 156Z" fill={c.body} />
      <path d="M150 156C158 116 152 88 132 68 124 56 114 48 106 45 116 60 124 76 126 92 130 116 128 138 132 156Z" fill={c.mane} />
      <path d="M97 43C90 52 84 60 82 72 90 68 96 60 100 50Z" fill={c.mane} />
      <circle cx="84" cy="76" r="3.8" fill="#15100c" /><circle cx="83" cy="75" r="1.1" fill="#fff" /><path d="M36 122q4-3 7 0" stroke="#15100c" strokeWidth="2.4" fill="none" />
      {h.coat === "bay" || h.coat === "chestnut" ? <path d="M76 62C66 78 54 94 44 106 52 104 66 88 80 68Z" fill="#f3ece0" opacity=".9" /> : null}
      <path d="M70 60Q88 82 108 88M56 88Q70 104 86 118M70 60L56 88" stroke="#5a3018" strokeWidth="3.4" fill="none" />
    </g>
  );
}

function Box({ n, h, on, pick }: { n: number; h?: Horse; on: boolean; pick: () => void }) {
  return (
    <button type="button" className={`ssb-box${h ? " is-full" : ""}${on ? " is-on" : ""}`} aria-pressed={on} onClick={pick} aria-label={h ? `Box ${n + 1}, ${h.name}` : `Box ${n + 1}, free`}>
      <svg viewBox="0 0 200 250" aria-hidden>
        <path d="M22 250V96C22 44 58 14 100 14S178 44 178 96V250Z" className="ssb-arch" />
        <path d="M34 250V98C34 54 64 28 100 28S166 54 166 98V250Z" className="ssb-dark" />
        {h ? <Head h={h} /> : <g className="ssb-hay"><path d="M60 156q40-26 80 0M52 156q44-40 92-4M70 154l-12-14M96 146l4-18M124 150l14-14" /></g>}
        <path d="M34 156H166V250H34Z" className="ssb-door" /><path d="M34 178H166M34 206H166M34 232H166" className="ssb-plank" /><path d="M34 156H166" className="ssb-rail" />
        <rect x="58" y="192" width="84" height="26" rx="3" className="ssb-plate" />
        <text x="100" y="210" textAnchor="middle">{h ? h.name.slice(0, 11) : n + 1}</text>
      </svg>
    </button>
  );
}

function Arena({ id }: { id: string }) {
  const L = [["K", 6], ["V", 18], ["E", 30], ["S", 42], ["H", 54]] as const, T = [["F", 6], ["P", 18], ["B", 30], ["R", 42], ["M", 54]] as const;
  return (
    <svg viewBox="-3 -5 66 40" className="ssb-arena" role="img" aria-label="The covered arena from above, 60 by 30 metres">
      <rect width="60" height="30" className="ssb-sand" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 6} -1.4v1.4M${i * 6} 30v1.4`} className="ssb-post" />)}
      {id === "test" && (
        <g key="t" className="ssb-draw">
          <rect x="0" y="5" width="60" height="20" className="ssb-low" />
          <path d="M0 15H60M6 24.4L54 5.6" className="ssb-line" /><circle cx="30" cy="15" r="9.7" className="ssb-line" />
          {L.map(([t, x]) => <text key={t} x={x} y="28.4">{t}</text>)}{T.map(([t, x]) => <text key={t} x={x} y="3.8">{t}</text>)}<text x="-1.8" y="15.9">A</text><text x="61.8" y="15.9">C</text><circle cx="30" cy="15" r=".5" className="ssb-x" /><text x="31.8" y="17.6" className="is-x">X</text>
        </g>
      )}
      {id === "jump" && (
        <g key="j" className="ssb-draw">
          <path d="M4 26C2 12 6 5 14 5H46C56 5 57 14 50 16L20 24C10 27 9 18 16 15L42 10C54 8 57 22 48 25H26" className="ssb-line" />
          {[[14, 5, 90], [31, 5, 90], [46, 5.2, 96], [38, 19.3, 74], [16, 15, 66], [30, 12.3, 78], [52, 15.6, 150], [36, 25, 90]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} className="ssb-fence"><path d="M-2.3 0H2.3" /><path d="M-2.3 -.7v1.4M2.3 -.7v1.4" /></g>)}
          {[[14, 9.4], [31, 9.4], [45, 9.6], [38, 23.4], [12.6, 18.4], [30, 16.4], [56, 18.6], [36, 29]].map(([x, y], i) => <text key={i} x={x} y={y}>{i + 1}</text>)}
        </g>
      )}
      {id === "young" && <g key="y" className="ssb-draw"><circle cx="14" cy="15" r="10" className="ssb-line" /><circle cx="42" cy="15" r="10" className="ssb-line" /><circle cx="14" cy="15" r=".6" className="ssb-x" /><circle cx="42" cy="15" r=".6" className="ssb-x" /><path d="M24 15H32" className="ssb-line" /><text x="14" y="18">20 m</text><text x="42" y="18">20 m</text></g>}
    </svg>
  );
}

export default function StablesPage() {
  const [list, setList] = usePersist<Horse[]>("ss.horses", START);
  const [box, setBox] = useState(3);
  const [ride, setRide] = useState<string>("test");
  const horse = list.find((h) => h.box === box);
  const put = (c: Partial<Horse>) => setList((l) => l.map((h) => (h.box === box ? { ...h, ...c } : h)));
  const add = () => setList((l) => [...l, { box, name: NAMES.find((n) => !l.some((h) => h.name === n)) ?? "Horse", coat: COATS[(l.length * 2 + 1) % COATS.length].id, kind: "mare" }]);
  const day = list.reduce((a, h) => { const n = need(h); return { hay: a.hay + n.hay, water: a.water + n.water, muck: a.muck + n.muck }; }, { hay: 0, water: 0, muck: 0 });
  const boys = list.filter((h) => h.kind === "stallion").length;
  const paddocks = Math.min(7, Math.ceil((list.length - boys) / 3) + boys);
  const people = Math.max(1, Math.ceil((day.muck + list.length * 35) / 330));
  const row = (from: number) => Array.from({ length: BOXES / 2 }, (_, i) => from + i);
  return (
    <div className="ss ssb">
      <a href="#boxes" className="ss-skip">Skip to the boxes</a>
      <Header />
      <Link className="ss-concept" href="/showcase/sahra-stables/#faq">Concept website. SAHRA STABLES is fictional.</Link>
      <StepAside tag=".ss-concept" />
      <main>
        <section className="ssb-top" aria-labelledby="ssb-h">
          <Img src={IMG.stables} alt="The stable aisle under rammed-earth arches, a chestnut horse looking out of its box" eager sizes="100vw" widths={[800, 1200, 1600]} />
          <div><h1 id="ssb-h">Bring your horses</h1><p>Twelve boxes, four metres by four, under arches that catch the north wind. Put yours in, and see what a day with them takes.</p></div>
        </section>
        <section className="ssb-yard" id="boxes" aria-label="The stable block">
          <div className="ssb-rows">
            {[0, 6].map((from) => <div key={from} className="ssb-row">{row(from).map((n) => <Box key={n} n={n} h={list.find((h) => h.box === n)} on={box === n} pick={() => setBox(n)} />)}</div>)}
          </div>
          <div className="ssb-side" aria-live="polite">
            <h2>Box {box + 1}</h2>
            {horse ? (
              <>
                <label><span>Name on the plate</span><input value={horse.name} maxLength={11} autoComplete="off" onChange={(e) => put({ name: e.target.value })} /></label>
                <fieldset><legend>Coat</legend><div className="ssb-coats">{COATS.map((c) => <button key={c.id} type="button" aria-label={c.name} title={c.name} aria-pressed={horse.coat === c.id} onClick={() => put({ coat: c.id })}><i style={{ background: `linear-gradient(120deg, ${c.body} 58%, ${c.mane} 58%)` }} /></button>)}</div></fieldset>
                <fieldset><legend>And</legend><div className="ssb-kinds">{KINDS.map((k) => <button key={k.id} type="button" aria-pressed={horse.kind === k.id} onClick={() => put({ kind: k.id })}>{k.name}</button>)}</div></fieldset>
                {horse.kind === "stallion" && !ENDS.includes(box) && <p className="ssb-tip">A stallion settles better at the end of a row, with a wall on one side: boxes 1, 6, 7 and 12.</p>}
                <button type="button" className="ssb-out" onClick={() => setList((l) => l.filter((h) => h.box !== box))}>Take {horse.name || "this horse"} out</button>
              </>
            ) : (
              <><p>Swept, limed and empty, with an automatic drinker and a window onto the paddocks.</p><button type="button" className="ss-btn" onClick={add}>Put a horse in</button></>
            )}
          </div>
        </section>
        <section className="ssb-day" aria-labelledby="ssb-d-h">
          <h2 id="ssb-d-h">{list.length === 0 ? "An empty yard" : `A day with ${list.length === 1 ? "one horse" : `${list.length} horses`}`}</h2>
          <dl aria-live="polite">
            <div><dt>Hay</dt><dd>{day.hay} <small>kg</small></dd></div>
            <div><dt>Water</dt><dd>{day.water} <small>litres</small></dd></div>
            <div><dt>Mucking out</dt><dd>{day.muck >= 60 ? `${Math.floor(day.muck / 60)} h ${day.muck % 60 ? `${day.muck % 60}` : ""}` : day.muck} <small>{day.muck >= 60 && !(day.muck % 60) ? "" : "min"}</small></dd></div>
            <div><dt>Grooms</dt><dd>{list.length ? people : 0}</dd></div>
          </dl>
          <div className="ssb-paddocks" role="img" aria-label={`${paddocks} of seven paddocks in use, ${7 - paddocks} resting`}>
            {Array.from({ length: 7 }, (_, i) => <span key={i} className={i < paddocks && list.length ? "is-used" : ""}><b>{i + 1}</b>{i < paddocks && list.length ? "Out today" : "Resting"}</span>)}
          </div>
          <p>Three horses to a paddock, and a stallion on his own. Whatever is left rests, which is what keeps the grass green until May. Feed and water are the usual figures for a horse of 500 kilos.</p>
        </section>
        <section className="ssb-ride" aria-labelledby="ssb-r-h">
          <div>
            <h2 id="ssb-r-h">What do you ride?</h2>
            <p>The covered arena is 60 metres by 30, on sand and fibre, and watered each evening.</p>
            <div className="ssb-kinds" role="group" aria-label="Set the arena up for">{SCHOOL.map((s) => <button key={s.id} type="button" aria-pressed={ride === s.id} onClick={() => setRide(s.id)}>{s.name}</button>)}</div>
            <p className="ssb-ride-line" aria-live="polite">{SCHOOL.find((s) => s.id === ride)!.line}</p>
          </div>
          <Arena id={ride} />
        </section>
        <section className="ssb-also">
          <div className="ssb-also-pic"><Img src={IMG.arena} alt="A rider schooling a chestnut horse in the covered arena, light falling through the roof" sizes="(min-width: 900px) 60vw, 100vw" widths={[800, 1200, 1600]} /></div>
          <div>
            <h2>Also in the yard</h2>
            <ul><li><strong>Two wash bays</strong> with hot water and a solarium</li><li><strong>A tack room</strong> with a window, a stove and a lock</li><li><strong>A hay barn</strong> that holds a season</li><li><strong>A feed room</strong> no mouse has got into</li><li><strong>A groom&apos;s flat</strong> of two bedrooms, for whoever is on nights</li></ul>
            <Link href="/showcase/sahra-stables/#visit" className="ss-btn">Arrange a visit</Link>
          </div>
        </section>
        <ul className="ssb-strip" aria-hidden>{MATERIALS.map((m) => <li key={m}><Img src={m} alt="" sizes="25vw" widths={[480]} /></li>)}</ul>
      </main>
      <Footer />
    </div>
  );
}
