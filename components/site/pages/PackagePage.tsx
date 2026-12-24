"use client";
// components/site/pages/PackagePage.tsx — one package on its own page: what the customer has at the end, everything in
// it, what the agent does and for how long, what isn't in it, and the package above it.

import Link from "next/link";
import { faqs } from "@/lib/offer/faq";
import { L } from "@/lib/offer/l10n";
import { PLANS, VERSIONS, nApps, nDays, pace } from "@/lib/offer/plans";
import { COMPARE, PACKAGES, packagePrice, type PackageDef } from "@/lib/packages";
import AiNotice from "../AiNotice";
import Inside, { type InsideId } from "../Inside";
import SiteShell, { useSite } from "../SiteShell";
import { Allowance, B, OneApplication, Stack } from "../Packages";
import { FaqList, PageHead, Price, Section, Spec, Steps } from "../parts";

const T = {
  buy: L("Buy {name}", "Acheter {name}", "اشترِ {name}"),
  back: L("Compare the four packages", "Comparer les quatre formules", "قارن الباقات الأربع"),
  apps: L("AI applications", "Candidatures IA", "طلبات بالذكاء الاصطناعي"),
  open: L("The agent is open", "L'agent est ouvert", "الوكيل مفتوح"),
  coach: L("Interview coach", "Coach d'entretien", "مدرّب المقابلات"),
  draft: L("First draft", "Première version", "المسودة الأولى"),
  draftV: L("48 hours after your brief", "48 heures après votre brief", "48 ساعة بعد معلوماتك"),
  changes: L("Changes", "Modifications", "التعديلات"),
  changesV: L("30 days after delivery", "30 jours après la livraison", "30 يوماً بعد التسليم"),
  refund: L("Refund", "Remboursement", "الاسترداد"),
  refundV: L("In full within 7 days", "Intégral sous 7 jours", "كاملاً خلال 7 أيام"),
  no: L("Not included", "Non inclus", "غير مشمول"),
  getH: L("What you receive", "Ce que vous recevez", "ما الذي تستلمه"),
  plus: L("On top of everything in {name}.", "En plus de tout ce que contient {name}.", "إضافةً إلى كل ما في {name}."),
  agentH: L("What the agent does for you", "Ce que l'agent fait pour vous", "ما الذي يفعله الوكيل لك"),
  agentI: L("{a} over {d}, about {n} a week. Each one is a complete CV and a cover letter for one job, in up to {v} versions.", "{a} sur {d}, environ {n} par semaine. Chacune est un CV complet et une lettre pour une offre, en {v} versions au plus.", "{a} خلال {d}، نحو {n} في الأسبوع. كل طلب سيرة كاملة وخطاب تغطية لوظيفة واحدة، بما يصل إلى {v} نسخ."),
  rulesH: L("What to know before you buy", "À savoir avant d'acheter", "ما ينبغي معرفته قبل الشراء"),
  listH: L("The complete list", "La liste complète", "القائمة الكاملة"),
  notH: L("Not in this package", "Pas dans cette formule", "ليس في هذه الباقة"),
  upH: L("One step further: {name}", "Une étape plus loin : {name}", "خطوة أبعد: {name}"),
  upT: L("{x} more adds:", "Pour {x} de plus :", "مقابل {x} إضافية تحصل على:"),
  see: L("See {name}", "Voir {name}", "اطّلع على {name}"),
  stepsH: L("After you pay", "Après le paiement", "بعد الدفع"),
  faqH: L("Questions", "Questions", "أسئلة"),
};

/** Two pictures of what each package adds. */
const LOOK: Record<PackageDef["key"], [InsideId, InsideId]> = { foundation: ["cv", "kit"], growth: ["coach", "list"], executive: ["reads", "kit"], apex: ["site", "list"] };

function Body({ p }: { p: PackageDef }) {
  const { t, lang, buy, price } = useSite();
  const i = PACKAGES.indexOf(p), prev = PACKAGES[i - 1], next = PACKAGES[i + 1], plan = PLANS[p.key];
  const name = t(p.name);
  const rows = COMPARE.flatMap(g => g.rows.map(r => ({ r, v: r.cells[i] }))).filter(x => x.v !== false);
  const buyBtn = <button type="button" className="z-btn z-btn-primary z-btn-block" onClick={() => buy({ tier: p.key })}>{t(T.buy, { name })}</button>;
  return (
    <>
      <style href="zenith-package" precedence="medium">{CSS}</style>
      <PageHead title={name} lede={t(p.outcome)} aside={
        <Spec name={p.recommended ? t(B.rec) : name} price={<Price aed={packagePrice(p.key)} />} rows={[
          [t(T.apps), String(plan.applications)], [t(T.open), t(nDays(plan.days))], [t(T.coach), plan.coach ? t(nDays(plan.days)) : t(T.no)],
          [t(T.draft), t(T.draftV)], [t(T.changes), t(T.changesV)], [t(T.refund), t(T.refundV)],
        ]}>{buyBtn}</Spec>}>
        <p className="z-body pp-who">{t(p.who)}</p>
        <AiNotice lang={lang} />
        <Link href="/pricing/" className="z-link">{t(T.back)}</Link>
      </PageHead>

      <Section id="receive" title={t(T.getH)} intro={prev ? t(T.plus, { name: t(prev.name) }) : undefined}>
        <div className="pg-look"><Inside ids={LOOK[p.key]} flip={i % 2 === 1} /></div>
        <ul className="pg-adds">{p.adds.map(a => <li key={a.name.en}><h3 className="z-serif">{t(a.name)}</h3><p>{t(a.text)}</p></li>)}</ul>
      </Section>

      <Section id="agent" title={t(T.agentH)} intro={t(T.agentI, { a: t(nApps(plan.applications)), d: t(nDays(plan.days)), n: pace(plan), v: VERSIONS })}>
        <div className="pg-stack"><Stack tier={p.key} /></div>
        <OneApplication />
      </Section>

      <Section id="rules" title={t(T.rulesH)}><Allowance /></Section>

      <Section id="list" title={t(T.listH)}>
        <dl className="pg-list">{rows.map(({ r, v }) => <div key={r.id}><dt>{t(r.label)}{r.note && <small>{t(r.note)}</small>}</dt><dd>{v === true ? t(L("Included", "Inclus", "مشمول")) : v && t(v)}</dd></div>)}</dl>
        <p className="pg-not"><b>{t(T.notH)}</b> {t(p.not)}.</p>
      </Section>

      {next && (
        <Section id="next" title={t(T.upH, { name: t(next.name) })} tone="paper">
          <div className="pg-next">
            <div><p className="z-lede">{t(T.upT, { x: price(packagePrice(next.key) - packagePrice(p.key)) })}</p><ul>{next.adds.map(a => <li key={a.name.en}>{t(a.name)}</li>)}</ul></div>
            <p className="pg-next-a"><Link className="z-btn z-btn-primary" href={`/pricing/${next.slug}/`}>{t(T.see, { name: t(next.name) })}</Link></p>
          </div>
        </Section>
      )}
      <Section id="after" title={t(T.stepsH)}><Steps /></Section>
      <Section id="questions" title={t(T.faqH)}><FaqList items={faqs("applications", "used-up", "ai-drafts", "speed", "revisions", "refund")} /></Section>
    </>
  );
}

export default function PackagePage({ slug }: { slug: string }) {
  const p = PACKAGES.find(x => x.slug === slug)!;
  return <SiteShell current="/pricing/"><Body p={p} /></SiteShell>;
}

const CSS = `
.pp-who{flex-basis:100%;max-width:52ch}
.pg-adds{list-style:none;margin:0;padding:0;border-top:1px solid var(--z-rule-strong)}
.pg-adds li{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:8px clamp(24px,4vw,64px);padding:clamp(22px,2.6vw,34px) 0;border-bottom:1px solid var(--z-rule)}
.pg-adds h3{font-size:clamp(24px,2.5vw,34px);line-height:1.2;font-weight:500;letter-spacing:-.012em;text-wrap:balance}
[dir="rtl"] .pg-adds h3{font-weight:700;font-size:clamp(22px,2.1vw,29px);line-height:1.45}
.pg-adds p{font-size:17px;line-height:1.65;color:var(--z-fg-2);max-width:56ch}
.pg-look{margin-bottom:clamp(40px,5vw,72px)}
.pg-stack{margin-bottom:clamp(36px,4.6vw,64px)}
.pg-stack .pk-stack{margin-top:0;justify-content:start;grid-template-columns:minmax(0,420px)}
.pg-stack .pk-stack svg{width:100%;height:auto}
.pg-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(28px,4.4vw,72px);border-top:1px solid var(--z-rule-strong)}
.pg-list>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 20px;padding:14px 0;border-bottom:1px solid var(--z-rule);align-items:baseline}
.pg-list dt{font-size:16px;line-height:1.45}
.pg-list small{display:block;margin-top:3px;font-size:13.5px;line-height:1.5;color:var(--z-fg-3)}
.pg-list dd{font-size:15px;line-height:1.45;color:var(--z-gold-text);text-align:end;max-width:22ch}
.pg-not{margin-top:24px;font-size:15.5px;line-height:1.6;color:var(--z-fg-2)}
.pg-not b{font-weight:600;color:var(--z-fg)}
.pg-next{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px 48px}
.pg-next ul{margin:14px 0 0;padding-inline-start:20px;display:grid;gap:6px;font-size:17px;line-height:1.5}
.pg-next li::marker{color:var(--z-gold-text)}
@media (max-width:799px){.pg-adds li,.pg-list{grid-template-columns:minmax(0,1fr)}.pg-next .z-btn{width:100%}.pg-next-a{width:100%}}
`;
