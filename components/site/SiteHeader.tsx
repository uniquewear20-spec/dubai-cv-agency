"use client";
// components/site/SiteHeader.tsx — the header of every page. Its links come from lib/offer/nav.ts.
// From 1080px the groups open as panels (click, or point with a mouse); below that one sheet lists
// every service under its group. Language and theme stay one tap away at every width.

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { MORE, NAV, START, type NavGroup, type NavLink } from "@/lib/offer/nav";
import { CONTACT_EMAIL, LANGS, pick, waLink, type L10n, type Lang } from "@/lib/site";

const T: Record<string, L10n> = {
  cta: { en: "Get started", fr: "Commencer", ar: "ابدأ الآن" },
  menu: { en: "Menu", fr: "Menu", ar: "القائمة" },
  close: { en: "Close menu", fr: "Fermer le menu", ar: "إغلاق القائمة" },
  language: { en: "Language", fr: "Langue", ar: "اللغة" },
  toLight: { en: "Switch to light theme", fr: "Passer au thème clair", ar: "التبديل إلى الوضع الفاتح" },
  toDark: { en: "Switch to dark theme", fr: "Passer au thème sombre", ar: "التبديل إلى الوضع الداكن" },
  main: { en: "Main", fr: "Principale", ar: "الرئيسية" },
  home: { en: "Zenith Dubai, home page", fr: "Zenith Dubai, page d'accueil", ar: "Zenith Dubai، الصفحة الرئيسية" },
  whatsapp: { en: "WhatsApp us", fr: "Écrire sur WhatsApp", ar: "راسلنا عبر واتساب" },
  start: { en: "What do you need?", fr: "De quoi avez-vous besoin ?", ar: "ماذا تحتاج؟" },
  more: { en: "More", fr: "Plus", ar: "المزيد" },
};
const t = (k: string, l: Lang) => pick(T[k], l);
/** The page a link belongs to, without its section. */
const page = (href: string) => href.split("#")[0];

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="hd-lang" role="group" aria-label={t("language", lang)}>
      {LANGS.map(l => (
        <button key={l.code} type="button" lang={l.code} aria-pressed={lang === l.code} aria-label={`${l.label} ${l.name}`} onClick={() => setLang(l.code)}>
          {l.label}
        </button>
      ))}
    </div>
  );
}

function PanelLink({ link, lang, current, onGo }: { link: NavLink; lang: Lang; current?: string; onGo: () => void }) {
  return (
    <a href={link.href} aria-current={current === link.href ? "page" : undefined} onClick={onGo}>
      <span className="hd-pl-name">{pick(link.name, lang)}{link.tag && <span className="hd-tag">{pick(link.tag, lang)}</span>}</span>
      {link.line && <span className="hd-pl-line">{pick(link.line, lang)}</span>}
    </a>
  );
}

/** A button with its panel. Opens on click everywhere, and on hover with a mouse. */
function Panel({ label, links, foot, lang, current, active, variant, open, setOpen }: {
  label: string; links: NavLink[]; foot?: NavLink; lang: Lang; current?: string; active?: boolean; variant?: "cta"; open: boolean; setOpen: (o: boolean) => void;
}) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const leave = useRef(0);
  const byHover = useRef(false);

  const hover = (inside: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || variant === "cta") return;
    window.clearTimeout(leave.current);
    if (inside) { byHover.current = true; setOpen(true); }
    else leave.current = window.setTimeout(() => setOpen(false), 160);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const items = [...(box.current?.querySelectorAll<HTMLElement>(".hd-panel a") ?? [])];
    if (e.key === "Escape" && open) { e.stopPropagation(); setOpen(false); button.current?.focus(); }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    if (!open) { setOpen(true); requestAnimationFrame(() => box.current?.querySelector<HTMLElement>(".hd-panel a")?.focus()); return; }
    const i = items.indexOf(document.activeElement as HTMLElement);
    items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
  };

  return (
    <div
      className="hd-group" ref={box} data-variant={variant} onKeyDown={onKey} onPointerEnter={hover(true)} onPointerLeave={hover(false)}
      onBlur={e => { if (!box.current?.contains(e.relatedTarget as Node | null) && e.relatedTarget) setOpen(false); }}
    >
      <button
        ref={button} type="button" aria-expanded={open} aria-controls={id} data-active={active || undefined}
        className={variant === "cta" ? "z-btn z-btn-primary z-btn-small hd-cta" : "hd-top"}
        onClick={() => { if (byHover.current && open) { byHover.current = false; return; } setOpen(!open); }}
      >
        {label}<ChevronDown size={14} strokeWidth={2} aria-hidden="true" className="hd-chev" />
      </button>
      <div className="hd-panel" id={id} hidden={!open}>
        {links.map(l => <PanelLink key={l.href} link={l} lang={lang} current={current} onGo={() => setOpen(false)} />)}
        {foot && <a className="hd-all" href={foot.href} aria-current={current === foot.href ? "page" : undefined} onClick={() => setOpen(false)}>{pick(foot.name, lang)}</a>}
      </div>
    </div>
  );
}

const footOf = (g: NavGroup): NavLink | undefined => (g.href && g.all ? { href: g.href, name: g.all } : undefined);

export default function SiteHeader({
  lang, setLang, dark, toggleTheme, current, cta,
}: {
  lang: Lang; setLang: (l: Lang) => void; dark: boolean; toggleTheme: () => void;
  /** Kept for pages that still pass it; every link is now a full address. */
  onHome?: boolean;
  /** The path of the page being shown, marked as the current page in the navigation. */
  current?: string;
  /** The page's own main action; "Get started" with its five choices when left out. */
  cta?: { href: string; label: string };
}) {
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState<string | null>(null);
  const bar = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const at = current ? page(current) : "";
  const inGroup = (g: NavGroup) => !!at && (g.href === at || !!g.links?.some(l => page(l.href) === at));

  // A click anywhere else closes an open panel.
  useEffect(() => {
    if (!panel) return;
    const away = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setPanel(null); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [panel]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheetRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); buttonRef.current?.focus(); }
      if (e.key === "Tab" && sheetRef.current) {
        const f = [buttonRef.current!, ...sheetRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])")];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    const onResize = () => { if (window.innerWidth >= 1080) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [open]);

  const go = () => setOpen(false);
  const theme = (
    <button type="button" className="hd-icon hd-theme" onClick={toggleTheme} aria-label={dark ? t("toLight", lang) : t("toDark", lang)}>
      {dark ? <Sun size={17} strokeWidth={1.75} /> : <Moon size={17} strokeWidth={1.75} />}
    </button>
  );
  return (
    <header className="hd" ref={bar}>
      <style href="zenith-header" precedence="medium">{CSS}</style>
      <div className="z-wrap z-wrap-wide hd-row">
        <Link href="/" className="hd-logo" aria-label={t("home", lang)} aria-current={at === "/" ? "page" : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-330.webp" alt="" width={96} height={54} />
        </Link>
        <nav className="hd-nav" aria-label={t("main", lang)}>
          {NAV.map(g => g.links ? (
            <Panel
              key={g.id} label={pick(g.name, lang)} links={g.links} foot={footOf(g)} lang={lang} current={at} active={inGroup(g)}
              open={panel === g.id} setOpen={o => setPanel(p => (o ? g.id : p === g.id ? null : p))}
            />
          ) : (
            <a key={g.id} href={g.href} className="hd-top" data-active={inGroup(g) || undefined} aria-current={at === g.href ? "page" : undefined}>{pick(g.name, lang)}</a>
          ))}
        </nav>
        <div className="hd-tools">
          <LangSwitch lang={lang} setLang={setLang} />
          {theme}
          {cta
            ? <a href={cta.href} className="z-btn z-btn-primary z-btn-small hd-cta">{cta.label}</a>
            : <Panel label={t("cta", lang)} links={START} lang={lang} variant="cta" open={panel === "start"} setOpen={o => setPanel(p => (o ? "start" : p === "start" ? null : p))} />}
          <button
            ref={buttonRef} type="button" className="hd-icon hd-menu" aria-expanded={open} aria-controls="hd-sheet"
            aria-label={open ? t("close", lang) : t("menu", lang)} onClick={() => { setPanel(null); setOpen(o => !o); }}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="hd-sheet" id="hd-sheet" ref={sheetRef} role="dialog" aria-modal="true" aria-label={t("menu", lang)}>
          <nav aria-label={t("main", lang)}>
            {NAV.filter(g => g.links).map(g => (
              <section key={g.id} aria-labelledby={`hd-s-${g.id}`}>
                <h2 id={`hd-s-${g.id}`} className="z-serif">{pick(g.name, lang)}</h2>
                {[...g.links!, ...(footOf(g) ? [footOf(g)!] : [])].map(l => (
                  <a key={l.href} href={l.href} aria-current={at === l.href ? "page" : undefined} onClick={go}>
                    {pick(l.name, lang)}{l.tag && <span className="hd-tag">{pick(l.tag, lang)}</span>}
                  </a>
                ))}
              </section>
            ))}
            <section aria-labelledby="hd-s-more">
              <h2 id="hd-s-more" className="z-serif">{t("more", lang)}</h2>
              {[...NAV.filter(g => !g.links).map(g => ({ href: g.href!, name: g.name })), ...MORE].map(l => (
                <a key={l.href} href={l.href} aria-current={at === l.href ? "page" : undefined} onClick={go}>{pick(l.name, lang)}</a>
              ))}
            </section>
          </nav>
          <div className="hd-sheet-tools">
            {cta && <a href={cta.href} className="z-btn z-btn-primary z-btn-block" onClick={go}>{cta.label}</a>}
            <a href={waLink("Hello Zenith Dubai CV. I have a question.")} target="_blank" rel="noopener noreferrer" className={`z-btn z-btn-block ${cta ? "z-btn-quiet" : "z-btn-primary"}`}>{t("whatsapp", lang)}</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="z-link hd-mail" dir="ltr">{CONTACT_EMAIL}</a>
            <div className="hd-sheet-row"><LangSwitch lang={lang} setLang={setLang} />{theme}</div>
          </div>
        </div>
      )}
    </header>
  );
}

const CSS = `
/* On every page: a button as wide as its column may take two lines, so that long names in French fit. */
.zs .z-btn-block{white-space:normal;text-align:center;text-wrap:balance}
.hd{position:sticky;top:0;z-index:60;background:color-mix(in srgb,var(--z-bg) 90%,transparent);backdrop-filter:saturate(1.4) blur(18px);-webkit-backdrop-filter:saturate(1.4) blur(18px);border-bottom:1px solid var(--z-rule)}
.hd-row{display:flex;align-items:center;gap:20px;height:68px}
.hd-logo{display:flex;align-items:center;flex:none}
.hd-logo img{width:92px;height:auto;display:block;border-radius:6px}
html[data-theme="light"] .hd-logo img{filter:brightness(0) saturate(0)}
.hd-nav{display:flex;align-items:center;gap:clamp(2px,.8vw,12px);margin-inline-start:clamp(8px,2vw,32px)}
.hd-top{display:inline-flex;align-items:center;gap:5px;min-height:44px;padding:0 11px;border:0;border-radius:10px;background:none;font:inherit;font-size:14.5px;font-weight:500;color:var(--z-fg-2);text-decoration:none;white-space:nowrap;cursor:pointer;transition:color .2s}
.hd-top:hover,.hd-top[aria-expanded="true"],.hd-top[data-active]{color:var(--z-fg)}
.hd-top[data-active]{text-decoration:underline;text-decoration-color:var(--z-gold);text-decoration-thickness:1px;text-underline-offset:9px}
.hd-chev{transition:transform .2s;opacity:.75}
[aria-expanded="true"]>.hd-chev{transform:rotate(180deg)}
.hd-group{position:relative}
.hd-panel{position:absolute;top:calc(100% + 11px);inset-inline-start:-6px;width:332px;padding:10px;border:1px solid var(--z-rule-strong);border-radius:16px;background:var(--z-surface);box-shadow:var(--z-shadow);display:grid;gap:2px}
.hd-panel[hidden]{display:none}
.hd-panel::before{content:"";position:absolute;inset-inline:0;top:-13px;height:13px}
.hd-group[data-variant="cta"] .hd-panel{inset-inline:auto 0}
.hd-panel a{display:grid;gap:1px;padding:10px 12px;border-radius:10px;text-decoration:none;color:var(--z-fg)}
.hd-panel a:hover,.hd-panel a:focus-visible{background:var(--z-surface-2)}
.hd-panel a[aria-current="page"] .hd-pl-name{color:var(--z-gold-text)}
.hd-pl-name{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;line-height:1.45}
.hd-pl-line{font-size:13.5px;line-height:1.45;color:var(--z-fg-2)}
.hd-tag{flex:none;padding:0 8px;border-radius:999px;font-size:12px;line-height:20px;font-weight:500;color:var(--z-gold-text);border:1px solid color-mix(in srgb,var(--z-gold) 50%,transparent)}
.hd-panel .hd-all{margin-top:6px;padding:12px;border-top:1px solid var(--z-rule);border-radius:0 0 10px 10px;font-size:14px;font-weight:500;color:var(--z-gold-text)}
.hd-tools{display:flex;align-items:center;gap:10px;margin-inline-start:auto}
.hd-lang{display:flex;padding:3px;border:1px solid var(--z-rule-strong);border-radius:999px}
.hd-lang button{min-width:36px;height:32px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:var(--z-fg-2);font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.hd-lang button[aria-pressed="true"]{background:var(--z-fg);color:var(--z-bg)}
.hd-lang button[lang="ar"]{font-family:var(--font-arabic),Tahoma,sans-serif;font-size:15px}
.hd-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid var(--z-rule-strong);background:transparent;color:var(--z-fg);cursor:pointer;flex:none}
.hd-icon:hover{border-color:var(--z-gold)}
.hd-cta{gap:7px}
.hd-menu{display:none}
@media (max-width:1079px){
  .hd-nav{display:none}
  .hd-menu{display:grid}
}
.hd-sheet .hd-theme{display:none}
@media (max-width:559px){
  .hd-tools>.hd-lang{display:none}
  .hd-row{gap:12px}
}
@media (max-width:419px){
  /* On a small phone the bar holds the logo, one button and the menu. The theme switch moves into the menu. */
  .hd-tools>.hd-theme{display:none}
  .hd-sheet .hd-theme{display:grid}
}
@media (max-width:339px){
  .hd-row{gap:8px}
  .hd-tools{gap:6px}
  .hd-tools>a.hd-cta{display:none}
}
.hd-sheet{position:fixed;top:69px;left:0;right:0;bottom:auto;height:calc(100dvh - 69px);z-index:59;overflow-y:auto;overscroll-behavior:contain;background:var(--z-bg);padding:22px clamp(20px,6vw,48px) 40px}
.hd-sheet nav{display:grid;gap:26px}
.hd-sheet h2{font-size:23px;line-height:1.25;font-weight:500;margin-bottom:6px;color:var(--z-fg)}
[dir="rtl"] .hd-sheet h2{font-family:var(--font-arabic-serif),serif;font-weight:700}
.hd-sheet nav a{display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 0;border-top:1px solid var(--z-rule);font-size:16.5px;color:var(--z-fg-2);text-decoration:none}
.hd-sheet nav a[aria-current="page"]{color:var(--z-gold-text)}
.hd-sheet-tools{display:grid;gap:12px;margin-top:30px;max-width:420px}
.hd-sheet-row{display:flex;align-items:center;gap:10px;margin-top:6px}
.hd-mail{justify-self:start;font-size:15px;padding:6px 0}
@media (min-width:700px){.hd-sheet nav{grid-template-columns:1fr 1fr;column-gap:48px}}
@media (prefers-reduced-motion:reduce){.hd-chev{transition:none}}
`;
