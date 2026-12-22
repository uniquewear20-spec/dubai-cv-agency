"use client";
// components/site/WebsiteDiscovery.tsx — the 27 concept websites inside Zenith's Websites section.
// Desktop: an editorial index beside one large preview that follows the pointer or the arrow keys.
// Phone and tablet: a swipeable strip. Every project opens its real website in a new tab, and
// "Build something like this" hands the project to the website brief so the enquiry names it.
// Data comes from lib/showcase/catalog.ts, the same list the /showcase/ gallery counts from.
import React, { useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, CONCEPTS, type CategoryId, type Concept } from "@/lib/showcase/catalog";
import { sized, srcSet } from "@/lib/showcase/media";
import { pick, type L10n, type Lang } from "@/lib/site";

const L = (en: string, fr: string, ar: string): L10n => ({ en, fr, ar });
const T = {
  kicker: L("Business websites", "Sites d'entreprise", "مواقع الأعمال"),
  h1: L("We don't just build websites.", "Nous ne créons pas seulement des sites.", "لا نصمّم مواقع فحسب."),
  h2: L("We build digital experiences.", "Nous créons des expériences numériques.", "بل نصنع تجارب رقمية."),
  body: L(
    "27 complete websites, each with its own brand, typography and customer journey. The businesses are concepts we created; the websites are real and working, so open any of them and look around.",
    "27 sites complets, chacun avec sa marque, sa typographie et son parcours client. Les entreprises sont des concepts que nous avons créés ; les sites sont réels et fonctionnent : ouvrez celui qui vous plaît et explorez-le.",
    "27 موقعاً متكاملاً، لكلٍّ منها علامته وخطوطه ورحلة عملائه. الشركات نماذج ابتكرناها، أما المواقع فحقيقية وتعمل، فافتح أيّاً منها وتجوّل فيه.",
  ),
  count: L("{n} websites in {k} industries", "{n} sites dans {k} secteurs", "{n} موقعاً في {k} قطاعات"),
  filter: L("Filter the websites by industry", "Filtrer les sites par secteur", "تصفية المواقع حسب القطاع"),
  all: L("All", "Tous", "الكل"),
  list: L("The websites", "Les sites", "المواقع"),
  open: L("Open the website", "Ouvrir le site", "افتح الموقع"),
  build: L("Build something like this", "Créer un site comme celui-ci", "أريد موقعاً مثل هذا"),
  try: L("Try", "À essayer", "جرّب"),
  tab: L("Opens the complete website in a new tab.", "Ouvre le site complet dans un nouvel onglet.", "يفتح الموقع كاملاً في علامة تبويب جديدة."),
  swipe: L("Swipe to see more websites", "Faites glisser pour voir d'autres sites", "اسحب لرؤية مواقع أخرى"),
};

/** NOMAD and TIFAWT lead; the rest keep the catalog's order. */
const LEAD = ["nomad", "tifawt"];
const ORDER: Concept[] = [
  ...LEAD.map((s) => CONCEPTS.find((c) => c.slug === s)).filter((c): c is Concept => !!c),
  ...CONCEPTS.filter((c) => !LEAD.includes(c.slug)),
];
const INDUSTRIES = CATEGORIES.filter((c) => ORDER.some((x) => x.category === c.id));
const PREVIEW_W = 1440;

export const conceptHref = (c: Concept, lang: Lang) => `/showcase/${c.slug}/${lang === "ar" ? "?lang=ar" : ""}`;

export default function WebsiteDiscovery({ lang, onBuild }: { lang: Lang; onBuild: (c: Concept) => void }) {
  const t = (k: keyof typeof T) => pick(T[k], lang);
  const [filter, setFilter] = useState<"all" | CategoryId>("all");
  const [active, setActive] = useState(ORDER[0].slug);
  const [under, setUnder] = useState<string | null>(null);
  const hover = useRef<number | undefined>(undefined);
  const strip = useRef<HTMLDivElement>(null);
  const rows = useRef<Map<string, HTMLButtonElement>>(new Map());

  const shown = useMemo(() => (filter === "all" ? ORDER : ORDER.filter((c) => c.category === filter)), [filter]);
  const cur = shown.find((c) => c.slug === active) ?? shown[0];
  const prev = under && under !== cur.slug ? ORDER.find((c) => c.slug === under) : undefined;
  const catName = (id: CategoryId) => pick(CATEGORIES.find((c) => c.id === id)?.name ?? L(id, id, id), lang);
  const count = (id: CategoryId) => ORDER.filter((c) => c.category === id).length;

  const select = (slug: string) => {
    if (slug === cur.slug) return;
    setUnder(cur.slug);
    setActive(slug);
  };
  const warm = (c: Concept) => {
    const i = new Image();
    i.decoding = "async";
    i.src = sized(c.image, PREVIEW_W);
  };
  const choose = (f: "all" | CategoryId) => {
    setFilter(f);
    const first = (f === "all" ? ORDER : ORDER.filter((c) => c.category === f))[0];
    setUnder(null);
    setActive(first.slug);
    strip.current?.scrollTo({ left: 0 });
  };
  // Arrow keys move through the index; only the current row is a tab stop, so Tab goes on to the actions.
  const onKeys = (e: React.KeyboardEvent) => {
    const i = shown.findIndex((c) => c.slug === cur.slug);
    const to = e.key === "ArrowDown" ? i + 1 : e.key === "ArrowUp" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? shown.length - 1 : -2;
    if (to === -2) return;
    e.preventDefault();
    const next = shown[Math.max(0, Math.min(shown.length - 1, to))];
    select(next.slug);
    rows.current.get(next.slug)?.focus();
  };
  const ready = (el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth) el.classList.add("is-ready");
  };

  return (
    <div className="wd">
      <style href="zenith-website-discovery" precedence="medium">{CSS}</style>
      <div className="wd-intro">
        <div>
          <p className="wd-kicker">{t("kicker")}</p>
          <h2 className="z-serif wd-h"><span>{t("h1")}</span> <span>{t("h2")}</span></h2>
        </div>
        <div>
          <p className="wd-body">{t("body")}</p>
          <p className="wd-count">{t("count").replace("{n}", String(ORDER.length)).replace("{k}", String(INDUSTRIES.length))}</p>
        </div>
      </div>

      <div className="wd-filters" role="group" aria-label={t("filter")}>
        <button type="button" aria-pressed={filter === "all"} onClick={() => choose("all")}>{t("all")}<span>{ORDER.length}</span></button>
        {INDUSTRIES.map((c) => (
          <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => choose(c.id)}>{pick(c.name, lang)}<span>{count(c.id)}</span></button>
        ))}
      </div>

      {/* Desktop: index and preview */}
      <div className="wd-stage">
        <ul className="wd-list" aria-label={t("list")} onKeyDown={onKeys}>
          {shown.map((c) => {
            const on = c.slug === cur.slug;
            return (
              <li key={c.slug}>
                <button
                  type="button"
                  ref={(el) => { if (el) rows.current.set(c.slug, el); else rows.current.delete(c.slug); }}
                  className="wd-row"
                  tabIndex={on ? 0 : -1}
                  aria-current={on ? "true" : undefined}
                  aria-controls="wd-preview"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    warm(c);
                    window.clearTimeout(hover.current);
                    hover.current = window.setTimeout(() => select(c.slug), 70);
                  }}
                  onPointerLeave={() => window.clearTimeout(hover.current)}
                  onFocus={() => select(c.slug)}
                  onClick={() => select(c.slug)}
                >
                  <span className="z-serif wd-name">{c.name}</span>
                  <span className="wd-cat">{catName(c.category)}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="wd-preview" id="wd-preview">
          <a className="wd-frame" href={conceptHref(cur, lang)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
            {prev && (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={`u-${prev.slug}`} className="wd-img" src={sized(prev.image, PREVIEW_W)} alt="" loading="lazy" decoding="async" style={{ objectPosition: prev.focus ?? "50% 50%" }} />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={cur.slug}
              ref={ready}
              className="wd-img wd-in"
              src={sized(cur.image, PREVIEW_W)}
              alt=""
              loading="lazy"
              decoding="async"
              onLoad={(e) => e.currentTarget.classList.add("is-ready")}
              style={{ objectPosition: cur.focus ?? "50% 50%" }}
            />
          </a>
          <div className="wd-info">
            <p className="wd-cat">{catName(cur.category)}</p>
            <h3 className="z-serif wd-title">{cur.name}</h3>
            <p className="wd-line">{pick(cur.line, lang)}</p>
            <p className="wd-try"><b>{t("try")}</b>{pick(cur.feature, lang)}</p>
            <div className="wd-ctas">
              <a className="z-btn z-btn-primary" href={conceptHref(cur, lang)} target="_blank" rel="noopener">
                {t("open")} <ArrowUpRight size={16} className="wd-arrow" aria-hidden="true" />
              </a>
              <button type="button" className="z-btn z-btn-quiet" onClick={() => onBuild(cur)}>{t("build")}</button>
            </div>
            <p className="z-micro wd-note">{t("tab")}</p>
          </div>
        </div>
      </div>

      {/* Phone and tablet: a swipeable strip */}
      <p className="z-micro wd-swipe">{t("swipe")}</p>
      <div className="wd-strip" ref={strip} role="list" aria-label={t("list")}>
        {shown.map((c) => (
          <article key={c.slug} className="wd-slide" role="listitem">
            <a className="wd-sframe" href={conceptHref(c, lang)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sized(c.image, 900)} srcSet={srcSet(c.image, [600, 900, 1280])} sizes="(max-width: 1023px) min(84vw, 520px), 1px" alt="" loading="lazy" decoding="async" style={{ objectPosition: c.focus ?? "50% 50%" }} />
              <span className="wd-scap"><span className="wd-cat">{catName(c.category)}</span><span className="z-serif wd-sname">{c.name}</span></span>
            </a>
            <p className="wd-line">{pick(c.line, lang)}</p>
            <div className="wd-ctas">
              <a className="z-btn z-btn-primary z-btn-small" href={conceptHref(c, lang)} target="_blank" rel="noopener" aria-label={`${t("open")}: ${c.name}`}>
                {t("open")} <ArrowUpRight size={15} className="wd-arrow" aria-hidden="true" />
              </a>
              <button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => onBuild(c)} aria-label={`${t("build")}: ${c.name}`}>{t("build")}</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const CSS = `
.wd{padding-block:clamp(64px,8vw,128px) clamp(40px,5vw,72px)}
.wd-intro{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:20px 56px;align-items:end}
@media (max-width:1023px){.wd-intro{grid-template-columns:1fr}}
.wd-kicker{font-size:14px;font-weight:600;color:var(--z-gold-text)}
.wd-h{margin:14px 0 0;font-size:clamp(34px,4.7vw,66px);line-height:1.03;letter-spacing:-.022em;font-weight:400;color:var(--z-fg);text-wrap:balance}
.wd-h span{display:block}
.wd-body{max-width:52ch;color:var(--z-fg-2);font-size:16px;line-height:1.62}
.wd-count{margin-top:14px;font-size:14px;color:var(--z-fg-3)}
.wd-filters{margin-top:clamp(36px,4.4vw,60px);display:flex;flex-wrap:wrap;gap:2px 24px;border-bottom:1px solid var(--z-rule)}
.wd-filters button{font:inherit;font-size:14.5px;background:none;border:0;padding:10px 0 12px;color:var(--z-fg-2);cursor:pointer;white-space:nowrap;position:relative;transition:color .25s}
.wd-filters button span{font-size:11px;color:var(--z-fg-3);margin-inline-start:4px;position:relative;top:-.45em}
.wd-filters button:hover,.wd-filters button[aria-pressed=true]{color:var(--z-fg)}
.wd-filters button::after{content:"";position:absolute;inset-inline:0;bottom:-1px;height:2px;background:var(--z-gold);transform:scaleX(0);transition:transform .35s cubic-bezier(.2,.7,.1,1)}
.wd-filters button[aria-pressed=true]::after{transform:scaleX(1)}
.wd-filters button:focus-visible{outline:2px solid var(--z-focus);outline-offset:2px;border-radius:2px}
.wd-stage{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(32px,4.2vw,72px);margin-top:clamp(20px,2.4vw,32px);align-items:start}
.wd-list{list-style:none;margin:0;padding:0}
.wd-row{font:inherit;color:inherit;background:none;border:0;border-bottom:1px solid var(--z-rule);display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:baseline;gap:16px;width:100%;padding:14px 0 13px;cursor:pointer;position:relative;text-align:start}
.wd-row::after{content:"";position:absolute;inset-inline-start:0;bottom:-1px;height:1px;width:100%;background:var(--z-gold);transform:scaleX(0);transform-origin:left;transition:transform .55s cubic-bezier(.2,.7,.1,1)}
[dir=rtl] .wd-row::after{transform-origin:right}
.wd-row[aria-current=true]::after{transform:scaleX(1)}
.wd-name{font-size:clamp(20px,1.8vw,27px);line-height:1.15;color:var(--z-fg-2);transition:color .3s,transform .45s cubic-bezier(.2,.7,.1,1)}
.wd-row:hover .wd-name{color:var(--z-fg)}
.wd-row[aria-current=true] .wd-name{color:var(--z-gold-text);transform:translateX(6px)}
[dir=rtl] .wd-row[aria-current=true] .wd-name{transform:translateX(-6px)}
.wd-row:focus-visible{outline:2px solid var(--z-focus);outline-offset:4px;border-radius:2px}
.wd-cat{font-size:13px;color:var(--z-fg-3);letter-spacing:.01em}
.wd-preview{position:sticky;top:96px}
.wd-frame{display:block;position:relative;aspect-ratio:16/10;overflow:hidden;border-radius:3px;background:var(--z-surface-2)}
.wd-frame::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--z-fg) 8%,transparent);pointer-events:none}
.wd-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.wd-in{opacity:0}
.wd-in.is-ready{animation:wd-in 1.05s cubic-bezier(.2,.7,.1,1) forwards}
@keyframes wd-in{from{opacity:0;transform:scale(1.045)}to{opacity:1;transform:none}}
.wd-info{margin-top:22px}
.wd-title{margin:6px 0 0;font-size:clamp(28px,2.7vw,40px);line-height:1.05;font-weight:400;color:var(--z-fg)}
.wd-line{margin-top:10px;color:var(--z-fg-2);font-size:15.5px;line-height:1.6;max-width:58ch}
.wd-try{margin-top:8px;font-size:14px;color:var(--z-fg-3);max-width:62ch;line-height:1.55}
.wd-try b{color:var(--z-gold-text);font-weight:600;margin-inline-end:8px}
.wd-ctas{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.wd-ctas .z-btn{gap:8px}
[dir=rtl] .wd-arrow{transform:scaleX(-1)}
.wd-note{margin-top:10px}
.wd-strip,.wd-swipe{display:none}
@media (max-width:1023px){
 .wd-stage{display:none}
 .wd-filters{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:calc(clamp(20px,4vw,40px)*-1);padding-inline:clamp(20px,4vw,40px)}
 .wd-filters::-webkit-scrollbar{display:none}
 .wd-swipe{display:block;margin-top:14px}
 .wd-strip{display:grid;grid-auto-flow:column;grid-auto-columns:min(84vw,520px);gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin-top:12px;margin-inline:calc(clamp(20px,4vw,40px)*-1);padding-inline:clamp(20px,4vw,40px);scroll-padding-inline:clamp(20px,4vw,40px);scrollbar-width:none;overscroll-behavior-x:contain}
 .wd-strip::-webkit-scrollbar{display:none}
}
.wd-slide{scroll-snap-align:start;min-width:0}
.wd-sframe{display:block;position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:3px;background:var(--z-surface-2)}
.wd-sframe img{width:100%;height:100%;object-fit:cover;display:block}
.wd-sframe::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 48%,rgb(0 0 0 / .74))}
.wd-scap{position:absolute;inset:auto 18px 18px;z-index:1;color:#fff;display:grid;gap:6px}
.wd-scap .wd-cat{color:rgb(255 255 255 / .8)}
.wd-sname{font-size:clamp(26px,7vw,34px);line-height:1.04}
.wd-slide .wd-line{font-size:14.5px;margin-top:12px}
.wd-slide .wd-ctas{margin-top:12px}
@media (prefers-reduced-motion:reduce){.wd-in.is-ready{animation:none;opacity:1}.wd-row::after,.wd-name,.wd-filters button::after{transition:none}}
`;
