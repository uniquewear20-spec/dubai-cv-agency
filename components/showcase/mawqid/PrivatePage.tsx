"use client";

// MAWQID, the whole counter: a private evening you can lay out before asking for it. The names you type become place
// cards around the fire, the wood changes the light, and the evening's running order and price follow along.

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { IMG, MENU_PRICE, NIGHT, PRIVATE_FROM, SEATS, WOODS, addDays, clock, longDate, money, parse, shortDate, type Wood } from "@/lib/showcase/mawqid";
import { EXTRAS, TX } from "@/lib/showcase/mawqid-private";
import { useDubaiNow } from "../kit/dubai";
import { EnquiryForm } from "../kit/EnquiryForm";
import { usePersist } from "../kit/hooks";
import { Img } from "../kit/Img";
import { Shell } from "./Chrome";
import { SEAT_POS } from "./Seats";
import { useMawqid } from "./state";

// the seats fill from the middle of the curve outwards, so a small group sits together facing the fire
const ORDER = [6, 7, 5, 8, 4, 9, 3, 10, 2, 11, 1, 12, 0, 13];
const FIRE: Record<string, [string, string, string]> = { oak: ["#ffcf73", "#ff7a2f", "#a7321a"], olive: ["#ffe2a0", "#f39a3c", "#8a4a1e"], palm: ["#fff2c9", "#ffab3d", "#c4461c"] };

function Counter({ at, pick, move, wood }: { at: string[]; pick: number | null; move: (i: number) => void; wood: Wood }) {
  const { lang } = useMawqid();
  const tx = TX[lang];
  const f = FIRE[wood || "oak"];
  return (
    <svg className="mqp-map" viewBox="-96 -6 592 392" role="group" aria-label={tx.mapLabel} direction="ltr">
      <defs>
        <radialGradient id="mqp-fire" cx=".5" cy=".55" r=".65"><stop offset="0" stopColor={f[0]} /><stop offset=".36" stopColor={f[1]} /><stop offset=".78" stopColor={f[2]} /><stop offset="1" stopColor="#3a1a12" /></radialGradient>
        <radialGradient id="mqp-halo"><stop offset="0" stopColor={f[1]} stopOpacity=".42" /><stop offset="1" stopColor={f[1]} stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="200" cy="150" r="190" fill="url(#mqp-halo)" />
      <path className="mq-seatmap-counter" d="M105 34V172A95 95 0 0 0 295 172V34" />
      <rect className="mq-seatmap-hearth" x="154" y="70" width="92" height="150" rx="40" fill="url(#mqp-fire)" />
      {SEAT_POS.map((p, i) => {
        const n = at[i];
        const mid = i >= 5 && i <= 8;
        const left = p.x < 200;
        const w = Math.max(64, Math.min(128, 28 + [...(n || tx.empty)].length * (n ? 9.6 : 8)));
        const x = i === 6 ? 198 - w : i === 7 ? 202 : left ? p.x - w - (mid ? -6 : 4) : p.x + (mid ? -6 : 4);
        const y = i === 6 || i === 7 ? p.y + 20 : mid ? p.y + 10 : p.y - 17;
        return (
          <g key={i} className={`mqp-place${n ? " is-set" : ""}${pick === i ? " is-picked" : ""}`} role="button" tabIndex={0} aria-pressed={pick === i} aria-label={n || `${tx.empty}, ${i + 1}`} onClick={() => move(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); move(i); } }}>
            <circle cx={p.x} cy={p.y} r="12" />
            <rect x={x} y={y} width={w} height="34" rx="2" />
            <text x={x + w / 2} y={y + 22.5} textAnchor="middle">{n || tx.empty}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Body() {
  const { t, lang } = useMawqid();
  const tx = TX[lang];
  const now = useDubaiNow();
  const [typed, setTyped] = usePersist<string | null>("mawqid.private.names", null);
  const [seats, setSeats] = usePersist<number[]>("mawqid.private.seats", ORDER);
  const [pick, setPick] = useState<number | null>(null);
  const [wood, setWood] = useState<Wood>("oak");
  const [extra, setExtra] = useState<string[]>([]);
  const [day, setDay] = useState(1);
  const text = typed ?? tx.sample;
  const names = text.split("\n").map((s) => s.trim().slice(0, 14)).filter(Boolean).slice(0, SEATS);
  const at = Array.from({ length: SEATS }, () => "");
  names.forEach((n, i) => { at[seats[i] ?? ORDER[i]] = n; });
  const move = (i: number) => {
    if (pick === null) { if (at[i]) setPick(i); return; }
    // swap whoever is in the two places
    setSeats((s) => s.map((v) => (v === pick ? i : v === i ? pick : v)));
    setPick(null);
  };
  const n = names.length;
  const from = now?.key ?? "2026-12-22";
  const days = Array.from({ length: 60 }, (_, i) => addDays(from, i + 10)).filter((d) => [0, 1].includes(parse(d).getDay())).slice(0, 6);
  const chosen = EXTRAS.filter((e) => extra.includes(e.id));
  const cost = (e: (typeof EXTRAS)[number]) => (e.per === "guest" ? e.price * n : e.price);
  const base = MENU_PRICE * n + chosen.reduce((a, e) => a + cost(e), 0);
  const total = Math.max(PRIVATE_FROM, base);
  const w = WOODS.find((x) => x.id === wood)!;
  const summary = `${longDate(days[day], lang)}, ${tx.menu(n)}, ${w.name[lang]}${chosen.length ? `, ${chosen.map((e) => e.name[lang]).join(", ")}` : ""}, ${money(total, lang)}`;
  return (
    <>
      <section className="mqp-top">
        <Img src={IMG.privateDinner} alt={lang === "ar" ? "الكاونتر مُعدّ لعشاء خاص لأربعة عشر ضيفاً" : "The counter set for a private dinner for fourteen"} eager sizes="100vw" widths={[800, 1200, 1600, 2000]} />
        <div>
          <h1>{t.privateTitle}</h1>
          <p>{tx.lede}</p>
        </div>
      </section>
      <section className="mqp-build">
        <div className="mqp-stage">
          <Counter at={at} pick={pick} move={move} wood={wood} />
          <p aria-live="polite">{pick !== null && at[pick] ? tx.swapping(at[pick]) : `${tx.seated(n)}. ${tx.swap}`}</p>
        </div>
        <div className="mqp-controls">
          <label className="mqp-names">
            <strong>{tx.names}</strong>
            <span>{tx.namesHint}</span>
            <textarea rows={8} value={text} onChange={(e) => { setPick(null); setTyped(e.target.value.split("\n").slice(0, SEATS).join("\n")); }} spellCheck={false} />
          </label>
          <fieldset>
            <legend>{tx.when}</legend>
            <div className="mqp-days">
              {days.map((d, i) => <button key={d} type="button" aria-pressed={day === i} onClick={() => setDay(i)}>{shortDate(d, lang)}</button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend>{tx.wood}</legend>
            <div className="mqp-days">
              {WOODS.map((x) => <button key={x.id} type="button" aria-pressed={wood === x.id} onClick={() => setWood(x.id)}>{x.name[lang]}</button>)}
            </div>
            <p className="mqp-hint">{w.body[lang]}</p>
          </fieldset>
          <fieldset>
            <legend>{tx.add}</legend>
            {EXTRAS.map((e) => (
              <label key={e.id} className="mqp-extra">
                <input type="checkbox" checked={extra.includes(e.id)} onChange={() => setExtra((l) => (l.includes(e.id) ? l.filter((i) => i !== e.id) : [...l, e.id]))} />
                <span><strong>{e.name[lang]}</strong>{e.body[lang]}</span>
                <em>{money(e.price, lang)}<small>{e.per === "guest" ? tx.guest : tx.night}</small></em>
              </label>
            ))}
          </fieldset>
        </div>
      </section>
      <section className="mqp-run" style={{ "--fire": FIRE[wood || "oak"][1] } as CSSProperties} aria-labelledby="mqp-r-h">
        <div>
          <h2 id="mqp-r-h">{tx.hours}</h2>
          <ol>
            {NIGHT.map((x) => <li key={x.t}><time>{clock("19:00", x.t)}</time><div><strong>{x.name[lang]}</strong><p>{x.body[lang]}</p></div></li>)}
          </ol>
        </div>
        <div className="mqp-ask">
          <h2>{tx.total}</h2>
          <p className="mqp-date">{longDate(days[day], lang)}</p>
          <dl>
            <div><dt>{tx.menu(n)}</dt><dd>{money(MENU_PRICE * n, lang)}</dd></div>
            {chosen.map((e) => <div key={e.id}><dt>{e.name[lang]}</dt><dd>{money(cost(e), lang)}</dd></div>)}
            {total > base && <div><dt>{tx.min}</dt><dd>{money(total - base, lang)}</dd></div>}
            <div className="is-total"><dt>{tx.total}</dt><dd>{money(total, lang)}</dd></div>
          </dl>
          <p>{tx.also}</p>
          <EnquiryForm key={summary} site="mawqid" lang={lang} labels={{ ...t.form, send: tx.ask }} prefix="mq" interestOptions={[summary, tx.another]} />
        </div>
      </section>
      <p className="mqp-back">{tx.back} <Link href="/showcase/mawqid/#reserve">{tx.reserve}</Link></p>
    </>
  );
}

export default function PrivatePage() {
  return <Shell><Body /></Shell>;
}
