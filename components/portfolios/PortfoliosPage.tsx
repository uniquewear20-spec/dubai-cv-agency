"use client";
// components/portfolios/PortfoliosPage.tsx — /portfolios/: everyone on the wall, what a portfolio can do for the person
// it is about, what the customer receives, and the request. /portfolios/#kofi-mensah opens that person.

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { faqs } from "@/lib/offer/faq";
import { L } from "@/lib/offer/l10n";
import { PEOPLE, PURPOSES, type Person, type PurposeId } from "@/lib/offer/people";
import { INFO, PORTFOLIO_FROM } from "@/lib/offer/services";
import RequestForm from "@/components/site/RequestForm";
import SiteShell, { useSite } from "@/components/site/SiteShell";
import Viewer from "@/components/site/Viewer";
import { FaqList, Price, Section, Spec } from "@/components/site/parts";
import Introduction from "./Introduction";
import Wall from "./Wall";

const START = L("Create my portfolio", "Créer mon portfolio", "أنشئ موقعي");
const T = {
  doH: L("What should yours do for you?", "Que doit faire le vôtre ?", "ماذا تريد من موقعك؟"),
  getH: L("Yours, designed around you", "Le vôtre, conçu autour de vous", "موقعك، مصمَّم حولك"),
  name: L("Personal portfolio website", "Site portfolio personnel", "موقع تعريفي شخصي"),
  screens: L("Screens", "Écrans", "الشاشات"), screensV: L("Computer, tablet and phone", "Ordinateur, tablette et téléphone", "الحاسوب واللوحي والهاتف"),
  lang: L("Language", "Langue", "اللغة"), langV: L("English, French or Arabic", "Français, anglais ou arabe", "العربية أو الإنجليزية أو الفرنسية"),
  first: L("First version", "Première version", "النسخة الأولى"), firstV: L("On a date we agree after your brief", "À une date fixée après votre brief", "في موعد نتفق عليه بعد معلوماتك"),
  changes: L("Changes", "Modifications", "التعديلات"), changesV: L("30 days after delivery", "30 jours après la livraison", "30 يوماً بعد التسليم"),
  refund: L("Refund", "Remboursement", "الاسترداد"), refundV: L("In full within 7 days", "Intégral sous 7 jours", "كاملاً خلال 7 أيام"),
  buy: L("Buy it now", "L'acheter maintenant", "اشترِه الآن"),
  how: L("You send your experience, your work and the example you like. We design the website and show it to you, and you ask for changes until it feels like you.", "Vous envoyez votre parcours, vos réalisations et l'exemple qui vous plaît. Nous concevons le site, vous le montrons, et vous demandez des changements jusqu'à ce qu'il vous ressemble.", "ترسل خبرتك وأعمالك والمثال الذي أعجبك. نصمّم الموقع ونعرضه عليك، وتطلب التعديلات حتى يشبهك."),
  not: L("For a company, you need a different kind of website.", "Pour une entreprise, il faut un autre type de site.", "أما الشركة فتحتاج نوعاً آخر من المواقع."), biz: L("See business websites", "Voir les sites d'entreprise", "اطّلع على مواقع الأعمال"),
  suite: L("The Executive Career Suite includes one.", "La Suite Carrière Exécutive en comprend un.", "الباقة التنفيذية تتضمن موقعاً."), suiteL: L("See the package", "Voir la formule", "اطّلع على الباقة"),
  askH: L("Tell us about you", "Parlez-nous de vous", "حدّثنا عنك"),
  askI: L("We answer with an idea for your website and the next step. Nothing is charged by sending this.", "Nous répondons avec une idée pour votre site et la suite. Cet envoi ne vous engage à rien.", "نردّ بفكرة لموقعك والخطوة التالية. لا يُخصم شيء عند الإرسال."),
  role: L("What do you do?", "Quel est votre métier ?", "ما عملك؟"), goal: L("What should it do for you?", "Que doit-il faire pour vous ?", "ماذا تريد منه؟"), like: L("One you like", "Celui qui vous plaît", "موقع أعجبك"),
  none: L("Not sure yet", "Pas encore décidé", "لم أقرر بعد"), link: L("LinkedIn or current website (optional)", "LinkedIn ou site actuel (facultatif)", "لينكدإن أو موقعك الحالي (اختياري)"),
  more: L("Anything we should know? (optional)", "Autre chose à savoir ? (facultatif)", "هل من شيء آخر؟ (اختياري)"), send: L("Send my request", "Envoyer ma demande", "أرسل طلبي"),
  q: L("Questions", "Questions", "أسئلة"),
};

const bySlug = (hash: string) => PEOPLE.find(p => p.slug === hash.replace("#", "")) ?? null;

function Body() {
  const { t, lang, buy } = useSite();
  const [filter, setFilter] = useState<PurposeId | "all">("all");
  const [met, setMet] = useState<Person | null>(null);
  const [from, setFrom] = useState<DOMRect | null>(null);
  const [inside, setInside] = useState<Person | null>(null);
  const [like, setLike] = useState<Person | null>(null);

  const meet = useCallback((p: Person, at: DOMRect | null = null) => { setFrom(at); setMet(p); window.history.replaceState(null, "", `#${p.slug}`); }, []);
  // A link to one person, from the home page or shared by someone.
  useEffect(() => {
    const read = () => { const p = bySlug(window.location.hash); if (p) { setFrom(null); setMet(p); } };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const close = () => { setMet(null); if (bySlug(window.location.hash)) window.history.replaceState(null, "", window.location.pathname); };
  const build = (p: Person) => {
    setLike(p); setInside(null); setMet(null);
    window.history.replaceState(null, "", "#request");
    window.setTimeout(() => document.getElementById("request")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }), 60);
  };

  const list = filter === "all" || (met && met.purpose !== filter) ? PEOPLE : PEOPLE.filter(p => p.purpose === filter);
  const at = met ? list.indexOf(met) : -1;
  const step = (p: Person, by: number) => PEOPLE[(PEOPLE.indexOf(p) + by + PEOPLE.length) % PEOPLE.length];

  return (
    <>
      <style href="zenith-portfolios" precedence="medium">{CSS}</style>
      <Wall filter={filter} setFilter={setFilter} onMeet={meet} />

      <Section id="purpose" title={t(T.doH)}>
        <ul className="pd">
          {PURPOSES.map(x => (
            <li key={x.id}>
              <h3 className="z-serif">{t(x.name)}</h3>
              <p>{t(x.text)}</p>
              <ul>{PEOPLE.filter(p => p.purpose === x.id).map(p => <li key={p.slug}><button type="button" onClick={() => meet(p)}><b dir="ltr">{p.name}</b> <span>{p.role[lang]}</span></button></li>)}</ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="receive" title={t(T.getH)} tone="paper">
        <div className="pg">
          <div>
            <p className="pg-how z-serif">{t(T.how)}</p>
            <p className="z-body">{t(T.suite)} <Link className="z-link" href="/pricing/executive-career-suite/">{t(T.suiteL)}</Link></p>
            <p className="z-body">{t(T.not)} <Link className="z-link" href="/websites/">{t(T.biz)}</Link></p>
          </div>
          <Spec name={t(T.name)} price={<Price aed={PORTFOLIO_FROM} />} rows={[[t(T.screens), t(T.screensV)], [t(T.lang), t(T.langV)], [t(T.first), t(T.firstV)], [t(T.changes), t(T.changesV)], [t(T.refund), t(T.refundV)]]}>
            <button type="button" className="z-btn z-btn-primary z-btn-block" onClick={() => buy({ items: [INFO.branding.id] })}>{t(T.buy)}</button>
          </Spec>
        </div>
      </Section>

      <Section id="request" title={t(T.askH)} intro={t(T.askI)}>
        <RequestForm key={like?.slug ?? "none"} subject={`Personal portfolio website${like ? ` (like ${like.name}, ${like.role.en})` : ""}`} action={T.send} fields={[
          { id: "role", label: T.role, kind: "text", required: true },
          { id: "goal", label: T.goal, kind: "select", options: [{ v: "", name: T.none }, ...PURPOSES.map(x => ({ v: x.id, name: x.name }))], value: like?.purpose ?? (filter === "all" ? "" : filter) },
          { id: "like", label: T.like, kind: "select", options: [{ v: "", name: T.none }, ...[...PEOPLE].sort((a, b) => a.name.localeCompare(b.name)).map(p => ({ v: p.slug, name: L(`${p.name}, ${p.role.en}`, `${p.name}, ${p.role.fr}`, `${p.name}، ${p.role.ar}`) }))], value: like?.slug ?? "" },
          { id: "link", label: T.link, kind: "url" },
          { id: "more", label: T.more, kind: "area" },
        ]} />
      </Section>

      <Section id="questions" title={t(T.q)}><FaqList items={faqs("pf-what", "pf-domain", "pf-real", "pf-business", "revisions", "refund")} /></Section>

      <Introduction person={met} from={from} before={at >= 0 ? list[(at - 1 + list.length) % list.length] : undefined} after={at >= 0 ? list[(at + 1) % list.length] : undefined}
        onGo={p => meet(p)} onClose={close} onInside={setInside} onBuild={build} />
      <Viewer lang={lang} site={inside && { id: inside.slug, name: inside.name, what: inside.role[lang], href: inside.url }} onClose={() => setInside(null)}
        onBuild={() => inside && build(inside)} onMove={by => { const p = step(inside!, by); setInside(p); if (met) meet(p); }} />
    </>
  );
}

export default function PortfoliosPage() {
  return <SiteShell current="/portfolios/" cta={{ href: "#request", label: START }}><Body /></SiteShell>;
}

const CSS = `
.pd{list-style:none;margin:0;padding:0;border-top:1px solid var(--z-rule-strong)}
.pd>li{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,4fr) minmax(0,5fr);gap:14px clamp(24px,4vw,64px);padding:clamp(26px,3vw,40px) 0;border-bottom:1px solid var(--z-rule)}
.pd h3{margin:0;font-size:clamp(28px,3vw,44px);line-height:1.08;letter-spacing:-.018em;font-weight:400;text-wrap:balance}
[dir="rtl"] .pd h3{line-height:1.45;letter-spacing:0;font-weight:600}
.pd p{max-width:44ch;font-size:16.5px;line-height:1.6;color:var(--z-fg-2);text-wrap:pretty}
.pd ul{list-style:none;margin:0;padding:0;display:grid;align-content:start}
.pd button{width:100%;padding:7px 0;border:0;background:none;color:var(--z-fg-2);font:inherit;font-size:15px;line-height:1.4;text-align:start;cursor:pointer}
.pd button b{font-weight:600;color:var(--z-fg);text-decoration:underline;text-decoration-color:var(--z-gold);text-decoration-thickness:1px;text-underline-offset:5px;margin-inline-end:6px}
.pd button:hover b{color:var(--z-gold-text)}
.pd button:focus-visible{outline:2px solid var(--z-focus);outline-offset:2px}
.pg{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(32px,6vw,96px);align-items:start}
.pg-how{margin-bottom:28px!important;font-size:clamp(22px,2.3vw,32px);line-height:1.42;letter-spacing:-.008em;text-wrap:pretty}
[dir="rtl"] .pg-how{line-height:1.85;letter-spacing:0}
.pg .z-body+.z-body{margin-top:10px}
@media (max-width:1023px){.pd>li{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.pd h3{grid-column:1/-1}}
@media (max-width:859px){.pg{grid-template-columns:minmax(0,1fr)}}
@media (max-width:639px){.pd>li{grid-template-columns:minmax(0,1fr)}}
`;
