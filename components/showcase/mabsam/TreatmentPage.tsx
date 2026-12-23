"use client";

// A treatment, before you have it. The visit runs along the clinic's smile: press play and an hour passes in a minute,
// with what happens, what you feel and what the room sounds like at each step. The line trembles with the sound. Raise
// your hand and everything stops, on the page as in the chair.

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as PE } from "react";
import { TREATMENTS, type L } from "@/lib/showcase/mabsam";
import { SOUND, VISITS, type Sound } from "@/lib/showcase/mabsam-visits";
import { Shell } from "./Chrome";
import { Room } from "./room";
import { useMabsam } from "./state";

const T: Record<"back" | "play" | "pause" | "again" | "hand" | "down" | "still" | "sound" | "vol" | "min" | "of" | "lead" | "done" | "doneBody" | "after" | "today" | "week" | "later" | "tell" | "visits" | "price" | "book" | "bookNote" | "others" | "where", L> = {
  back: { en: "All treatments", ar: "كل العلاجات" },
  play: { en: "Play the visit", ar: "شغّل الزيارة" },
  pause: { en: "Pause", ar: "إيقاف مؤقت" },
  again: { en: "Play it again", ar: "أعد التشغيل" },
  hand: { en: "Raise your hand", ar: "ارفع يدك" },
  down: { en: "Put your hand down", ar: "أنزل يدك" },
  still: { en: "Everything stops. We wait until your hand goes down, however long that is.", ar: "يتوقف كل شيء. وننتظر حتى تُنزل يدك مهما طال الأمر." },
  sound: { en: "What you hear", ar: "ما تسمعه" },
  vol: { en: "Volume", ar: "الصوت" },
  min: { en: "min", ar: "دقيقة" },
  of: { en: "of", ar: "من" },
  lead: { en: "One second here is a minute in the chair.", ar: "الثانية هنا دقيقة على الكرسي." },
  done: { en: "That is all of it", ar: "هذا كل شيء" },
  doneBody: { en: "You have now been through the whole visit once. The second time is always easier.", ar: "لقد مررت بالزيارة كاملة مرة. والمرة الثانية أسهل دائماً." },
  after: { en: "Afterwards", ar: "بعد الزيارة" },
  today: { en: "That day", ar: "في اليوم نفسه" },
  week: { en: "The days after", ar: "في الأيام التالية" },
  later: { en: "Later", ar: "لاحقاً" },
  tell: { en: "Tell us first if", ar: "أخبرنا أولاً" },
  visits: { en: "Visits", ar: "الزيارات" },
  price: { en: "Range", ar: "نطاق السعر" },
  book: { en: "Book a first visit about this", ar: "احجز زيارة أولى بخصوص هذا" },
  bookNote: { en: "The first visit is only talking and a look. The treatment is another day, if you want it.", ar: "الزيارة الأولى للحديث والفحص فقط. والعلاج في يوم آخر إن أردته." },
  others: { en: "Other visits", ar: "زيارات أخرى" },
  where: { en: "Where you are in the visit", ar: "أين أنت في الزيارة" },
};
/** How the line trembles for each sound: height in px, waves across the page, speed, roughness. */
const WAVE: Record<Sound, [number, number, number, number]> = { garden: [1.6, 5, 0.9, 0], click: [5, 34, 3, 0.6], hiss: [7, 90, 22, 0.8], hum: [10, 30, 13, 0.1], puff: [9, 16, 4, 0.5], lamp: [3, 12, 2, 0], water: [6, 44, 9, 0.6], whine: [5, 120, 30, 0.15], turn: [13, 11, 6, 0.1] };

function Visit({ id }: { id: string }) {
  const { lang } = useMabsam();
  const rtl = lang === "ar", tx = TREATMENTS.find((x) => x.id === id)!, v = VISITS.find((x) => x.id === id)!;
  const total = v.steps.reduce((a, s) => a + s.m, 0);
  const starts = v.steps.map((_, i) => v.steps.slice(0, i).reduce((a, s) => a + s.m, 0));
  const stepAt = (m: number) => Math.max(0, starts.findLastIndex((s) => m >= s));
  const [min, setMin] = useState(0);
  const [on, setOn] = useState(false);
  const [hand, setHand] = useState(false);
  const [vol, setVol] = useState(0.35);
  const [w, setW] = useState(1200);
  const box = useRef<HTMLDivElement>(null), line = useRef<SVGPathElement>(null), gone = useRef<SVGPathElement>(null), leaf = useRef<SVGGElement>(null);
  const pos = useRef(0), amp = useRef(0), room = useRef<Room | null>(null), drag = useRef(false);
  const done = min >= total, step = v.steps[stepAt(min)];
  const H = w < 700 ? 150 : 230, pad = Math.max(24, Math.min(88, w * 0.05));
  const X = useCallback((m: number) => { const f = pad + (m / total) * (w - pad * 2); return rtl ? w - f : f; }, [w, pad, total, rtl]);
  const Y = useCallback((x: number) => { const k = (x - w / 2) / (w / 2 - pad); return 26 + (H - 70) * (1 - k * k); }, [w, H, pad]);

  useEffect(() => {
    const el = box.current; if (!el) return;
    const o = new ResizeObserver(() => setW(el.clientWidth)); o.observe(el);
    return () => o.disconnect();
  }, []);
  useEffect(() => () => { room.current?.close(); room.current = null; }, []);
  // The sound follows the step while the visit is playing, and stops the moment it isn't.
  const kind: Sound | null = on && !hand && !done ? step.s : null;
  useEffect(() => { if (kind) room.current?.play(kind); else room.current?.quiet(); }, [kind]);
  useEffect(() => { room.current?.volume(vol); }, [vol, on]);

  useEffect(() => {
    let id = 0, last = performance.now(), shown = -1;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (kind && !drag.current) pos.current = Math.min(total, pos.current + dt);
      const [a, k, s, rough] = WAVE[kind ?? "garden"];
      amp.current += ((kind && !calm ? a : 0) - amp.current) * Math.min(1, dt * 6);
      const t = now / 1000, p = X(pos.current), pts: string[] = [], N = Math.max(120, Math.round(w / 5));
      let split = "";
      for (let i = 0; i <= N; i++) {
        const f = i / N, x = pad + f * (w - pad * 2), d = Math.abs(x - p) / w, near = Math.exp(-d * d * 14);
        const wave = Math.sin(f * k * 6.283 - t * s) * (1 - rough) + Math.sin(f * k * 15.7 + Math.sin(t * 7.3 + i) * 3 + t * s * 2.1) * rough;
        pts.push(`${x.toFixed(1)} ${(Y(x) + wave * amp.current * near).toFixed(1)}`);
      }
      const at = Math.round(((p - pad) / (w - pad * 2)) * N);
      split = rtl ? pts.slice(at).join("L") : pts.slice(0, at + 1).join("L");
      line.current?.setAttribute("d", `M${pts.join("L")}`);
      gone.current?.setAttribute("d", split.includes("L") ? `M${split}` : "M0 0");
      const slope = (Math.atan2(Y(p + 4) - Y(p - 4), 8) * 180) / Math.PI;
      leaf.current?.setAttribute("transform", `translate(${p.toFixed(1)} ${Y(p).toFixed(1)}) rotate(${slope.toFixed(1)})`);
      const m = Math.floor(pos.current);
      if (m !== shown) { shown = m; setMin(m); if (m >= total) setOn(false); }
      if (kind || drag.current || amp.current > 0.05) id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, [kind, w, pad, total, X, Y, rtl, min]);

  const go = (m: number) => { pos.current = Math.max(0, Math.min(total, m)); setMin(Math.floor(pos.current)); };
  const play = () => {
    if (on) { setOn(false); return; }
    room.current ??= new Room();
    if (done) go(0);
    setHand(false); setOn(true);
  };
  const grab = (e: PE<SVGSVGElement>) => { const r = e.currentTarget.getBoundingClientRect(); let f = (e.clientX - r.left - pad) / (w - pad * 2); if (rtl) f = 1 - f; go(f * total); };
  const book = `/showcase/mabsam/?tx=${id}#visit`;
  return (
    <>
      <section className={`mbv${hand ? " is-hand" : ""}`} aria-labelledby="mbv-h">
        <header>
          <div><Link href="/showcase/mabsam/#finder" className="mbv-back">{T.back[lang]}</Link><h1 id="mbv-h">{tx.name[lang]}</h1><p>{tx.what[lang]}</p></div>
          <dl><div><dt>{T.visits[lang]}</dt><dd>{tx.visits[lang]}</dd></div><div><dt>{T.price[lang]}</dt><dd>{tx.price[lang]}</dd></div></dl>
        </header>
        <div className="mbv-line" ref={box}>
          <svg height={H} viewBox={`0 0 ${w} ${H}`} aria-hidden onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); grab(e); }} onPointerMove={(e) => { if (drag.current) grab(e); }} onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}>
            <path ref={line} className="mbv-curve" /><path ref={gone} className="mbv-curve is-gone" />
            {starts.map((s, i) => <circle key={s} cx={X(s)} cy={Y(X(s))} r={i === stepAt(min) ? 11 : 7} className={`mbv-bead${s <= min ? " is-gone" : ""}`} />)}
            <g ref={leaf}><path d="M0 -6C-13 -22 -13 -44 4 -57C17 -40 13 -18 0 -6Z" className="mbv-leaf" /></g>
          </svg>
          <input type="range" min={0} max={total} value={min} onChange={(e) => go(+e.target.value)} aria-label={T.where[lang]} aria-valuetext={`${min} ${T.min[lang]}, ${step.t[lang]}`} />
        </div>
        <div className="mbv-now">
          <div className="mbv-step" aria-live="polite">
            <p className="mbv-min"><bdi>{min}</bdi> <span>{T.of[lang]} {total} {T.min[lang]}</span></p>
            <h2 key={hand ? "hand" : done ? "done" : step.t.en}>{hand ? T.hand[lang] : done ? T.done[lang] : step.t[lang]}</h2>
            <p>{hand ? T.still[lang] : done ? T.doneBody[lang] : step.d[lang]}</p>
          </div>
          <div className="mbv-ctl">
            <button type="button" className="mb-btn mb-btn-sun" onClick={play}>{on ? T.pause[lang] : done ? T.again[lang] : T.play[lang]}</button>
            <button type="button" className="mbv-hand" aria-pressed={hand} disabled={!on && !hand} onClick={() => setHand((h) => !h)}>
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden><path d="M7 12V6.2a1.4 1.4 0 0 1 2.8 0V11V4.2a1.4 1.4 0 0 1 2.8 0V11V5a1.4 1.4 0 0 1 2.8 0v7V7.6a1.4 1.4 0 0 1 2.8 0V15c0 4-2.4 6.6-6 6.6c-3.2 0-4.700-1.600-6-4.200L4.300 13.700a1.400 1.400 0 0 1 2.300-1.600L7 12.700Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
              {hand ? T.down[lang] : T.hand[lang]}
            </button>
            <div className="mbv-hear"><strong>{T.sound[lang]}</strong><span>{SOUND[done ? "garden" : step.s][lang]}</span><label><span>{T.vol[lang]}</span><input type="range" min={0} max={1} step={0.01} value={vol} style={{ "--at": `${vol * 100}%` } as CSSProperties} onChange={(e) => setVol(+e.target.value)} /></label><small>{T.lead[lang]}</small></div>
          </div>
        </div>
      </section>
      <section className="mbv-after" aria-labelledby="mbv-a-h">
        <h2 id="mbv-a-h">{T.after[lang]}</h2>
        <dl>{([["today", 0], ["week", 1], ["later", 2]] as const).map(([k, i]) => <div key={k}><dt>{T[k][lang]}</dt><dd>{v.after[i][lang]}</dd></div>)}</dl>
        <p className="mbv-tell"><strong>{T.tell[lang]}</strong> {v.tell[lang].replace(/^You/, "you").replace(/^The/, "the").replace(/^Your/, "your")}</p>
      </section>
      <section className="mbv-book">
        <div><Link href={book} className="mb-btn mb-btn-sun">{T.book[lang]}</Link><p>{T.bookNote[lang]}</p></div>
        <nav aria-label={T.others[lang]}><h2>{T.others[lang]}</h2><ul>{TREATMENTS.filter((x) => x.id !== id).map((x) => <li key={x.id}><Link href={`/showcase/mabsam/${x.id}/`}>{x.name[lang]}</Link></li>)}</ul></nav>
      </section>
    </>
  );
}

export default function TreatmentPage({ id }: { id: string }) {
  return <Shell><Visit id={id} /></Shell>;
}
