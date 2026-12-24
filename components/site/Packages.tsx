"use client";
// components/site/Packages.tsx — the four packages, shown by what sets them apart: how many applications the AI agent
// writes and for how long. Each mark is one application and each line is the time the agent stays open, both drawn to
// the same scale in every column, so the difference can be seen before it is read. All of it comes from lib/packages.ts
// and lib/offer/plans.ts.

import React, { useId, useState } from "react";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { waLink } from "@/lib/site";
import { TIERS, type TierKey } from "@/lib/checkout/catalog";
import { L, type L10n } from "@/lib/offer/l10n";
import { PER_DAY, PLANS, RETURN_SHARE, SERVICE_PLANS, VERSIONS, nApps, nDays } from "@/lib/offer/plans";
import { servicePrice } from "@/lib/offer/services";
import { PACKAGES, type PackageDef } from "@/lib/packages";
import AiNotice from "./AiNotice";
import { Price } from "./parts";
import { useSite } from "./SiteShell";

export const B = {
  rec: L("Recommended for a full job search", "Recommandée pour une recherche complète", "نوصي بها لبحث كامل عن عمل"),
  buy: L("Choose {name}", "Choisir {name}", "اختر {name}"),
  choose: L("Choose", "Choisir", "اختر"),
  over: L("{a} over {d}", "{a} sur {d}", "{a} خلال {d}"),
  made: L("Written and designed for you", "Rédigé et conçu pour vous", "نكتبه ونصمّمه لك"),
  prepare: L("Before the interview", "Avant l'entretien", "قبل المقابلة"),
  none: L("Not included", "Non inclus", "غير مشمول"),
  all: L("Everything in this package", "Tout le contenu de la formule", "كل ما في هذه الباقة"),
  keyA: L("One mark is one AI application: a complete CV and a cover letter, written for one job you choose.", "Une marque, c'est une candidature IA : un CV complet et une lettre, écrits pour une offre que vous choisissez.", "العلامة الواحدة طلب واحد بالذكاء الاصطناعي: سيرة كاملة وخطاب تغطية لوظيفة تختارها."),
  keyB: L("The line is how long the agent stays open, up to {d}.", "Le trait montre combien de temps l'agent reste ouvert, jusqu'à {d}.", "الخط يبيّن مدة بقاء الوكيل مفتوحاً، حتى {d}."),
};

const PER_ROW = 20, W = 7.5, H = 10, GX = 4, GY = 4;
const LONGEST = Math.max(...PACKAGES.map(p => PLANS[p.key].days));

/** The allowance as marks standing on the time they last, at one scale for every package. */
export function Stack({ tier, tall }: { tier: TierKey; tall?: boolean }) {
  const { applications: n, days } = PLANS[tier];
  const rows = Math.ceil(n / PER_ROW), width = PER_ROW * (W + GX) - GX, height = rows * (H + GY) - GY;
  let path = "";
  for (let i = 0; i < n; i++) path += `M${(i % PER_ROW) * (W + GX)} ${height - H - Math.floor(i / PER_ROW) * (H + GY)}h${W}v${H}h-${W}z`;
  return (
    <div className="pk-stack" data-tall={tall || undefined} aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height}><path d={path} /></svg>
      <span className="pk-time"><i style={{ width: `${(days / LONGEST) * 100}%` }} /></span>
    </div>
  );
}

function Column({ p }: { p: PackageDef }) {
  const { t, buy } = useSite();
  const id = useId(), plan = PLANS[p.key];
  return (
    <article className={`pk${p.recommended ? " zs-paper pk-rec" : ""}`} aria-labelledby={id} id={`package-${p.slug}`}>
      <p className="pk-flag">{p.recommended ? t(B.rec) : ""}</p>
      <h3 id={id} className="pk-name z-serif"><Link href={`/pricing/${p.slug}/`}>{t(p.name)}</Link></h3>
      <p className="pk-out">{t(p.outcome)}</p>
      <p className="pk-price"><Price aed={TIERS[p.key].price} /></p>
      <button type="button" className={`z-btn z-btn-block ${p.recommended ? "z-btn-primary" : "z-btn-quiet"}`} aria-label={t(B.buy, { name: t(p.name) })} onClick={() => buy({ tier: p.key })}>{t(B.choose)}</button>
      <Stack tier={p.key} />
      <p className="pk-n"><b className="z-serif">{plan.applications}</b><span>{t(B.over, { a: t(nApps(plan.applications)).replace(/^\d+ /, ""), d: t(nDays(plan.days)) })}</span></p>
      <div className="pk-cell"><h4>{t(B.made)}</h4><ul>{p.made.map(m => <li key={m.en}>{t(m)}</li>)}</ul></div>
      <div className="pk-cell" data-none={!p.prepare || undefined}><h4>{t(B.prepare)}</h4><p>{p.prepare ? t(p.prepare) : t(B.none)}</p></div>
      <p className="pk-more"><Link className="z-link" href={`/pricing/${p.slug}/`} aria-label={`${t(B.all)}: ${t(p.name)}`}>{t(B.all)}</Link></p>
    </article>
  );
}

/** The four packages side by side. `brief`: on a phone, only what each is for, holds and costs, with a link to the rest. */
export function PackageBoard({ brief }: { brief?: boolean }) {
  const { lang } = useSite();
  return (
    <div className="pk-wrap" data-brief={brief || undefined}>
      <style href="zenith-packages" precedence="medium">{CSS}</style>
      <AiNotice lang={lang} />
      <div className="pk-grid">{PACKAGES.map(p => <Column key={p.key} p={p} />)}</div>
    </div>
  );
}

/** How to read the board: one mark, enlarged, and the line it stands on. */
export function BoardKey() {
  const { t } = useSite();
  return (
    <aside className="pk-key">
      <style href="zenith-packages" precedence="medium">{CSS}</style>
      <p><span className="pk-key-a" aria-hidden="true" />{t(B.keyA)}</p>
      <p><span className="pk-key-b" aria-hidden="true"><i /></span>{t(B.keyB, { d: t(nDays(LONGEST)) })}</p>
    </aside>
  );
}

// ── One application, from the listing to the answer ──────────────────────────

const WHO = {
  auto: L("Automatic", "Automatique", "تلقائي"),
  you: L("Your decision", "Votre décision", "قرارك"),
  one: L("Uses 1 application", "Utilise 1 candidature", "يستخدم طلباً واحداً"),
  both: L("Sent once you approve", "Envoi après votre accord", "يُرسل بعد موافقتك"),
};
const STAGES: { id: string; who: keyof typeof WHO; name: L10n; text: L10n }[] = [
  { id: "find", who: "auto", name: L("It finds the jobs", "Il trouve les offres", "يجد الوظائف"), text: L("The agent searches public job sources for your titles and countries, and leaves out closed and repeated listings.", "L'agent interroge des sources d'offres publiques pour vos postes et vos pays, et écarte les annonces fermées ou en double.", "يبحث الوكيل في مصادر الوظائف العامة عن مسمياتك ودولك، ويستبعد الإعلانات المغلقة والمكررة.") },
  { id: "match", who: "auto", name: L("It ranks them against your CV", "Il les classe selon votre CV", "يرتّبها حسب سيرتك"), text: L("Every listing gets a score out of 100, with the reasons. The AI then reads your twelve best and says which to apply to first.", "Chaque annonce reçoit une note sur 100, avec les raisons. L'IA lit ensuite vos douze meilleures et dit où postuler d'abord.", "يحصل كل إعلان على درجة من 100 مع الأسباب. ثم يقرأ الذكاء الاصطناعي أفضل اثني عشر ويقول أين تقدّم أولاً.") },
  { id: "write", who: "one", name: L("It writes your application", "Il écrit votre candidature", "يكتب طلبك"), text: L("A complete CV and a cover letter for that job, from your own experience. Every line is traced back to your CV, and what it doesn't support is left out.", "Un CV complet et une lettre pour ce poste, à partir de votre parcours. Chaque ligne est reliée à votre CV, et ce qu'il ne confirme pas est écarté.", "سيرة كاملة وخطاب تغطية لتلك الوظيفة من خبرتك أنت. يعود كل سطر إلى سيرتك، ويُحذف ما لا تدعمه.") },
  { id: "approve", who: "you", name: L("You approve it", "Vous la validez", "توافق عليه"), text: L("Read it, change a line, ask for another version. Nothing leaves your account before you say yes.", "Lisez, modifiez une ligne, demandez une autre version. Rien ne part avant votre accord.", "اقرأ وعدّل سطراً أو اطلب نسخة أخرى. لا يغادر شيء حسابك قبل موافقتك.") },
  { id: "send", who: "both", name: L("It goes out", "Elle part", "يُرسل"), text: L("When the listing gives an email address, we send it with your CV and replies come to you. On an employer's own site you send it, with your files and answers ready to paste.", "Quand l'annonce donne une adresse, nous l'envoyons avec votre CV et les réponses vous parviennent. Sur le site d'un employeur, vous l'envoyez, fichiers et réponses prêts à coller.", "حين يذكر الإعلان بريداً نرسله مع سيرتك وتصلك الردود. وفي موقع صاحب العمل ترسله أنت، وملفاتك وإجاباتك جاهزة للنسخ.") },
  { id: "track", who: "auto", name: L("It keeps track", "Il suit la réponse", "يتابع الرد"), text: L("Prepared, approved, submitted, interview, offer: each application keeps its stage and its follow-up date.", "Préparée, validée, envoyée, entretien, offre : chaque candidature garde son étape et sa date de relance.", "مُجهَّز، تمت الموافقة، مُقدَّم، مقابلة، عرض: لكل طلب مرحلته وتاريخ متابعته.") },
];
const X = {
  example: L("Example. Sara Haddad is a fictional customer.", "Exemple. Sara Haddad est une cliente fictive.", "مثال. سارة حداد عميلة خيالية."),
  name: L("Sara Haddad", "Sara Haddad", "سارة حداد"),
  job: L("Restaurant manager", "Directrice de restaurant", "مديرة مطعم"),
  jobs: [
    { t: L("Restaurant manager, fine dining", "Directrice de restaurant gastronomique", "مديرة مطعم راقٍ"), p: L("Dubai Marina", "Dubai Marina", "مرسى دبي"), n: 94, v: L("Apply first", "À postuler d'abord", "قدّم أولاً") },
    { t: L("Restaurant operations manager", "Responsable des opérations", "مديرة عمليات مطاعم"), p: L("Riyadh", "Riyad", "الرياض"), n: 81, v: L("Possible: asks for Excel", "Possible : demande Excel", "ممكنة: تطلب Excel") },
    { t: L("Assistant restaurant manager", "Directrice adjointe", "مساعدة مدير مطعم"), p: L("Doha", "Doha", "الدوحة"), n: 68, v: L("Possible: a step down", "Possible : poste inférieur", "ممكنة: منصب أدنى") },
  ],
  found: L("Open listings for your two titles", "Annonces ouvertes pour vos deux postes", "إعلانات قائمة لمسمّييك الوظيفيين"),
  dropped: L("Closed and repeated listings left out", "Annonces fermées ou en double écartées", "استُبعدت الإعلانات المغلقة والمكررة"),
  exp: L("Experience", "Expérience", "الخبرة"),
  b1: L("Raised revenue by 18% through menu engineering and upselling training", "Chiffre d'affaires en hausse de 18 % grâce au menu engineering et à la formation à la vente", "رفعت الإيرادات 18% عبر هندسة القائمة والتدريب على البيع"),
  b2: L("Cut food cost from 31% to 27% with weekly stock counts", "Coût matière ramené de 31 % à 27 % avec un inventaire hebdomadaire", "خفضت كلفة الطعام من 31% إلى 27% بجرد أسبوعي"),
  from: L("From her CV", "Dans son CV", "من سيرتها"),
  dear: L("Dear hiring team,", "Madame, Monsieur,", "السادة فريق التوظيف،"),
  let: L("Your listing asks for someone who can grow revenue without losing the room. In my current restaurant I did both.", "Votre annonce demande quelqu'un qui développe le chiffre d'affaires sans perdre la salle. Dans mon restaurant actuel, j'ai fait les deux.", "يطلب إعلانكم من ينمّي الإيرادات دون أن يفقد أجواء الصالة، وقد فعلت الأمرين في مطعمي الحالي."),
  ok: L("I approve this application", "Je valide cette candidature", "أوافق على هذا الطلب"),
  mail: L("By email", "Par e-mail", "بالبريد"), mail2: L("Sent with your CV. Replies go to you.", "Envoyée avec votre CV. Les réponses vous parviennent.", "أُرسل مع سيرتك وتصلك الردود."),
  site: L("On the employer's site", "Sur le site de l'employeur", "في موقع صاحب العمل"), site2: L("CV and letter downloaded, answers copied, submitted by you.", "CV et lettre téléchargés, réponses copiées, envoyée par vous.", "نُزّلت السيرة والخطاب ونُسخت الإجابات، وقدّمتِه بنفسك."),
  stages: [L("Approved", "Validée", "تمت الموافقة"), L("Submitted", "Envoyée", "مُقدَّم"), L("Interview", "Entretien", "مقابلة"), L("Offer", "Offre", "عرض")],
  next: L("Follow up on Tuesday", "Relancer mardi", "تابعي يوم الثلاثاء"),
};

function Scene({ id }: { id: string }) {
  const { t } = useSite();
  if (id === "find") return (
    <div className="oa-list"><p className="oa-h">{t(X.found)}</p>{X.jobs.map(j => <p key={j.n} className="oa-job"><b>{t(j.t)}</b><span>{t(j.p)}</span></p>)}<p className="oa-foot">{t(X.dropped)}</p></div>);
  if (id === "match") return (
    <div className="oa-list">{X.jobs.map(j => <p key={j.n} className="oa-job oa-ranked"><b>{t(j.t)}</b><span>{t(j.v)}</span><i className="z-serif">{j.n}</i></p>)}</div>);
  if (id === "track") return (
    <div className="oa-track"><p className="oa-h">{t(X.jobs[0].t)}</p><ol>{X.stages.map((s, i) => <li key={s.en} data-on={i < 3 || undefined}>{t(s)}</li>)}</ol><p className="oa-foot">{t(X.next)}</p></div>);
  if (id === "send") return (
    <div className="oa-ways"><p><b>{t(X.mail)}</b><span>{t(X.mail2)}</span></p><p><b>{t(X.site)}</b><span>{t(X.site2)}</span></p></div>);
  return (
    <div className="oa-docs">
      <div className="oa-sheet"><p className="oa-who">{t(X.name)}</p><p className="oa-role">{t(X.job)}</p><p className="oa-exp">{t(X.exp)}</p><ul><li>{t(X.b1)}{id === "write" && <small>{t(X.from)}</small>}</li><li>{t(X.b2)}{id === "write" && <small>{t(X.from)}</small>}</li></ul></div>
      <div className="oa-sheet oa-letter"><p>{t(X.dear)}</p><p>{t(X.let)}</p><p>{t(X.name)}</p></div>
      {id === "approve" && <p className="oa-ok"><Check size={17} aria-hidden="true" />{t(X.ok)}</p>}
    </div>);
}

export function OneApplication() {
  const { t } = useSite();
  const [at, setAt] = useState(2);
  const uid = useId();
  return (
    <div className="oa">
      <style href="zenith-packages" precedence="medium">{CSS}</style>
      <ol className="oa-steps" role="tablist" aria-orientation="vertical">
        {STAGES.map((s, i) => (
          <li key={s.id} role="presentation">
            <button type="button" role="tab" id={`${uid}-${s.id}`} aria-selected={i === at} aria-controls={`${uid}-panel`} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}
              onKeyDown={e => { const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); const n = (i + d + STAGES.length) % STAGES.length; setAt(n); document.getElementById(`${uid}-${STAGES[n].id}`)?.focus(); } }}>
              <span className="oa-name z-serif">{t(s.name)}</span><span className="oa-tag" data-who={s.who}>{t(WHO[s.who])}</span>
              <span className="oa-text">{t(s.text)}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="oa-stage" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-${STAGES[at].id}`}>
        <Scene id={STAGES[at].id} />
        <p className="z-micro oa-note">{t(X.example)}</p>
      </div>
    </div>
  );
}

// ── How the allowance works ──────────────────────────────────────────────────

const PRO = SERVICE_PLANS["pro-30"];
/** One in how many can come back, in words. */
const share = ({ 5: { en: "five", fr: "cinq", ar: "خمسة" }, 4: { en: "four", fr: "quatre", ar: "أربعة" } } as Record<number, L10n>)[Math.round(1 / RETURN_SHARE)];
const RULES: [L10n, L10n][] = [
  [L("One application covers one job", "Une candidature couvre une offre", "الطلب الواحد لوظيفة واحدة"), L(`A complete CV and a cover letter, in up to ${VERSIONS} versions.`, `Un CV complet et une lettre, en ${VERSIONS} versions au plus.`, `سيرة كاملة وخطاب تغطية، بما يصل إلى ${VERSIONS} نسخ.`)],
  [L("Your days start when you do", "Vos jours commencent avec vous", "تبدأ أيامك حين تبدأ"), L("They count from the day you first open the agent, not from the payment.", "Ils comptent à partir du jour où vous ouvrez l'agent, pas du paiement.", "تُحسب من يوم فتحك للوكيل أول مرة، لا من يوم الدفع.")],
  [L(`Up to ${PER_DAY} a day`, `Jusqu'à ${PER_DAY} par jour`, `حتى ${PER_DAY} يومياً`), L("So that you read each one before it goes. The same limit applies to the emails we send for you.", "Pour que vous lisiez chacune avant l'envoi. La même limite vaut pour les e-mails que nous envoyons.", "لتقرأ كل طلب قبل إرساله. وينطبق الحد نفسه على الرسائل التي نرسلها عنك.")],
  [L("You don't pay for what fails", "Vous ne payez pas ce qui échoue", "لا تدفع مقابل ما يتعذّر"), L(`If the writing fails, nothing is used. If a job closes before you apply, the application comes back, for up to one in ${share.en} of your package.`, `Si la rédaction échoue, rien n'est décompté. Si une offre ferme avant que vous ne postuliez, la candidature vous revient, jusqu'à une sur ${share.fr} de votre formule.`, `إن تعذّرت الكتابة فلا يُحتسب شيء. وإن أُغلقت الوظيفة قبل أن تقدّم يعود الطلب إليك، حتى طلب من كل ${share.ar} في باقتك.`)],
  [L("When you have used them all", "Quand vous les avez toutes utilisées", "حين تستخدمها كلها"), L(`Everything you prepared stays yours. Add ${nApps(PRO.applications).en} and ${nDays(PRO.days).en} for {price}, or move to a larger package.`, `Tout ce que vous avez préparé reste à vous. Ajoutez ${nApps(PRO.applications).fr} et ${nDays(PRO.days).fr} pour {price}, ou passez à une formule supérieure.`, `يبقى لك كل ما جهّزته. أضف ${nApps(PRO.applications).ar} و${nDays(PRO.days).ar} مقابل {price}، أو انتقل إلى باقة أكبر.`)],
  [L("When your days are over", "Quand vos jours sont écoulés", "حين تنتهي أيامك"), L("Writing, sending and the coach close. Your CV, applications and notes stay with you, and search, ranking and tracking stay free.", "La rédaction, l'envoi et le coach se ferment. Votre CV, vos candidatures et vos notes restent à vous ; la recherche, le classement et le suivi restent gratuits.", "تُغلق الكتابة والإرسال والمدرّب. وتبقى سيرتك وطلباتك وملاحظاتك معك، ويبقى البحث والترتيب والمتابعة مجاناً.")],
];

export function Allowance() {
  const { t, price } = useSite();
  return (
    <dl className="al">
      <style href="zenith-packages" precedence="medium">{CSS}</style>
      {RULES.map(([a, b]) => <div key={a.en}><dt>{t(a)}</dt><dd>{t(b, { price: price(servicePrice("pro-30")) })}</dd></div>)}
    </dl>
  );
}

// ── Going further later ──────────────────────────────────────────────────────

const U = {
  renewH: L("Keep the agent open", "Garder l'agent ouvert", "أبقِ الوكيل مفتوحاً"),
  renew: L("{a}, the interview coach and {d} more, on their own or after any package.", "{a}, le coach d'entretien et {d} de plus, seuls ou après n'importe quelle formule.", "{a} ومدرّب المقابلات و{d} إضافية، وحدها أو بعد أي باقة."),
  add: L("Add it", "L'ajouter", "أضفه"),
  upH: L("Move to a larger package", "Passer à une formule supérieure", "انتقل إلى باقة أكبر"),
  up: L("Write to us with your order number and the package you want. We reply with what the change costs before anything is charged.", "Écrivez-nous avec votre numéro de commande et la formule voulue. Nous vous indiquons le coût du changement avant tout paiement.", "راسلنا برقم طلبك والباقة التي تريدها، ونخبرك بتكلفة التغيير قبل أي دفع."),
  ask: L("Ask for an upgrade", "Demander un changement", "اطلب ترقية"),
  msg: L("Hello Zenith Dubai CV. I would like to move to a larger package. My order number is: ", "Bonjour Zenith Dubai CV. Je souhaite passer à une formule supérieure. Mon numéro de commande : ", "مرحباً Zenith Dubai CV. أود الانتقال إلى باقة أكبر. رقم طلبي: "),
};

export function MoreLater() {
  const { t, buy } = useSite();
  return (
    <div className="ml">
      <style href="zenith-packages" precedence="medium">{CSS}</style>
      <article><h3 className="z-h3">{t(U.renewH)}</h3><p className="z-body">{t(U.renew, { a: t(nApps(PRO.applications)), d: t(nDays(PRO.days)) })}</p>
        <p className="ml-act"><Price aed={servicePrice("pro-30")} /><button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => buy({ items: ["pro-30"] })}>{t(U.add)}</button></p></article>
      <article><h3 className="z-h3">{t(U.upH)}</h3><p className="z-body">{t(U.up)}</p>
        <p className="ml-act"><a className="z-btn z-btn-quiet z-btn-small" href={waLink(t(U.msg))} target="_blank" rel="noopener noreferrer">{t(U.ask)}</a></p></article>
    </div>
  );
}

/** A yes or no with its word for screen readers. */
export function Mark({ on, label }: { on: boolean; label: string }) {
  return on ? <><Check size={17} strokeWidth={2} aria-hidden="true" /><span className="z-sr">{label}</span></> : <><Minus size={17} aria-hidden="true" /><span className="z-sr">{label}</span></>;
}

const CSS = `
.pk-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(10,auto);column-gap:0;border-top:1px solid var(--z-rule-strong);border-bottom:1px solid var(--z-rule-strong)}
.pk{display:grid;grid-row:span 10;grid-template-rows:subgrid;padding:0 clamp(14px,1.6vw,26px) 26px;min-width:0;color:var(--z-fg)}
.pk+.pk{border-inline-start:1px solid var(--z-rule)}
.pk-rec{background:var(--z-bg);margin-block:-14px;padding-block:0 40px;border-radius:6px;position:relative;box-shadow:var(--z-shadow);border-inline-start-color:transparent!important}
.pk-rec+.pk{border-inline-start-color:transparent}
.pk-flag{min-height:42px;display:flex;align-items:center;font-size:13.5px;font-weight:600;line-height:1.35;color:var(--z-gold-text)}
.pk-rec .pk-flag{padding-top:14px}
.pk-name{font-size:clamp(22px,1.95vw,29px);line-height:1.15;font-weight:500;letter-spacing:-.012em;text-wrap:balance}
[dir="rtl"] .pk-name{font-weight:700;line-height:1.45;font-size:clamp(20px,1.7vw,25px)}
.pk-name a{color:inherit;text-decoration:none}
.pk-name a:hover{color:var(--z-gold-text)}
.pk-out{margin-top:8px;font-size:15.5px;line-height:1.5;color:var(--z-fg-2);text-wrap:pretty}
.pk-price{margin-top:18px;font-size:44px;line-height:1.05}
.pk-price .pp-c{font-size:.36em}
.pk>.z-btn{margin-top:16px;padding-inline:14px}
.pk-stack{align-self:end;margin-top:34px;display:grid;gap:7px}
.pk-stack svg{display:block;max-width:100%;height:auto;overflow:visible}
[dir="rtl"] .pk-stack svg{transform:scaleX(-1)}
.pk-stack path{fill:var(--z-gold)}
.pk-time{display:block;height:3px;background:var(--z-rule-strong)}
.pk-time i{display:block;height:100%;background:var(--z-fg)}
.pk-n{margin-top:12px;display:flex;flex-direction:column;gap:2px;font-size:14.5px;line-height:1.4;color:var(--z-fg-2)}
.pk-n b{font-size:46px;line-height:1;font-weight:400;color:var(--z-fg);font-variant-numeric:lining-nums tabular-nums}
.pk-cell{margin-top:20px;padding-top:14px;border-top:1px solid var(--z-rule)}
.pk-cell h4{font-size:13.5px;font-weight:600;color:var(--z-fg);margin-bottom:6px}
.pk-cell ul{list-style:none;margin:0;padding:0;display:grid;gap:7px}
.pk-cell li,.pk-cell p{font-size:14.5px;line-height:1.5;color:var(--z-fg-2)}
.pk-cell[data-none] p{color:var(--z-fg-3)}
.pk-more{margin-top:18px;font-size:14.5px}
.pk-key{display:grid;gap:20px;align-content:end;font-size:15.5px;line-height:1.55;color:var(--z-fg-2)}
.pk-key p{display:grid;grid-template-columns:52px minmax(0,1fr);gap:18px;align-items:center}
.pk-key-a{width:42px;height:56px;background:var(--z-gold)}
.pk-key-b{height:4px;background:var(--z-rule-strong)}
.pk-key-b i{display:block;width:50%;height:100%;background:var(--z-fg)}
@media (max-width:999px){
  .pk-grid{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none}
  .pk{grid-row:span 10;padding-bottom:30px}
  .pk:nth-child(3){border-inline-start-color:transparent}
  .pk:nth-child(n+3){border-top:1px solid var(--z-rule-strong)}
  .pk-rec{margin-block:0}
}
@media (max-width:639px){.pk-wrap[data-brief] .pk-cell{display:none}
  .pk-grid{display:block;border:0}
  .pk{display:block;padding:26px 0 30px}
  .pk+.pk{border-inline-start:0;border-top:1px solid var(--z-rule-strong)}
  .pk:not(.pk-rec) .pk-flag{display:none}
  .pk-rec{margin-inline:calc(-1 * var(--pk-out,16px));padding:18px 16px 30px;border-radius:14px}
  .pk-rec .pk-flag{padding:0;min-height:0;margin-bottom:10px}
  .pk-name{font-size:28px}
  .pk-stack{margin-top:28px}
  .pk-stack svg{width:min(100%,300px)}
  .pk-n{flex-direction:row;align-items:baseline;gap:10px;font-size:16px}
  .pk-price{font-size:40px}
}

.oa{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,4.4vw,72px);align-items:start}
.oa-steps{list-style:none;margin:0;padding:0;border-top:1px solid var(--z-rule-strong)}
.oa-steps li{border-bottom:1px solid var(--z-rule)}
.oa-steps button{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 16px;align-items:baseline;padding:16px 0;text-align:start;background:none;border:0;color:var(--z-fg-2);font:inherit;cursor:pointer}
.oa-steps button:hover{color:var(--z-fg)}
.oa-steps [aria-selected="true"]{color:var(--z-fg)}
.oa-name{font-size:22px;line-height:1.3;font-weight:500}
[dir="rtl"] .oa-name{font-weight:700;font-size:20px}
.oa-tag{font-size:13.5px;color:var(--z-fg-3)}
.oa-tag[data-who="you"],.oa-tag[data-who="both"]{color:var(--z-gold-text)}
.oa-tag[data-who="one"]{color:var(--z-fg)}
.oa-text{grid-column:1/-1;font-size:15.5px;line-height:1.6;color:var(--z-fg-2);max-width:54ch;display:none}
.oa-steps [aria-selected="true"] .oa-text{display:block}
.oa-stage{position:sticky;top:100px;min-height:430px;display:flex;flex-direction:column;justify-content:center;gap:18px;padding:clamp(18px,2.6vw,36px);border-radius:20px;background:var(--z-surface-2)}
.oa-stage .oa-note{margin-top:auto;color:var(--z-fg-2)}
.oa-h{font-size:15px;font-weight:600}
.oa-foot{font-size:14px;color:var(--z-fg-3)}
.oa-list,.oa-track,.oa-ways{display:grid;gap:12px;margin-block:auto}
.oa-job{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 16px;padding:14px 16px;border-radius:12px;background:var(--z-surface);border:1px solid var(--z-rule)}
.oa-job b{font-weight:600;font-size:16px;line-height:1.35}
.oa-job span{grid-column:1;font-size:14px;color:var(--z-fg-2)}
.oa-job i{grid-column:2;grid-row:1/3;align-self:center;font-style:normal;font-size:32px;line-height:1;font-variant-numeric:lining-nums tabular-nums}
.oa-ranked:first-child{border-color:var(--z-gold)}
.oa-ranked:first-child span{color:var(--z-gold-text)}
.oa-docs{position:relative;display:grid;grid-template-columns:1.15fr 1fr;gap:12px;align-items:start;margin-block:auto}
.oa-sheet{background:#fff;color:#1f1b16;border-radius:3px;padding:20px 18px;font-size:13px;line-height:1.55;box-shadow:0 20px 40px -26px rgba(0,0,0,.6);min-height:236px}
.oa-sheet p+p{margin-top:8px}
.oa-letter{margin-top:26px}
.oa-who{font-size:19px;font-weight:600;line-height:1.2}
.oa-role{margin-top:2px!important;color:#6b5a33}
.oa-sheet .oa-exp{margin:14px 0 8px;padding-bottom:4px;border-bottom:1px solid #b9a06a;font-size:13px;font-weight:600}
.oa-sheet ul{margin:0;padding-inline-start:15px;display:grid;gap:8px;list-style:disc}
.oa-sheet small{display:block;width:max-content;margin-top:3px;padding:1px 7px;border-radius:4px;background:#f6e7bd;font-size:11.5px}
.oa-ok{position:absolute;inset-inline:18px;bottom:-16px;display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:999px;background:var(--z-gold);color:var(--z-on-gold);font-size:15px;font-weight:600}
.oa-ways p{display:grid;gap:3px;padding:18px;border-radius:12px;background:var(--z-surface);border:1px solid var(--z-rule)}
.oa-ways b{font-weight:600;font-size:16px}
.oa-ways span{font-size:14.5px;line-height:1.55;color:var(--z-fg-2)}
.oa-track ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.oa-track li{padding-top:10px;border-top:3px solid var(--z-rule-strong);font-size:14px;color:var(--z-fg-3)}
.oa-track li[data-on]{border-color:var(--z-gold);color:var(--z-fg)}
@media (max-width:899px){.oa{grid-template-columns:minmax(0,1fr)}.oa-stage{position:static;order:-1;min-height:380px}}
@media (max-width:480px){.oa-docs{grid-template-columns:minmax(0,1fr)}.oa-letter{margin-top:0;min-height:0}.oa-sheet{min-height:0}.oa-name{font-size:20px}}

.al{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px clamp(24px,3.4vw,56px)}
.al>div{padding-top:16px;border-top:1px solid var(--z-rule-strong)}
.al dt{font-size:17.5px;font-weight:600;line-height:1.35}
.al dd{margin-top:7px;font-size:15.5px;line-height:1.6;color:var(--z-fg-2)}
@media (max-width:899px){.al{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:599px){.al{grid-template-columns:minmax(0,1fr);gap:22px}}

.ml{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;border-block:1px solid var(--z-rule-strong)}
.ml article{padding:26px clamp(20px,2.6vw,40px) 28px 0}
.ml article+article{padding-inline:clamp(20px,2.6vw,40px) 0;border-inline-start:1px solid var(--z-rule)}
.ml .z-body{margin-top:8px;max-width:48ch}
.ml-act{display:flex;align-items:center;flex-wrap:wrap;gap:12px 20px;margin-top:18px;font-size:30px}
.ml-act .pp-c{font-size:.45em}
[dir="rtl"] .ml article{padding:26px 0 28px clamp(20px,2.6vw,40px)}
[dir="rtl"] .ml article+article{padding-inline:clamp(20px,2.6vw,40px) 0}
@media (max-width:759px){.ml{grid-template-columns:minmax(0,1fr)}.ml article,.ml article+article,[dir="rtl"] .ml article,[dir="rtl"] .ml article+article{padding:22px 0 24px;border-inline-start:0}.ml article+article{border-top:1px solid var(--z-rule)}}
`;
