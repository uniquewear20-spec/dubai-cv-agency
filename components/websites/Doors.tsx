"use client";
// components/websites/Doors.tsx — the hall. Every website is a door left ajar along the foot of a dark stage. Point at
// one (or tap it, or use the arrow keys) and it opens from where it stands until its picture fills the hall, with the
// website's name in its own lettering. A second click walks into the real website.
import React, { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { type CategoryId, type Concept } from "@/lib/showcase/catalog";
import { pick, type L10n, type Lang } from "@/lib/site";
import Lettering from "./Lettering";
import { INDUSTRIES, SITES, cover, industry, siteHref, slice } from "./sites";

const L = (en: string, fr: string, ar: string): L10n => ({ en, fr, ar });
const T = {
  h1: L("We don’t just build websites.", "Nous ne créons pas seulement des sites.", "لا نصمّم مواقع فحسب."),
  h2: L("We build digital experiences.", "Nous créons des expériences numériques.", "بل نصنع تجارب رقمية."),
  body: L(
    "{n} complete websites, each with its own brand, typography and customer journey. The businesses are concepts we created; the websites are real and working.",
    "{n} sites complets, chacun avec sa marque, sa typographie et son parcours client. Les entreprises sont des concepts que nous avons créés ; les sites sont réels et fonctionnent.",
    "{n} موقعاً متكاملاً، لكلٍّ منها علامته وخطوطه ورحلة عملائه. الشركات نماذج ابتكرناها، أما المواقع فحقيقية وتعمل.",
  ),
  start: L("Start my website", "Démarrer mon site", "ابدأ موقعي"),
  point: L("Point at a door to look inside. Click to walk into the website.", "Survolez une porte pour regarder à l’intérieur. Cliquez pour entrer dans le site.", "مرّر المؤشر فوق أي باب لترى ما خلفه، ثم انقر لتدخل الموقع."),
  tap: L("Tap a door to look inside.", "Touchez une porte pour regarder à l’intérieur.", "اضغط على أي باب لترى ما خلفه."),
  filter: L("Show websites by industry", "Afficher les sites par secteur", "عرض المواقع حسب القطاع"),
  all: L("All", "Tous", "الكل"),
  doors: L("The websites", "Les sites", "المواقع"),
  open: L("Open the website", "Ouvrir le site", "افتح الموقع"),
  build: L("Build something like this", "Créer un site comme celui-ci", "أريد موقعاً مثل هذا"),
  close: L("Close", "Fermer", "إغلاق"),
};

type Opening = { id: number; site: Concept; from: [number, number] };

/** One opened website: a slit of light rises from its door, then widens until the picture fills the hall. */
function Scene({ site, from, onOpen }: { site: Concept; from: [number, number]; onOpen: () => void }) {
  const el = useRef<HTMLDivElement>(null);
  const opened = useRef(onOpen);
  const [sharp, setSharp] = useState(false);
  useEffect(() => { opened.current = onOpen; }, [onOpen]);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [a, b] = from;
    const run = el.current?.animate(
      still
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
          { clipPath: `inset(100% ${b}% 0% ${a}%)`, easing: "cubic-bezier(.3,.7,.2,1)" },
          { clipPath: `inset(0% ${b}% 0% ${a}%)`, offset: 0.34, easing: "cubic-bezier(.7,0,.12,1)" },
          { clipPath: "inset(0% 0% 0% 0%)" },
        ],
      { duration: still ? 160 : 1050, fill: "both" },
    );
    if (run) run.onfinish = () => opened.current();
    // The large picture waits a moment, so sweeping along the doors does not download all of them.
    const t = window.setTimeout(() => setSharp(true), 170);
    return () => { window.clearTimeout(t); run?.cancel(); };
  }, [from]);
  const at = { objectPosition: site.focus ?? "50% 50%" };
  const ready = (img: HTMLImageElement | null) => { if (img?.complete && img.naturalWidth) img.classList.add("is-ready"); };
  return (
    <div className="lp-scene" ref={el}>
      <div className="lp-scene-p">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover(site.slug, 720)} alt="" style={at} />
        {sharp && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="lp-hi" ref={ready} src={cover(site.slug, 1440)} srcSet={`${cover(site.slug, 1440)} 1440w, ${cover(site.slug, 2200)} 2200w`} sizes="(max-aspect-ratio: 1/1) 130vw, 100vw" alt="" decoding="async" style={at} onLoad={(e) => e.currentTarget.classList.add("is-ready")} />
        )}
      </div>
    </div>
  );
}

export default function Doors({ lang, price, onBuild, onEnter }: { lang: Lang; price: string; onBuild: (c: Concept) => void; onEnter: (c: Concept) => void }) {
  const t = (k: keyof typeof T) => pick(T[k], lang).replace("{n}", String(SITES.length));
  const [filter, setFilter] = useState<"all" | CategoryId>("all");
  const [open, setOpen] = useState<string | null>(null);
  const [scenes, setScenes] = useState<Opening[]>([]);
  const hall = useRef<HTMLElement>(null);
  const doors = useRef(new Map<string, HTMLAnchorElement>());
  const now = useRef<string | null>(null);
  const count = useRef(0);
  const intent = useRef<number | undefined>(undefined);
  const leaving = useRef(0);

  const inside = (c: Concept) => filter === "all" || c.category === filter;
  const shown = SITES.filter(inside);
  const cur = open ? SITES.find((c) => c.slug === open) : undefined;
  const stop = shown.some((c) => c.slug === open) ? open : shown[0].slug;

  const look = (site: Concept) => {
    window.clearTimeout(intent.current);
    if (now.current === site.slug) return;
    const first = now.current === null;
    const h = hall.current?.getBoundingClientRect();
    const door = doors.current.get(site.slug);
    const d = door?.getBoundingClientRect();
    const pc = (v: number) => Math.min(98, Math.max(0, v * 100));
    const from: [number, number] = h && d ? [pc((d.left - h.left) / h.width), pc((h.right - d.right) / h.width)] : [48, 48];
    now.current = site.slug;
    const opening = { id: ++count.current, site, from };
    setOpen(site.slug);
    setScenes((s) => (first ? [opening] : [...s.slice(-3), opening]));
    // On a phone the strip slides so the opened door sits in the middle; the page itself never moves.
    const row = door?.parentElement;
    if (d && row && row.scrollWidth > row.clientWidth + 4) {
      const r = row.getBoundingClientRect();
      row.scrollBy({ left: d.left + d.width / 2 - (r.left + r.width / 2), behavior: "smooth" });
    }
  };
  const settle = (id: number) => setScenes((s) => { const i = s.findIndex((x) => x.id === id); return i > 0 ? s.slice(i) : s; });
  const close = () => { window.clearTimeout(intent.current); now.current = null; setOpen(null); };
  const choose = (f: "all" | CategoryId) => {
    setFilter(f);
    if (f !== "all" && cur?.category !== f) look(SITES.filter((c) => c.category === f)[0]);
  };
  // Only one door is a tab stop; the arrow keys move along the rest, and Enter walks in.
  const onKeys = (e: React.KeyboardEvent) => {
    const i = shown.findIndex((c) => c.slug === stop);
    const [next, back] = lang === "ar" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
    const to = e.key === next ? i + 1 : e.key === back ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? shown.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const site = shown[Math.max(0, Math.min(shown.length - 1, to))];
    look(site);
    doors.current.get(site.slug)?.focus({ preventScroll: true });
  };

  return (
    <section className="lp-hall" id="hall" ref={hall} aria-labelledby="lp-h1" data-open={cur ? "" : undefined} onKeyDown={(e) => { if (e.key === "Escape" && cur) close(); }}>
      <div className="lp-glow" aria-hidden="true">
        {SITES.map((c) => <i key={c.slug} style={{ backgroundImage: `url(${cover(c.slug, 720)})`, backgroundPosition: c.focus }} />)}
      </div>
      <div className="lp-scenes" aria-hidden="true">
        {scenes.map((s) => <Scene key={s.id} site={s.site} from={s.from} onOpen={() => settle(s.id)} />)}
      </div>

      <div className="lp-say" inert={!!cur}>
        <h1 id="lp-h1" className="z-serif">
          <span className="lp-l"><span>{t("h1")}</span></span>{" "}
          <span className="lp-l"><span>{t("h2")}</span></span>
        </h1>
        <div className="lp-say-b">
          <p>{t("body")}</p>
          <div className="lp-acts">
            <a className="z-btn z-btn-primary" href="#start">{t("start")}</a>
            <span className="lp-price" dir="auto">{price}</span>
          </div>
          <p className="lp-hint"><span className="lp-mouse">{t("point")}</span><span className="lp-touch">{t("tap")}</span></p>
        </div>
      </div>

      {cur && (
        <>
          <a className="lp-enter" href={siteHref(cur, lang)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" onClick={() => onEnter(cur)} />
          <div className="lp-info" key={cur.slug}>
            <p className="lp-ind">{industry(cur.category, lang)}</p>
            <h2><Lettering slug={cur.slug} name={cur.name} /></h2>
            <p className="lp-line">{pick(cur.line, lang)}</p>
            <div className="lp-acts">
              <a className="z-btn z-btn-primary" href={siteHref(cur, lang)} target="_blank" rel="noopener" onClick={() => onEnter(cur)}>{t("open")} <ArrowUpRight size={16} className="lp-arrow" aria-hidden="true" /></a>
              <button type="button" className="z-btn z-btn-quiet" onClick={() => onBuild(cur)}>{t("build")}</button>
            </div>
          </div>
          <button type="button" className="lp-close" onClick={close}><X size={16} aria-hidden="true" /> {t("close")}</button>
        </>
      )}

      <div className="lp-filter" role="group" aria-label={t("filter")}>
        <button type="button" aria-pressed={filter === "all"} onClick={() => choose("all")}>{t("all")}<sup>{SITES.length}</sup></button>
        {INDUSTRIES.map((k) => (
          <button key={k.id} type="button" aria-pressed={filter === k.id} onClick={() => choose(k.id)}>{k.name[lang]}<sup>{SITES.filter((c) => c.category === k.id).length}</sup></button>
        ))}
      </div>

      <div className="lp-strip" role="group" aria-label={t("doors")} onKeyDown={onKeys} onPointerMove={(e) => { if (e.movementY < -1) leaving.current = performance.now(); }} onPointerLeave={() => window.clearTimeout(intent.current)}>
        {SITES.map((c, i) => (
          <a
            key={c.slug}
            ref={(el) => { if (el) doors.current.set(c.slug, el); else doors.current.delete(c.slug); }}
            className="lp-door"
            href={siteHref(c, lang)}
            target="_blank"
            rel="noopener"
            data-on={open === c.slug ? "" : undefined}
            data-out={inside(c) ? undefined : ""}
            aria-hidden={inside(c) ? undefined : true}
            tabIndex={c.slug === stop ? 0 : -1}
            aria-label={`${c.name}, ${industry(c.category, lang)}. ${t("open")}`}
            style={{ "--i": i } as CSSProperties}
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              window.clearTimeout(intent.current);
              // On the way up to the buttons the pointer crosses other doors: give those longer before they open.
              intent.current = window.setTimeout(() => look(c), performance.now() - leaving.current < 140 ? 340 : 80);
            }}
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) look(c); }}
            onClick={(e) => { if (now.current !== c.slug) { e.preventDefault(); look(c); } else onEnter(c); }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover(c.slug, 720)} alt="" loading={i < 9 ? "eager" : "lazy"} decoding="async" draggable={false} style={{ objectPosition: slice(c) }} />
            <Lettering slug={c.slug} name={c.name} />
          </a>
        ))}
      </div>
    </section>
  );
}
