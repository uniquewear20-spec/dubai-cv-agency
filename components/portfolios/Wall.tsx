"use client";
// components/portfolios/Wall.tsx — everyone at once. Thirty-one people stand side by side, each in the first screen of
// their own website on a phone. Point at one and the headline introduces them; choose one and they step forward. The
// last place on the wall is empty: it is the visitor's.

import { useState } from "react";
import { flushSync } from "react-dom";
import { preview } from "@/lib/portfolios";
import { L } from "@/lib/offer/l10n";
import { PEOPLE, PURPOSES, type Person, type PurposeId } from "@/lib/offer/people";
import { PORTFOLIO_FROM } from "@/lib/offer/services";
import { useSite } from "@/components/site/SiteShell";
import { twoLines } from "./Introduction";

const T = {
  page: L("Personal portfolio websites", "Sites portfolio personnels", "مواقع تعريفية شخصية"),
  you: L("Let us introduce you.", "Laissez-nous vous présenter.", "دعنا نقدّمك."),
  who: L("Let us introduce ", "Laissez-nous vous présenter ", "دعنا نقدّم لك "),
  body: L("{n} personal portfolio websites, each designed around one person: who they are, how they work and what they want next.", "{n} sites portfolio, chacun conçu autour d'une personne : qui elle est, sa façon de travailler et ce qu'elle cherche.", "{n} موقعاً تعريفياً، كل منها مصمَّم حول شخص واحد: من هو وكيف يعمل وما الذي يريده بعد ذلك."),
  hint: L("Choose someone to meet them. One is a real client; the others are fictional, with websites that work.", "Choisissez quelqu'un pour faire sa connaissance. L'un est un vrai client ; les autres sont fictifs, avec des sites qui fonctionnent.", "اختر شخصاً لتتعرّف عليه. أحدهم عميل حقيقي، والآخرون متخيَّلون ومواقعهم تعمل."),
  from: L("Yours starts from {p}.", "Le vôtre dès {p}.", "وموقعك ابتداءً من {p}."), real: L("Real client", "Vrai client", "عميل حقيقي"),
  show: L("Show portfolios made to", "Montrer les portfolios faits pour", "أظهر المواقع المصمَّمة من أجل"), all: L("Everyone", "Tout le monde", "الجميع"),
  meet: L("Meet {n}, {r}", "Rencontrer {n}, {r}", "تعرّف على {n}، {r}"),
  and: L("And you.", "Et vous.", "وأنت."), place: L("This place is free.", "Cette place est libre.", "هذا المكان لك."),
};

export default function Wall({ filter, setFilter, onMeet }: { filter: PurposeId | "all"; setFilter: (f: PurposeId | "all") => void; onMeet: (p: Person, from: DOMRect) => void }) {
  const { t, lang, price } = useSite();
  const [near, setNear] = useState<Person | null>(null);
  const fits = (p: Person) => filter === "all" || p.purpose === filter;
  // Those the visitor asked for come to the front; the browser moves everyone to their new place.
  const people = filter === "all" ? PEOPLE : [...PEOPLE.filter(fits), ...PEOPLE.filter(p => !fits(p))];
  const choose = (f: PurposeId | "all") => {
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setFilter(f);
    document.startViewTransition(() => flushSync(() => setFilter(f)));
  };
  return (
    <section className="zs-paper pw" aria-labelledby="pw-h">
      <style href="zenith-wall" precedence="medium">{CSS}</style>
      <div className="z-wrap z-wrap-wide">
        <h1 id="pw-h" className="z-serif"><span className="z-sr">{t(T.page)}. {t(T.you)}</span><span aria-hidden="true">{near ? <>{t(T.who)}<bdi key={near.slug}>{near.name}.</bdi></> : t(T.you)}</span></h1>
        <div className="pw-sub">
          <p>{t(T.body, { n: PEOPLE.length })} <span>{t(T.hint)}</span> <b>{t(T.from, { p: price(PORTFOLIO_FROM) })}</b></p>
        </div>
        <div className="pw-f" role="group" aria-label={t(T.show)}>
          <button type="button" aria-pressed={filter === "all"} onClick={() => choose("all")}>{t(T.all)}<sup>{PEOPLE.length}</sup></button>
          {PURPOSES.map(x => <button key={x.id} type="button" aria-pressed={filter === x.id} onClick={() => choose(filter === x.id ? "all" : x.id)}>{t(x.name)}<sup>{PEOPLE.filter(p => p.purpose === x.id).length}</sup></button>)}
        </div>
      </div>
      <ul className="pw-w" onPointerLeave={() => setNear(null)} data-filter={filter !== "all" || undefined}>
        {people.map((p, i) => {
          const [a, b] = twoLines(p.name), off = !fits(p);
          return (
            <li key={p.slug} data-off={off || undefined} style={{ viewTransitionName: `pw-${p.slug}` }}>
              <a href={p.url} tabIndex={off ? -1 : undefined} aria-hidden={off || undefined} aria-label={t(T.meet, { n: p.name, r: p.role[lang] })}
                onPointerEnter={e => { if (e.pointerType === "mouse") setNear(off ? null : p); }} onFocus={() => setNear(p)} onBlur={() => setNear(null)}
                onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); onMeet(p, e.currentTarget.querySelector("img")!.getBoundingClientRect()); }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview.small(p.slug)} alt="" width={320} height={693} loading={i < 22 ? "eager" : "lazy"} decoding="async" draggable={false} style={{ backgroundColor: p.tone }} />
                <span><bdi>{a}</bdi><b dir="ltr">{b}</b>{p.kind === "live" && <em>{t(T.real)}</em>}</span>
              </a>
            </li>);
        })}
        <li className="pw-you"><a href="#request"><span><b className="z-serif">{t(T.and)}</b><small>{t(T.place)}</small></span></a></li>
      </ul>
    </section>
  );
}

const CSS = `
.pw{padding:clamp(26px,4.6svh,56px) 0 clamp(56px,7vw,104px);overflow:clip}
.pw h1{font-size:clamp(42px,5.1vw,94px);line-height:1.06;letter-spacing:-.028em;font-weight:400;color:var(--z-fg);white-space:nowrap}
.pw h1 .z-sr{white-space:normal}
[lang="fr"] .pw h1{font-size:clamp(36px,4.05vw,74px)}
[dir="rtl"] .pw h1{font-size:clamp(38px,4.4vw,80px);line-height:1.4;letter-spacing:0;font-weight:600}
.pw h1 bdi{display:inline-block;font-family:var(--font-serif),Georgia,serif;color:var(--z-gold-text);animation:pw-n .45s cubic-bezier(.22,1,.36,1)}
@keyframes pw-n{from{opacity:0;transform:translateY(.18em)}}
.pw-sub{margin-top:clamp(6px,1.2svh,14px)}
.pw-sub p{max-width:118ch;font-size:16px;line-height:1.55;color:var(--z-fg);text-wrap:pretty}
.pw-sub p span{color:var(--z-fg-2)}
.pw-sub p b{font-weight:500;color:var(--z-gold-text);white-space:nowrap}
.pw-f{display:flex;gap:0 clamp(16px,2.2vw,34px);margin:clamp(10px,2svh,22px) 0 clamp(10px,1.8svh,18px);overflow-x:auto;white-space:nowrap;scrollbar-width:none}
.pw-f::-webkit-scrollbar{display:none}
.pw-f button{position:relative;flex:none;padding:9px 0 12px;border:0;background:none;color:var(--z-fg-2);font:inherit;font-size:15.5px;line-height:1.3;cursor:pointer}
.pw-f sup{margin-inline-start:3px;font-size:11px;line-height:0;color:var(--z-fg-3)}
.pw-f button::after{content:"";position:absolute;inset:auto 0 5px;height:2px;background:var(--z-gold);transform:scaleX(0);transition:transform .4s cubic-bezier(.22,1,.36,1)}
.pw-f button:hover,.pw-f button[aria-pressed="true"]{color:var(--z-fg)}
.pw-f button[aria-pressed="true"]::after{transform:none}
.pw-f button:focus-visible{outline:2px solid var(--z-focus);outline-offset:-2px}
.pw-w{list-style:none;margin:0;padding:0 clamp(12px,1.7vw,32px) 28px;display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:16px clamp(6px,.72vw,14px)}
.pw-w a{display:block;color:var(--z-fg);text-decoration:none;-webkit-tap-highlight-color:transparent}
.pw-w img{display:block;width:100%;height:auto;aspect-ratio:320/693;object-fit:cover;border-radius:3px;transition:transform .5s cubic-bezier(.22,1,.36,1),box-shadow .5s,opacity .3s}
.pw-w a>span{display:block;padding-top:9px;font-size:13.5px;line-height:1.3;color:var(--z-fg-2);transition:color .2s}
[dir="rtl"] .pw-w a>span{text-align:right}
.pw-w b{display:block;font-weight:600;color:var(--z-fg)}
[dir="rtl"] .pw-w b{text-align:right}
.pw-w em{display:block;font-style:normal;font-size:12.5px;font-weight:500;color:var(--z-gold-text)}
.pw-w li{transition:opacity .4s,filter .4s}
.pw-w li[data-off]{opacity:.13;filter:grayscale(1);pointer-events:none}
@media (hover:hover){.pw-w:hover li:not([data-off]):not(:hover) img{opacity:.62}.pw-w li:hover img{transform:translateY(-8px) scale(1.05);box-shadow:0 26px 40px -22px rgba(26,20,16,.6)}}
.pw-w a:focus-visible{outline:none}
.pw-w a:focus-visible img{outline:3px solid var(--z-focus);outline-offset:3px}
.pw-you{grid-column:span 2}
.pw-w .pw-you a{height:100%;padding-bottom:44px}
.pw-w .pw-you a>span{display:grid;align-content:end;height:100%;padding:18px;border:1px solid var(--z-gold-text);border-radius:3px;transition:background .3s}
.pw-w .pw-you a:hover>span,.pw-w .pw-you a:focus-visible>span{background:color-mix(in srgb,var(--z-gold) 20%,transparent)}
.pw-w .pw-you b{font-size:clamp(30px,3.2vw,54px);font-weight:400;line-height:1.1;letter-spacing:-.02em}
.pw-w .pw-you small{margin-top:4px;font-size:14.5px;color:var(--z-fg-2)}
@media (min-width:1100px){.pw-w li:is(:nth-child(22n+2),:nth-child(22n+4),:nth-child(22n+6),:nth-child(22n+8),:nth-child(22n+10),:nth-child(22n+13),:nth-child(22n+15),:nth-child(22n+17),:nth-child(22n+19),:nth-child(22n+21)){translate:0 26px}}
@media (max-width:1099px){.pw-w{grid-template-columns:repeat(8,minmax(0,1fr))}.pw-you{grid-column:span 1}.pw-w .pw-you a>span{padding:10px}.pw-w .pw-you b{font-size:26px}.pw-w .pw-you small{font-size:13px}}
@media (max-width:759px){
.pw h1,[lang="fr"] .pw h1,[dir="rtl"] .pw h1{font-size:clamp(38px,11vw,56px);white-space:normal;text-wrap:balance}
.pw-w{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 10px;padding-inline:20px}
.pw-you{grid-column:span 2}.pw-w .pw-you b{font-size:40px}.pw-w .pw-you a>span{padding:18px}
.pw-w[data-filter] li[data-off]{display:none}
.pw-w[data-filter] .pw-you{grid-column:auto/-1;min-height:150px}
}
@media (prefers-reduced-motion:reduce){.pw *{animation:none!important;transition:none!important}}
`;
