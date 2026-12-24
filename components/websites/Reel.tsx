"use client";
// components/websites/Reel.tsx — the opening of /websites/: a wide screen on which our real websites run. Choose an industry
// or a frame on the film below and it opens onto the screen from where it lies; a moment later the picture
// gives way to the website itself, working and slowly moving down its own page. Step inside to use it.
// Computers only for the running website: on phones, on slow or metered connections and with reduced motion the picture
// stays and the website opens in full instead.

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Concept } from "@/lib/showcase/catalog";
import { pick, type L10n, type Lang } from "@/lib/site";
import Lettering from "./Lettering";
import { INDUSTRIES, SITES, cover, inArabic, industry, industryShort, siteHref, slice } from "./sites";

const L = (en: string, fr: string, ar: string): L10n => ({ en, fr, ar });
const T = {
  h: L("Websites you can walk into", "Des sites où l’on entre", "مواقع يمكنك الدخول إليها"),
  body: L("{n} complete websites for {k} industries, designed and built by us. Open any of them: the businesses are fictional, the websites work.", "{n} sites complets pour {k} secteurs, conçus et développés par nous. Ouvrez-les : les entreprises sont fictives, les sites fonctionnent.", "{n} موقعاً متكاملاً في {k} قطاعات من تصميمنا وتطويرنا. افتح أيّاً منها: الشركات خيالية، أما المواقع فتعمل."),
  open: L("Open the website", "Ouvrir le site", "افتح الموقع"), inside: L("Step inside", "Entrer", "ادخل"), build: L("Build something similar", "Créer un site similaire", "أريد موقعاً مشابهاً"),
  both: L("In English and Arabic.", "En anglais et en arabe.", "بالعربية والإنجليزية."), english: L("In English.", "En anglais.", "بالإنجليزية."),
  film: L("The websites", "Les sites", "المواقع"), ind: L("Go to an industry", "Aller à un secteur", "انتقل إلى قطاع"), pause: L("Pause the preview", "Mettre en pause", "إيقاف المعاينة"), play: L("Play the preview", "Lire l’aperçu", "تشغيل المعاينة"),
  next: L("Next website", "Site suivant", "الموقع التالي"), prev: L("Previous website", "Site précédent", "الموقع السابق"),
};

/** The film: every website, industry after industry. */
export const FILM: Concept[] = INDUSTRIES.flatMap(k => SITES.filter(c => c.category === k.id));
const LOGICAL = 1600; // the width the running website believes it has
const FIRST = "cloudline";

type Opening = { id: number; site: Concept; from: [number, number] | null };

/** A picture that opens onto the screen from its frame on the film. */
function Scene({ site, from, onOpen }: { site: Concept; from: [number, number] | null; onOpen: () => void }) {
  const el = useRef<HTMLDivElement>(null), done = useRef(onOpen);
  const [sharp, setSharp] = useState(from === null);
  useEffect(() => { done.current = onOpen; }, [onOpen]);
  useEffect(() => {
    if (!from) { done.current(); return; }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches, [a, b] = from;
    const run = el.current?.animate(still ? [{ opacity: 0 }, { opacity: 1 }] : [
      { clipPath: `inset(100% ${b}% 0% ${a}%)`, easing: "cubic-bezier(.3,.7,.2,1)" },
      { clipPath: `inset(0% ${b}% 0% ${a}%)`, offset: 0.36, easing: "cubic-bezier(.7,0,.12,1)" },
      { clipPath: "inset(0% 0% 0% 0%)" }], { duration: still ? 160 : 980, fill: "both" });
    if (run) run.onfinish = () => done.current();
    const t = window.setTimeout(() => setSharp(true), 170);
    return () => { window.clearTimeout(t); run?.cancel(); };
  }, [from]);
  const at = { objectPosition: site.focus ?? "50% 50%" };
  return (
    <div className="rl-scene" ref={el}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cover(site.slug, 720)} alt="" style={at} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {sharp && <img src={cover(site.slug, 1440)} srcSet={`${cover(site.slug, 1440)} 1440w, ${cover(site.slug, 2200)} 2200w`} sizes="100vw" alt="" decoding="async" style={at} />}
    </div>
  );
}

/** The real website, scaled to the screen, moving slowly down its own page. */
function Running({ site, lang, play, onRun }: { site: Concept; lang: Lang; play: boolean; onRun: (on: boolean) => void }) {
  const box = useRef<HTMLDivElement>(null), frame = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState<{ s: number; h: number } | null>(null);
  const [on, setOn] = useState(false);
  const playing = useRef(play);
  useEffect(() => { playing.current = play; }, [play]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => { const s = el.clientWidth / LOGICAL; setSize({ s, h: Math.round(el.clientHeight / s) }); };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!on) return;
    let raf = 0, y = 0, last = 0, seen = true;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.35 });
    if (box.current) io.observe(box.current);
    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(48, now - (last || now));
      last = now;
      if (!playing.current || !seen || document.hidden) return;
      try {
        const w = frame.current?.contentWindow, d = w?.document.documentElement;
        if (!w || !d) return;
        const end = Math.min(d.scrollHeight - w.innerHeight, w.innerHeight * 5);
        if (y >= end) return;
        y = Math.min(end, y + dt * 0.055); // about 55 of the website's own pixels a second
        w.scrollTo({ top: y, behavior: "instant" });
      } catch { cancelAnimationFrame(raf); }
    };
    const t = window.setTimeout(() => { raf = requestAnimationFrame(step); }, 2600);
    return () => { window.clearTimeout(t); cancelAnimationFrame(raf); io.disconnect(); };
  }, [on]);
  return (
    <div className="rl-run" ref={box} data-on={on || undefined} inert aria-hidden="true">
      {size && <iframe ref={frame} src={siteHref(site, lang)} title="" tabIndex={-1} scrolling="no" style={{ width: LOGICAL, height: size.h, transform: `scale(${size.s})` }}
        onLoad={() => window.setTimeout(() => { setOn(true); onRun(true); }, 900)} />}
    </div>
  );
}

/** Whether this device should run a whole website inside the page. */
function useCanRun(): boolean {
  const [can, setCan] = useState(false);
  useEffect(() => {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number });
    const wide = window.matchMedia("(min-width: 1000px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const set = () => setCan(wide.matches && !c.connection?.saveData && !/2g|3g/.test(c.connection?.effectiveType ?? "") && (c.deviceMemory ?? 8) >= 4);
    set();
    wide.addEventListener("change", set);
    return () => wide.removeEventListener("change", set);
  }, []);
  return can;
}

export default function Reel({ lang, price, busy, onBuild, onInside, onEnter }: { lang: Lang; price: string; /** Something is open over the page: the website on the screen rests. */ busy: boolean; onBuild: (c: Concept) => void; onInside: (c: Concept) => void; onEnter: (c: Concept) => void }) {
  const t = (k: keyof typeof T) => pick(T[k], lang).replace("{n}", String(SITES.length)).replace("{k}", String(INDUSTRIES.length));
  const [cur, setCur] = useState<Concept>(() => FILM.find(c => c.slug === FIRST) ?? FILM[0]);
  const [scenes, setScenes] = useState<Opening[]>(() => [{ id: 0, site: FILM.find(c => c.slug === FIRST) ?? FILM[0], from: null }]);
  const [touched, setTouched] = useState(false);
  const [settled, setSettled] = useState<string | null>(null);
  const [running, setRunning] = useState<string | null>(null);
  const [play, setPlay] = useState(true);
  const can = useCanRun();
  const stage = useRef<HTMLDivElement>(null), film = useRef<HTMLDivElement>(null);
  const frames = useRef(new Map<string, HTMLButtonElement>()), count = useRef(0), swipe = useRef<number | null>(null);
  const at = FILM.indexOf(cur);
  const screen = useRef<HTMLElement>(null);

  // The WhatsApp button stays off the film while this part is on screen (websites.css).
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-seen", e.intersectionRatio > 0.25), { threshold: [0, 0.25, 0.5] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The website starts once the visitor has stayed with its picture for a moment.
  useEffect(() => {
    if (!can) return;
    const id = window.setTimeout(() => setSettled(cur.slug), touched ? 1500 : 3200);
    return () => window.clearTimeout(id);
  }, [cur, can, touched]);

  const go = (site: Concept) => {
    if (site.slug === cur.slug) return;
    const s = stage.current?.getBoundingClientRect(), f = frames.current.get(site.slug)?.getBoundingClientRect();
    const pc = (v: number) => Math.min(98, Math.max(0, v * 100));
    const from: [number, number] = s && f ? [pc((f.left - s.left) / s.width), pc((s.right - f.right) / s.width)] : [48, 48];
    setTouched(true); setCur(site); setSettled(null); setRunning(null); setPlay(true);
    setScenes(x => [...x.slice(-3), { id: ++count.current, site, from }]);
    const row = film.current, el = frames.current.get(site.slug);
    if (row && el && row.scrollWidth > row.clientWidth + 4) { const r = row.getBoundingClientRect(), e = el.getBoundingClientRect(); row.scrollBy({ left: e.left + e.width / 2 - (r.left + r.width / 2), behavior: "smooth" }); }
  };
  const move = (by: number) => go(FILM[(at + by + FILM.length) % FILM.length]);
  const keys = (e: React.KeyboardEvent) => {
    const [fwd, back] = lang === "ar" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
    const to = e.key === fwd ? at + 1 : e.key === back ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? FILM.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const site = FILM[(to + FILM.length) % FILM.length];
    go(site);
    frames.current.get(site.slug)?.focus({ preventScroll: true });
  };
  const live = running === cur.slug && !busy;

  return (
    <section className="rl" id="hall" aria-labelledby="rl-h" ref={screen}>
      <div className="rl-top">
        <h1 id="rl-h" className="z-serif">{t("h")}</h1>
        <p>{t("body")} <b dir="auto">{price}</b></p>
      </div>

      <div className="rl-stage" ref={stage}
        onTouchStart={e => { swipe.current = e.touches[0].clientX; }}
        onTouchEnd={e => { const d = swipe.current === null ? 0 : e.changedTouches[0].clientX - swipe.current; swipe.current = null; if (Math.abs(d) > 48) move((d < 0 ? 1 : -1) * (lang === "ar" ? -1 : 1)); }}>
        {scenes.map(s => <Scene key={s.id} site={s.site} from={s.from} onOpen={() => setScenes(x => { const i = x.findIndex(y => y.id === s.id); return i > 0 ? x.slice(i) : x; })} />)}
        {can && !busy && settled === cur.slug && <Running key={cur.slug} site={cur} lang={lang} play={play} onRun={() => setRunning(cur.slug)} />}
        <button type="button" className="rl-in" onClick={() => onInside(cur)} aria-label={`${t("inside")}: ${cur.name}`}><span>{t("inside")}</span></button>
        <button type="button" className="rl-arrow rl-prev" onClick={() => move(-1)} aria-label={t("prev")}><ChevronLeft size={22} aria-hidden="true" /></button>
        <button type="button" className="rl-arrow rl-next" onClick={() => move(1)} aria-label={t("next")}><ChevronRight size={22} aria-hidden="true" /></button>
        {live && <button type="button" className="rl-play" onClick={() => setPlay(p => !p)} aria-label={t(play ? "pause" : "play")}>{play ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}</button>}
      </div>

      <div className="rl-info" key={cur.slug}>
        <div className="rl-name"><h2><Lettering slug={cur.slug} name={cur.name} /></h2></div>
        <div className="rl-what"><p>{pick(cur.line, lang)} <span>{t(inArabic(cur) ? "both" : "english")}</span></p></div>
        <div className="rl-acts">
          <a className="z-btn z-btn-primary" href={siteHref(cur, lang)} target="_blank" rel="noopener" onClick={() => onEnter(cur)}>{t("open")}</a>
          <button type="button" className="z-btn z-btn-quiet" onClick={() => onBuild(cur)}>{t("build")}</button>
        </div>
      </div>

      <div className="rl-ind" role="group" aria-label={t("ind")}>
        {INDUSTRIES.map(k => (
          <button key={k.id} type="button" aria-pressed={cur.category === k.id} onClick={() => go(FILM.find(c => c.category === k.id)!)}>{industryShort(k.id, lang)}<sup>{FILM.filter(c => c.category === k.id).length}</sup></button>
        ))}
      </div>
      <div className="rl-film" role="group" aria-label={t("film")} ref={film} onKeyDown={keys}>
        {FILM.map((c, i) => (
          <button key={c.slug} type="button" className="rl-frame" ref={el => { if (el) frames.current.set(c.slug, el); else frames.current.delete(c.slug); }} aria-pressed={cur.slug === c.slug} aria-label={`${c.name}, ${industry(c.category, lang)}`}
            data-first={i > 0 && FILM[i - 1].category !== c.category ? "" : undefined} data-near={cur.category === c.category || undefined} tabIndex={cur.slug === c.slug ? 0 : -1} onClick={() => go(c)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover(c.slug, 720)} alt="" loading="lazy" decoding="async" draggable={false} style={{ objectPosition: slice(c) }} />
            <span>{c.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
