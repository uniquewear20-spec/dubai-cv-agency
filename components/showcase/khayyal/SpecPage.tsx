"use client";

// KHAYYAL's specification, read at night. You scroll, the car drives, and the figures come up as road signs in the
// headlights until the tank is empty. Then the whole sheet, and a garage to measure yours against.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COLOURS, type L } from "@/lib/showcase/khayyal";
import { CAR, SHEET, SIGNS, VERDICT, fits } from "@/lib/showcase/khayyal-spec";
import { Shell } from "./Chrome";
import { LENGTH, Road, signAt } from "./road";
import { useKhayyal } from "./state";

const T: Record<string, L> = {
  h: { en: "The specification", ar: "المواصفات" }, sub: { en: "Best read at night. Scroll to drive.", ar: "تُقرأ ليلاً. مرّر لتقود." }, skip: { en: "Skip to the sheet", ar: "انتقل إلى الورقة" },
  km: { en: "km", ar: "كم" }, fuel: { en: "Fuel", ar: "الوقود" }, sheet: { en: "The sheet", ar: "الورقة" }, note: { en: "Concept figures for an invented car.", ar: "أرقام تصورية لسيارة متخيَّلة." },
  garage: { en: "Will it fit?", ar: "هل تتسع؟" }, garageSub: { en: "Measure your garage inside, wall to wall. Long bonnets have surprised people before.", ar: "قِس مرآبك من الداخل، من الجدار إلى الجدار. فالأغطية الطويلة فاجأت كثيرين من قبل." }, len: { en: "Length", ar: "الطول" }, wid: { en: "Width", ar: "العرض" }, m: { en: "m", ar: "م" },
  left: { en: "left in front and behind", ar: "متبقية أمامها وخلفها" }, side: { en: "left at the sides", ar: "متبقية على الجانبين" }, build: { en: "Build yours", ar: "صمّم سيارتك" }, drive: { en: "Book a drive", ar: "احجز تجربة قيادة" }, end: { en: "Come and sit in it", ar: "تعال واجلس فيها" },
  paint: { en: "The bonnet is in the paint you chose", ar: "غطاء المحرك بالطلاء الذي اخترته" },
};

function Drive() {
  const { lang, build, t } = useKhayyal(), box = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), road = useRef<Road | null>(null);
  const [at, setAt] = useState(-1), [km, setKm] = useState(0);
  const colour = COLOURS.find((c) => c.id === build.colour) ?? COLOURS[0];
  useEffect(() => {
    const el = box.current, cv = canvas.current; if (!el || !cv) return;
    let gone = false; const css = getComputedStyle(el), latin = css.getPropertyValue("--kh-display") || "sans-serif", arabic = css.getPropertyValue("--kh-arabic") || "sans-serif";
    const total = LENGTH(SIGNS.length), last = signAt(SIGNS.length - 1);
    const on = () => { const r = el.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))), d = p * (total - 58); if (road.current) { road.current.target = d; road.current.wake(); } setKm(Math.round((Math.min(1, d / (last - 24)) * 880) / 5) * 5); setAt(p < 0.012 ? -1 : Math.min(SIGNS.length - 1, Math.max(0, SIGNS.findIndex((_, i) => signAt(i) - d > 7)))); };
    void Promise.all([document.fonts.load(`600 40px ${latin}`, "V8 620"), document.fonts.load(`600 40px ${arabic}`, "المحرك")]).catch(() => null).then(() => { if (gone) return; road.current = new Road(cv, SIGNS, latin, arabic); road.current.paint = cv.dataset.paint ?? "#a98a55"; on(); });
    const o = new ResizeObserver(() => road.current?.size()); o.observe(cv); addEventListener("scroll", on, { passive: true }); on();
    return () => { gone = true; o.disconnect(); removeEventListener("scroll", on); road.current?.stop(); road.current = null; };
  }, []);
  useEffect(() => { if (road.current) { road.current.paint = colour.hex; road.current.wake(); } }, [colour.hex]);
  const s = at < 0 ? null : SIGNS[at];
  return (
    <section ref={box} className="khv-drive" aria-labelledby="khv-h" style={{ height: `${SIGNS.length * 95 + 100}svh` }}>
      <div className="khv-stage">
        <canvas ref={canvas} data-paint={colour.hex} role="img" aria-label={lang === "ar" ? "طريق صحراوي ليلاً، تظهر عليه المواصفات كلافتات طرق" : "A desert road at night, with the specification on its road signs"} />
        <div className={`khv-open${s ? " is-gone" : ""}`}><h1 id="khv-h">{T.h[lang]}</h1><p>{T.sub[lang]}</p><small>{t.concept}</small></div>
        <div className={`khv-read${s ? "" : " is-off"}`} aria-live="polite">{s && <><p><strong>{s.v}</strong> {s.unit[lang]}</p><p>{s.say[lang]}</p></>}</div>
        <div className="khv-dash"><p><bdi>{km}</bdi> {T.km[lang]}</p><div className="khv-fuel" role="img" aria-label={`${T.fuel[lang]} ${Math.round(100 - km / 8.8)}%`}><i style={{ transform: `scaleX(${Math.max(0.012, 1 - km / 880)})` }} /></div><a href="#sheet">{T.skip[lang]}</a></div>
      </div>
      <ul className="kh-sr">{SIGNS.map((x) => <li key={x.v}>{x.name[lang]}: {x.v} {x.unit[lang]}</li>)}</ul>
    </section>
  );
}

function Garage() {
  const { lang, build } = useKhayyal(), [len, setLen] = useState(5.6), [wid, setWid] = useState(3.1);
  const v = fits(len, wid), [head, body] = VERDICT[v], hex = (COLOURS.find((c) => c.id === build.colour) ?? COLOURS[0]).hex, S = 100, one = v === "one" || v === "tight", n = (x: number) => Math.max(0, x).toFixed(1);
  const cx = one ? CAR.wide / 2 + 0.14 : wid / 2, y0 = v === "yes" ? (len - CAR.long) / 2 : Math.max(0.12, Math.min(0.25, len - CAR.long)), a = Math.min(62, (Math.asin(Math.min(1, Math.max(0, (one ? wid - CAR.wide - 0.2 : (wid - CAR.wide) / 2) - 0.02) / CAR.swing)) * 180) / Math.PI);
  return (
    <section className="khv-garage" aria-labelledby="khv-g">
      <div>
        <h2 id="khv-g">{T.garage[lang]}</h2><p>{T.garageSub[lang]}</p>
        <label><span>{T.len[lang]}<strong><bdi>{len.toFixed(1)}</bdi> {T.m[lang]}</strong></span><input type="range" min={4.6} max={8} step={0.1} value={len} onChange={(e) => setLen(+e.target.value)} /></label>
        <label><span>{T.wid[lang]}<strong><bdi>{wid.toFixed(1)}</bdi> {T.m[lang]}</strong></span><input type="range" min={2.1} max={6} step={0.1} value={wid} onChange={(e) => setWid(+e.target.value)} /></label>
        <div className={`khv-verdict is-${v}`} aria-live="polite"><strong>{head[lang]}</strong><p>{body[lang]}</p>{v !== "no" && <p className="khv-gap"><bdi>{n(len - CAR.long)}</bdi> {T.m[lang]} {T.left[lang]}{lang === "ar" ? "، " : ", "}<bdi>{n(wid - CAR.wide)}</bdi> {T.m[lang]} {T.side[lang]}.</p>}</div>
      </div>
      <svg viewBox="-340 -40 680 900" className="khv-plan" role="img" aria-label={head[lang]} direction="ltr">
        <g transform={`translate(${(-wid * S) / 2} 0)`} className={`is-${v}`}>
          <path d={`M-16 ${len * S}V-16H${wid * S + 16}V${len * S}`} className="khv-wall" /><path d={`M-16 ${len * S}H${wid * S + 16}`} className="khv-door" /><rect width={wid * S} height={len * S} className="khv-floor" />
          <g transform={`translate(${cx * S} ${y0 * S})`}>
            {v !== "no" && [1, -1].map((s) => (one && s === -1 ? null : <g key={s} transform={`scale(${s} 1) translate(97 214) rotate(${-a})`}><path d="M-7 0C4 30 6 76 1 106L-9 106C-6 76 -8 30 -13 4Z" fill={hex} stroke="#0b0b0c" strokeWidth="2" /></g>))}
            <path d="M0 4C44 4 78 18 88 58C95 92 97 130 97 190C97 300 98 366 95 420C92 464 70 482 0 482C-70 482 -92 464 -95 420C-98 366 -97 300 -97 190C-97 130 -95 92 -88 58C-78 18 -44 4 0 4Z" fill={hex} />
            <path d="M-72 262C-60 216 60 216 72 262L62 306C40 296 -40 296 -62 306Z" className="khv-glass" /><path d="M-58 410C-40 420 40 420 58 410L68 440C42 456 -42 456 -68 440Z" className="khv-glass" /><path d="M-76 272L-66 314V400L-78 424C-84 380 -84 316 -76 272ZM76 272L66 314V400L78 424C84 380 84 316 76 272Z" className="khv-glass" />
            <path d="M-58 34C-46 100 -42 170 -50 222M58 34C46 100 42 170 50 222M-70 26C-60 40 -40 26 -22 20M70 26C60 40 40 26 22 20M-78 466H78" className="khv-crease" /><path d="M-97 238L-116 232L-114 250L-97 254ZM97 238L116 232L114 250L97 254Z" fill={hex} stroke="#0b0b0c" />
          </g>
        </g>
      </svg>
    </section>
  );
}

function Spec() {
  const { lang, t } = useKhayyal();
  return (
    <>
      <Drive />
      <section className="khv-sheet" id="sheet" aria-labelledby="khv-s">
        <h2 id="khv-s">{T.sheet[lang]}</h2>
        <div>{SHEET.map((g) => <div key={g.name.en}><h3>{g.name[lang]}</h3><dl>{g.rows.map(([k, v]) => <div key={k.en}><dt>{k[lang]}</dt><dd>{v[lang]}</dd></div>)}</dl></div>)}</div>
        <p>{T.note[lang]} {t.concept}</p>
      </section>
      <Garage />
      <section className="khv-end"><h2>{T.end[lang]}</h2><div className="kh-actions"><Link href="/showcase/khayyal/#visit" className="kh-btn kh-btn-sun">{T.drive[lang]}</Link><Link href="/showcase/khayyal/#build" className="kh-btn kh-btn-line">{T.build[lang]}</Link></div></section>
    </>
  );
}

export default function SpecPage() {
  return <Shell><Spec /></Shell>;
}
