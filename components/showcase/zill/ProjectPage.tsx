"use client";

// One page for each project, cut in half and followed through a day. Drag along the day and the real sun for that place
// moves through the section: the shaft of light, the air, and two lines underneath, the heat outside and the inside of
// the wall, which hardly notices.

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as PE } from "react";
import { IMG, ALT, MATERIALS, PROJECTS, compass, fmtHour, token, type L } from "@/lib/showcase/zill";
import { SECTIONS, heat, ray, type Season } from "@/lib/showcase/zill-sections";
import { Img } from "../kit/Img";
import { Shell } from "./Chrome";
import { Cut } from "./Cut";
import { useZill } from "./state";

const T: Record<string, L> = {
  all: { en: "All work", ar: "كل الأعمال" }, day: { en: "A day in section", ar: "يوم في مقطع" }, july: { en: "July", ar: "يوليو" }, jan: { en: "January", ar: "يناير" },
  out: { en: "The air outside", ar: "الهواء في الخارج" }, wall: { en: "Inside of the wall", ar: "وجه الجدار الداخلي" }, hour: { en: "Hour of the day", ar: "ساعة اليوم" }, set: { en: "The sun is down", ar: "غابت الشمس" },
  moves: { en: "What does the work", ar: "ما يقوم بالعمل" }, made: { en: "Made of", ar: "مصنوع من" }, like: { en: "Start a brief like this one", ar: "ابدأ متطلبات مشابهة" }, likeNote: { en: "It fills in the kind, the place and the size. You change what isn't yours.", ar: "يملأ النوع والمكان والمساحة، وتغيّر ما لا يناسبك." }, next: { en: "Next project", ar: "المشروع التالي" }, play: { en: "Let the day run", ar: "دع اليوم يمضي" }, stop: { en: "Stop", ar: "توقف" },
  note: { en: "Solar time and typical days, rounded. The wall is worked out with the textbook formula for heat through a solid wall. A concept, not a measured building.", ar: "بالتوقيت الشمسي ولأيام نموذجية مقرّبة. حُسب الجدار بالمعادلة المعروفة لانتقال الحرارة عبر جدار مصمت. هذا تصور وليس مبنى مقيساً." },
};
const mix = (a: string, b: string, t: number) => `rgb(${[1, 3, 5].map((i) => { const p = parseInt(a.slice(i, i + 2), 16), q = parseInt(b.slice(i, i + 2), 16); return Math.round(p + (q - p) * t); }).join(",")})`;

function Day({ slug }: { slug: string }) {
  const { lang } = useZill(), s = SECTIONS.find((x) => x.slug === slug)!;
  const [season, setSeason] = useState<Season>("july"), [h, setH] = useState(s.start), [run, setRun] = useState(false), drag = useRef(false);
  const l = useMemo(() => ray(s, season, h), [s, season, h]), q = heat(s, season, h), night = !l.up;
  useEffect(() => {
    if (!run) return;
    let id = 0, last = performance.now();
    const f = (now: number) => { const d = Math.min(0.1, (now - last) / 1000); last = now; setH((v) => (v + d * 1.5) % 24); id = requestAnimationFrame(f); };
    id = requestAnimationFrame(f); return () => cancelAnimationFrame(id);
  }, [run]);
  const alt = Math.max(-8, l.up ? l.alt : -8), k = Math.max(0, Math.min(1, (alt + 4) / 26));
  const sky = k < 0.5 ? mix("#18222a", "#d9a878", k * 2) : mix("#d9a878", "#e4ddd0", (k - 0.5) * 2);
  const part = night ? "night" : h < 9 ? "dawn" : h < 16 ? "noon" : "dusk";
  const W = 1000, H = 150, y = (v: number) => 14 + ((s[season][1] + 1 - v) / (s[season][1] - s[season][0] + 2)) * (H - 28);
  const line = (key: "out" | "wall") => `M${Array.from({ length: 49 }, (_, i) => `${((i / 48) * W).toFixed(1)} ${y(heat(s, season, i / 2)[key]).toFixed(1)}`).join("L")}`;
  const late = Math.round(q.late);
  const grab = (e: PE<SVGSVGElement>) => { const r = e.currentTarget.getBoundingClientRect(); setRun(false); setH(Math.max(0, Math.min(23.99, Math.round(((e.clientX - r.left) / r.width) * 96) / 4))); };
  return (
    <section className={`zlp-day${night ? " is-night" : ""}`} style={{ "--sky": sky } as CSSProperties} aria-labelledby="zlp-d">
      <header>
        <div><h2 id="zlp-d">{T.day[lang]}</h2><p>{s.look[lang]}</p></div>
        <div className="zlp-season" role="group">{(["july", "january"] as const).map((x) => <button key={x} type="button" aria-pressed={season === x} onClick={() => setSeason(x)}>{T[x === "july" ? "july" : "jan"][lang]}</button>)}</div>
      </header>
      <Cut slug={slug} l={l} night={night} label={`${PROJECTS.find((p) => p.slug === slug)!.name[lang]}: ${s.look[lang]}`} />
      <div className="zlp-now">
        <p className="zlp-hour"><bdi>{fmtHour(Math.floor(h * 4) / 4)}</bdi><span>{l.up ? (lang === "ar" ? `الشمس على ${Math.round(l.alt)}° جهة ${compass(l.az, lang)}` : `Sun ${Math.round(l.alt)}° up in the ${compass(l.az, lang)}`) : T.set[lang]}</span></p>
        <p className="zlp-say" aria-live="polite">{s.day[part][lang]}</p>
        <dl><div className="is-out"><dt>{T.out[lang]}</dt><dd>{Math.round(q.out)}°</dd></div><div className="is-wall"><dt>{T.wall[lang]}</dt><dd>{Math.round(q.wall)}°</dd></div></dl>
      </div>
      <div className="zlp-graph">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); grab(e); }} onPointerMove={(e) => { if (drag.current) grab(e); }} onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}>
          <path d={line("out")} className="is-out" /><path d={line("wall")} className="is-wall" /><path d={`M${(h / 24) * W} 0V${H}`} className="is-at" />
        </svg>
        <i style={{ left: `${(h / 24) * 100}%`, top: `${(y(q.out) / H) * 100}%` }} className="is-out" /><i style={{ left: `${(h / 24) * 100}%`, top: `${(y(q.wall) / H) * 100}%` }} className="is-wall" />
        <input type="range" min={0} max={23.75} step={0.25} value={h} onChange={(e) => { setRun(false); setH(+e.target.value); }} aria-label={T.hour[lang]} aria-valuetext={fmtHour(h)} />
        <ol aria-hidden>{[0, 6, 12, 18, 24].map((x) => <li key={x}>{String(x).padStart(2, "0")}:00</li>)}</ol>
      </div>
      <div className="zlp-foot">
        <button type="button" className="zl-btn zl-btn-sun" aria-pressed={run} onClick={() => setRun((v) => !v)}>{run ? T.stop[lang] : T.play[lang]}</button>
        <p>{lang === "ar" ? `تحتاج الحرارة نحو ${late} ساعة لعبور ${s.wall.name.ar}.` : `Heat needs about ${late} hours to cross ${s.wall.name.en}.`}<small>{T.note[lang]}</small></p>
      </div>
    </section>
  );
}

function Project({ slug }: { slug: string }) {
  const { lang, t, setBrief } = useZill();
  const i = PROJECTS.findIndex((p) => p.slug === slug), p = PROJECTS[i], s = SECTIONS.find((x) => x.slug === slug)!, next = PROJECTS[(i + 1) % PROJECTS.length];
  const key = p.img as keyof typeof IMG, rest = p.gallery.filter((g) => g !== p.img);
  return (
    <>
      <section className="zlp-head" aria-labelledby="zlp-h">
        <div className="zlp-title"><Link href="/showcase/zill/#work">{T.all[lang]}</Link><h1 id="zlp-h">{p.name[lang]}</h1><p>{p.kind[lang]}{lang === "ar" ? "، " : ", "}{p.place[lang]}{lang === "ar" ? "، " : ", "}{p.area.replace("m²", t.m2)}</p><p className="zlp-concept">{t.concept}</p></div>
        <Img src={IMG[key]} alt={ALT[key][lang]} eager sizes="100vw" widths={[800, 1200, 1600, 2000]} />
      </section>
      <section className="zlp-text"><p>{p.body[lang]}</p></section>
      <Day slug={slug} />
      <section className="zlp-moves" aria-labelledby="zlp-m">
        <h2 id="zlp-m">{T.moves[lang]}</h2>
        <ul>{p.moves.map((m) => <li key={m.en}>{m[lang]}</li>)}</ul>
        <div className="zlp-pics" data-n={rest.length}>{rest.map((g) => { const im = token(g); return <figure key={g}><Img src={im.src} alt="" sizes="(max-width: 900px) 92vw, 48vw" widths={[600, 900, 1200, 1600]} /><figcaption>{im.alt[lang]}</figcaption></figure>; })}</div>
      </section>
      <section className="zlp-made" aria-labelledby="zlp-w"><h2 id="zlp-w">{T.made[lang]}</h2><ul>{s.made.map((m) => <li key={m}><span><Img src={token(`m:${m}`).src} alt={token(`m:${m}`).alt[lang]} sizes="(max-width: 700px) 45vw, 22vw" widths={[300, 500, 700]} /></span><h3>{MATERIALS[m].name[lang]}</h3><p>{MATERIALS[m].body[lang]}</p></li>)}</ul></section>
      <section className="zlp-end">
        <div><Link href="/showcase/zill/#brief" className="zl-btn zl-btn-sun" onClick={() => setBrief((b) => ({ ...b, ...s.like }))}>{T.like[lang]}</Link><p>{T.likeNote[lang]}</p></div>
        <Link href={`/showcase/zill/${next.slug}/`} className="zlp-next"><span>{T.next[lang]}</span><strong>{next.name[lang]}</strong></Link>
      </section>
    </>
  );
}

export default function ProjectPage({ slug }: { slug: string }) {
  return <Shell><Project slug={slug} /></Shell>;
}
