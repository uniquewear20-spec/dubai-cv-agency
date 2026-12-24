"use client";
// components/portfolios/Introduction.tsx — one person steps forward. The window opens from their place on the wall into
// the colour of their own website, with who they are, the idea of the site, what one like it could do, and the site's
// real opening playing beside it.

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { preview } from "@/lib/portfolios";
import { L } from "@/lib/offer/l10n";
import { onDark, purposeOf, type Person } from "@/lib/offer/people";
import { useSite } from "@/components/site/SiteShell";

const T = {
  concept: L("A fictional person. The website works.", "Une personne fictive. Le site fonctionne.", "شخصية متخيَّلة، والموقع يعمل."),
  live: L("A real client. This is his live website.", "Un vrai client. C'est son site en ligne.", "عميل حقيقي، وهذا موقعه الفعلي."),
  could: L("With one like it you could", "Avec un site comme celui-ci, vous pourriez", "بموقع مثله:"),
  open: L("Open the website", "Ouvrir le site", "افتح الموقع"), build: L("Create one like this", "Créer un site similaire", "أريد موقعاً مثله"),
  close: L("Back to everyone", "Revenir à tous", "العودة إلى الجميع"), next: L("Next: {n}", "Suivant : {n}", "التالي: {n}"), prev: L("Previous: {n}", "Précédent : {n}", "السابق: {n}"),
  look: L("Step inside {n}'s website", "Entrer dans le site de {n}", "ادخل موقع {n}"), play: L("Step inside", "Entrer", "ادخل"),
};

/** First name and family name, each on its own line. */
export function twoLines(name: string): [string, string] {
  const w = name.split(" "), first = /^(Dr|Mei)$/.test(w[0]) ? 2 : 1;
  return [w.slice(0, first).join(" "), w.slice(first).join(" ")];
}
const lower = (s: string, lang: string) => (lang === "ar" ? s : s.charAt(0).toLowerCase() + s.slice(1));

/** The opening seconds of the real website, over a still of it. */
function Recording({ p }: { p: Person }) {
  const [on, setOn] = useState(false);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={preview.desktop(p.slug)} alt="" width={1280} height={800} />
      {p.loop && (
        <video muted loop playsInline autoPlay preload="auto" aria-hidden="true" tabIndex={-1} data-on={on || undefined}
          ref={v => { if (v) { v.defaultMuted = true; v.muted = true; if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.removeAttribute("autoplay"); v.pause(); } } }} onPlaying={() => setOn(true)}>
          <source src={preview.loop(p.slug, "webm")} type="video/webm" />
          <source src={preview.loop(p.slug, "mp4")} type="video/mp4" />
        </video>
      )}
    </>
  );
}

export default function Introduction({ person, before, after, from, onGo, onClose, onInside, onBuild }: {
  person: Person | null; before?: Person; after?: Person;
  /** Where the person stood on the wall. */
  from: DOMRect | null;
  onGo: (p: Person) => void; onClose: () => void; onInside: (p: Person) => void; onBuild: (p: Person) => void;
}) {
  const { t, lang } = useSite();
  const ref = useRef<HTMLDialogElement>(null);
  const open = person !== null;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const w = window.innerWidth, h = window.innerHeight;
      d.animate(still || !from ? [{ opacity: 0 }, { opacity: 1 }] : [
        { clipPath: `inset(${Math.max(0, from.top)}px ${Math.max(0, w - from.right)}px ${Math.max(0, h - from.bottom)}px ${Math.max(0, from.left)}px)` }, { clipPath: "inset(0px 0px 0px 0px)" }],
      { duration: still ? 140 : 620, easing: "cubic-bezier(.65,0,.12,1)" });
    }
    if (!open && d.open) d.close();
    return () => { document.documentElement.style.overflow = ""; };
  }, [open, from]);
  // A new person starts at the top of the window on a phone.
  useEffect(() => { ref.current?.scrollTo({ top: 0 }); }, [person?.slug]);

  const p = person;
  return (
    <dialog ref={ref} className="it" aria-labelledby="it-name" data-dark={p && onDark(p.tone) ? "" : undefined} style={{ "--tone": p?.tone } as CSSProperties} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}
      onClose={onClose}
      onKeyDown={e => {
        const [fwd, back] = lang === "ar" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
        const to = e.key === fwd ? after : e.key === back ? before : undefined;
        if (to) { e.preventDefault(); onGo(to); }
      }}>
      <style href="zenith-introduction" precedence="medium">{CSS}</style>
      {p && (
        <>
          <div className="it-bar">
            <button type="button" className="it-close" onClick={() => ref.current?.close()}><X size={18} aria-hidden="true" />{t(T.close)}</button>
            <span className="it-move">
              {before && <button type="button" onClick={() => onGo(before)} aria-label={t(T.prev, { n: before.name })}><ChevronLeft size={20} aria-hidden="true" /></button>}
              {after && <button type="button" onClick={() => onGo(after)} aria-label={t(T.next, { n: after.name })}><ChevronRight size={20} aria-hidden="true" /></button>}
            </span>
          </div>
          <div className="it-g" key={p.slug}>
            <div className="it-who">
              <h2 id="it-name" className="z-serif" dir="ltr">{twoLines(p.name).map(x => <span key={x}>{x} </span>)}</h2>
              <p className="it-role">{p.role[lang]}</p>
              <p className="it-idea"><b>{p.idea[lang]}{/[.!?]$/.test(p.idea[lang]) ? "" : "."}</b> {p.line[lang]}</p>
              <p className="it-could"><b>{t(purposeOf(p.purpose).name)}.</b> {t(T.could)} {lower(t(p.could), lang)}</p>
              <div className="it-acts">
                <a className="it-b it-b1" href={p.url} target="_blank" rel="noopener">{t(T.open)}</a>
                <button type="button" className="it-b" onClick={() => onBuild(p)}>{t(T.build)}</button>
              </div>
              <p className="it-kind">{t(p.kind === "live" ? T.live : T.concept)}</p>
            </div>
            <div className="it-show">
              <button type="button" className="it-rec" onClick={() => onInside(p)} aria-label={t(T.look, { n: p.name })}><Recording p={p} /><span aria-hidden="true">{t(T.play)}</span></button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="it-ph" src={preview.mobile(p.slug)} alt="" width={585} height={1266} />
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}

const CSS = `
.it{--ink:#1a1410;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;overflow:hidden auto;background:var(--tone,#f5f1ea);color:var(--ink);transition:background-color .6s,color .3s}
.it[data-dark]{--ink:#f5f0e6}
.it::backdrop{background:rgba(10,9,7,.5)}
.it[open]{display:flex;flex-direction:column}
.it-bar{position:sticky;top:0;z-index:3;flex:none;display:flex;align-items:center;justify-content:space-between;height:68px;padding:0 max(20px,calc(50% - 680px))}
.it-close,.it-move button{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:44px;border:1px solid color-mix(in srgb,var(--ink) 34%,transparent);border-radius:999px;background:var(--tone);color:inherit;font:inherit;font-size:15px;cursor:pointer}
.it-close{padding:0 18px 0 14px}
.it-move{display:flex;gap:8px}
.it-move button{width:44px}
.it-close:hover,.it-move button:hover{background:var(--ink);color:var(--tone)}
[dir="rtl"] .it-move svg{transform:scaleX(-1)}
.it :is(a,button):focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.it-g{flex:1;display:grid;grid-template-columns:minmax(300px,5fr) minmax(0,8fr);gap:clamp(28px,4.4vw,80px);align-items:center;width:100%;max-width:1400px;margin:0 auto;padding:8px 20px clamp(24px,5dvh,56px)}
.it-g>*{animation:it-in .7s .1s cubic-bezier(.22,1,.36,1) both}
.it-g>.it-show{animation-delay:.18s}
@keyframes it-in{from{opacity:0;transform:translateY(18px)}}
.it h2{margin:0;font-family:var(--font-serif),Georgia,serif;font-size:clamp(42px,5.1vw,88px);line-height:.98;letter-spacing:-.025em;font-weight:400}
.it h2 span{display:block}
[dir="rtl"] .it h2,.it[dir="rtl"] h2{text-align:right}
.it-role{margin-top:14px;font-size:18px;font-weight:500}
.it-idea,.it-could{margin-top:clamp(12px,2.2dvh,22px);max-width:46ch;font-size:16px;line-height:1.55;text-wrap:pretty}
.it-idea{color:color-mix(in srgb,var(--ink) 88%,var(--tone))}
.it-idea b{font-weight:600;color:var(--ink)}
.it-could{padding-top:clamp(12px,2.2dvh,20px);border-top:1px solid color-mix(in srgb,var(--ink) 24%,transparent)}
.it-could b{font-weight:600}
.it-acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:clamp(18px,3dvh,28px)}
.it-b{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:999px;border:1px solid color-mix(in srgb,var(--ink) 50%,transparent);background:none;color:inherit;font:inherit;font-size:16px;font-weight:600;text-decoration:none;cursor:pointer;transition:background-color .2s,color .2s}
.it-b1,.it-b:hover{background:var(--ink);color:var(--tone);border-color:var(--ink)}
.it-b1:hover{background:color-mix(in srgb,var(--ink) 84%,var(--tone))}
.it-kind{margin-top:14px;font-size:14px;line-height:1.5;color:color-mix(in srgb,var(--ink) 80%,var(--tone))}
.it-show{position:relative;width:min(100%,calc((100dvh - 190px) * 1.6));margin-inline-end:auto;padding-bottom:3%;padding-inline-end:8.5%}
.it-rec{position:relative;display:block;width:100%;aspect-ratio:16/10;padding:0;border:0;border-radius:6px;overflow:hidden;background:var(--tone);box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 16%,transparent),0 30px 70px -30px rgba(0,0,0,.5);cursor:pointer}
.it-rec :is(img,video){position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}
.it-rec video{opacity:0;transition:opacity .5s}
.it-rec video[data-on]{opacity:1}
.it-rec>span{position:absolute;left:50%;top:50%;padding:13px 24px;border-radius:999px;background:rgba(10,9,7,.8);color:#fff;font-size:15.5px;font-weight:600;opacity:0;transform:translate(-50%,-30%);transition:opacity .25s,transform .4s cubic-bezier(.22,1,.36,1)}
.it-rec:hover>span,.it-rec:focus-visible>span{opacity:1;transform:translate(-50%,-50%)}
.it-ph{position:absolute;bottom:0;inset-inline-end:0;width:19%;height:auto;border-radius:clamp(8px,1.1vw,16px);box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 22%,transparent),0 24px 50px -18px rgba(0,0,0,.6);pointer-events:none}
@media (max-width:859px){
.it-g{grid-template-columns:minmax(0,1fr);gap:20px;align-content:start;padding:0 20px 110px}
.it-show{order:-1;width:100%;padding:0}
.it-ph{display:none}
.it h2{font-size:clamp(40px,12vw,64px)}
.it-rec>span{opacity:1;transform:none;left:auto;top:auto;inset-inline-end:12px;bottom:12px;padding:10px 18px;font-size:14.5px}
.it-rec:hover>span{transform:none}
.it-acts{position:fixed;inset:auto 0 0;z-index:3;margin:0;padding:12px 20px calc(12px + env(safe-area-inset-bottom));background:var(--tone);border-top:1px solid color-mix(in srgb,var(--ink) 20%,transparent);flex-wrap:nowrap}
.it-b{flex:1;padding:0 12px;font-size:15px}
.it-g>*{animation-name:it-fade}
}
@keyframes it-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.it,.it *{animation:none!important;transition:none!important}}
`;
