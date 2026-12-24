"use client";
// components/site/pages/more.tsx — CV examples, the AI tools compared, questions and answers, and contact.

import React from "react";
import Link from "next/link";
import { FAQ, faqs } from "@/lib/offer/faq";
import { L, type L10n } from "@/lib/offer/l10n";
import { START } from "@/lib/offer/nav";
import { PER_DAY, PLANS, SERVICE_PLANS, VERSIONS } from "@/lib/offer/plans";
import { servicePrice } from "@/lib/offer/services";
import { CONTACT_EMAIL, waLink } from "@/lib/site";
import AiNotice from "../AiNotice";
import CvShowcase from "../CvShowcase";
import Inside, { Shot } from "../Inside";
import { OneApplication } from "../Packages";
import RequestForm from "../RequestForm";
import SiteShell, { useSite } from "../SiteShell";
import { FaqList, PageHead, Price, RowLink, Rows, Section } from "../parts";

const Css = () => <style href="zenith-more" precedence="medium">{CSS}</style>;

// ── CV examples ──────────────────────────────────────────────────────────────

function Examples() {
  const { t, lang } = useSite();
  return (
    <>
      <div className="zs-paper"><CvShowcase lang={lang} /></div>
      <Section id="next" title={t(L("Yours starts from your own experience", "Le vôtre part de votre propre parcours", "سيرتك تبدأ من خبرتك أنت"))}>
        <Rows>
          <RowLink href="/cv/" name={t(L("CV writing", "Rédaction de CV", "كتابة السيرة"))} line={t(L("Written for the job you want, in the language you need.", "Écrit pour le poste visé, dans la langue voulue.", "مكتوبة للوظيفة التي تريدها وباللغة التي تحتاجها."))} value={<Price aed={servicePrice("cv-ats")} />} />
          <RowLink href="/cv/#design" name={t(L("Executive CV design", "Design de CV exécutif", "تصميم سيرة تنفيذية"))} line={t(L("Your CV in one of these designs.", "Votre CV dans l'un de ces designs.", "سيرتك بأحد هذه التصاميم."))} value={<Price aed={servicePrice("cv-design")} />} />
          <RowLink href="/pricing/" name={t(L("Packages", "Formules", "الباقات"))} line={t(L("CV, letter and photo together, with the AI job agent.", "CV, lettre et photo ensemble, avec l'agent emploi IA.", "السيرة والخطاب والصورة معاً، مع وكيل الوظائف."))} />
        </Rows>
      </Section>
    </>
  );
}

// ── AI tools ─────────────────────────────────────────────────────────────────

const AI = {
  h: L("Start free. Pay for the writing.", "Commencez gratuitement. Payez la rédaction.", "ابدأ مجاناً، وادفع مقابل الكتابة."),
  lede: L("Three tools work together: one checks your CV, one finds and prepares applications, one gets you ready for the interview.", "Trois outils qui se complètent : l'un vérifie votre CV, l'un trouve et prépare vos candidatures, l'un vous entraîne à l'entretien.", "ثلاث أدوات متكاملة: واحدة تفحص سيرتك، وواحدة تجد الوظائف وتجهّز الطلبات، وواحدة تعدّك للمقابلة."),
  tableH: L("What is free, and what a package adds", "Ce qui est gratuit, et ce qu'ajoute une formule", "ما هو مجاني وما تضيفه الباقة"),
  what: L("What it does", "Ce que cela fait", "ما الذي تفعله"), free: L("Free for everyone", "Gratuit pour tous", "مجاني للجميع"), pack: L("With a package", "Avec une formule", "مع باقة"),
  yes: L("Yes", "Oui", "نعم"), no: L("No", "Non", "لا"),
  agentH: L("How the job agent works", "Comment travaille l'agent emploi", "كيف يعمل وكيل الوظائف"),
  open: L("Open the agent", "Ouvrir l'agent", "افتح الوكيل"), xray: L("Run the X-Ray", "Lancer la radiographie", "ابدأ الفحص"),
  coachH: L("The interview coach", "Le coach d'entretien", "مدرّب المقابلات"),
  coachT: L("An animated interviewer asks about your role in English, French or Arabic, listens to your answer by voice or by typing, and follows up on what you said. You get a report scored on eight criteria, with what to work on next. It follows fixed rules and judges your words, not your voice, accent or face.", "Un recruteur animé vous interroge sur votre métier en français, anglais ou arabe, écoute votre réponse à voix haute ou par écrit, et rebondit sur ce que vous avez dit. Vous recevez un rapport noté sur huit critères, avec les points à travailler. Il suit des règles fixes et juge vos mots, pas votre voix, votre accent ni votre visage.", "يسألك محاوِر متحرك عن وظيفتك بالعربية أو الإنجليزية أو الفرنسية، ويستمع إلى إجابتك بالصوت أو الكتابة ويتابع ما قلته. تحصل على تقرير وفق ثمانية معايير مع ما تعمل عليه بعدها. يتبع قواعد ثابتة ويحكم على كلماتك لا على صوتك أو لهجتك أو وجهك."),
  coachP: L("In every package from Career Advantage, or for 30 days on its own.", "Dans chaque formule dès Avantage Carrière, ou seul pendant 30 jours.", "في كل باقة ابتداءً من الميزة المهنية، أو وحده لمدة 30 يوماً."),
  tryIt: L("Try one interview free", "Essayer un entretien gratuit", "جرّب مقابلة مجانية"), buy: L("Buy the coach", "Acheter le coach", "اشترِ المدرّب"),
  photo: L("Your profile photo can be enhanced with AI too, by us.", "Nous améliorons aussi votre photo de profil par IA.", "ونحسّن صورتك الشخصية بالذكاء الاصطناعي أيضاً."), photoA: L("See examples", "Voir des exemples", "شاهد أمثلة"),
};
const ap = PLANS.foundation.applications, top = PLANS.apex.applications;
const TABLE: { name: L10n; free: L10n | boolean; pack: L10n | boolean }[] = [
  { name: L("CV X-Ray: seven checks on your CV, in your browser", "Radiographie de CV : sept vérifications, dans votre navigateur", "فحص السيرة: سبعة فحوص داخل متصفحك"), free: true, pack: true },
  { name: L("Search public job sources", "Chercher dans des sources d'offres publiques", "البحث في مصادر الوظائف العامة"), free: true, pack: true },
  { name: L("Rank every listing against your CV, with reasons", "Classer chaque annonce selon votre CV, avec les raisons", "ترتيب كل إعلان حسب سيرتك مع الأسباب"), free: true, pack: true },
  { name: L("Track applications and follow-ups", "Suivre les candidatures et les relances", "متابعة الطلبات والمراجعات"), free: true, pack: true },
  { name: L("Letter from a template, without AI", "Lettre à partir d'un modèle, sans IA", "خطاب من قالب دون ذكاء اصطناعي"), free: true, pack: true },
  { name: L("AI reads your best matches and says where to apply first", "L'IA lit vos meilleures offres et dit où postuler d'abord", "يقرأ الذكاء الاصطناعي أفضل الوظائف ويقول أين تقدّم أولاً"), free: false, pack: L("Five times a day", "Cinq fois par jour", "خمس مرات يومياً") },
  { name: L(`AI writes a complete CV and letter for a job, in up to ${VERSIONS} versions`, `L'IA écrit un CV complet et une lettre pour une offre, en ${VERSIONS} versions au plus`, `يكتب الذكاء الاصطناعي سيرة كاملة وخطاباً لوظيفة، بما يصل إلى ${VERSIONS} نسخ`), free: false, pack: L(`${ap} to ${top}, by package`, `De ${ap} à ${top}, selon la formule`, `من ${ap} إلى ${top} حسب الباقة`) },
  { name: L("Applications emailed for you, once you approve", "Candidatures envoyées par e-mail, après votre accord", "إرسال الطلبات بالبريد بعد موافقتك"), free: false, pack: L(`Up to ${PER_DAY} a day, when the listing gives an address`, `Jusqu'à ${PER_DAY} par jour, quand l'annonce donne une adresse`, `حتى ${PER_DAY} يومياً حين يذكر الإعلان عنواناً`) },
  { name: L("Your work on all your devices, encrypted", "Votre travail sur tous vos appareils, chiffré", "عملك على كل أجهزتك مشفَّراً"), free: false, pack: true },
  { name: L("Interview coach", "Coach d'entretien", "مدرّب المقابلات"), free: L("One interview", "Un entretien", "مقابلة واحدة"), pack: L("From Career Advantage", "Dès Avantage Carrière", "ابتداءً من الميزة المهنية") },
];

function AiTools() {
  const { t, lang, buy, price } = useSite();
  const cell = (v: L10n | boolean) => (typeof v === "boolean" ? <span data-no={!v || undefined}>{t(v ? AI.yes : AI.no)}</span> : <>{t(v)}</>);
  return (
    <>
      <Css />
      <PageHead title={t(AI.h)} lede={t(AI.lede)}><Link className="z-btn z-btn-primary" href="/x-ray/">{t(AI.xray)}</Link><Link className="z-btn z-btn-quiet" href="/agent/">{t(AI.open)}</Link></PageHead>
      <Section id="compare" title={t(AI.tableH)}>
        <AiNotice lang={lang} kind="tool" />
        <table className="mt">
          <thead><tr><th scope="col">{t(AI.what)}</th><th scope="col">{t(AI.free)}</th><th scope="col">{t(AI.pack)}</th></tr></thead>
          <tbody>{TABLE.map(r => <tr key={r.name.en}><th scope="row">{t(r.name)}</th><td>{cell(r.free)}</td><td>{cell(r.pack)}</td></tr>)}</tbody>
        </table>
        <p className="mt-more"><Link className="z-btn z-btn-primary" href="/pricing/">{t(L("Compare the packages", "Comparer les formules", "قارن الباقات"))}</Link></p>
      </Section>
      <Section id="agent" title={t(AI.agentH)} side={<Link className="z-btn z-btn-quiet" href="/agent/">{t(AI.open)}</Link>}><OneApplication /><div className="mt-look"><Inside ids={["reads", "list"]} /></div></Section>
      <Section id="coach" title={t(AI.coachH)} tone="paper">
        <div className="mc"><Shot id="coach" />
          <div><p className="mc-t">{t(AI.coachT)}</p><p className="z-body">{t(AI.coachP)}</p><p className="mc-p"><Price aed={servicePrice("coach-30")} /></p>
            <p className="mc-a"><Link className="z-btn z-btn-primary" href="/agent/#interview">{t(AI.tryIt)}</Link><button type="button" className="z-btn z-btn-quiet" onClick={() => buy({ items: ["coach-30"] })}>{t(AI.buy)}</button></p></div></div>
      </Section>
      <Section id="questions" title={t(L("Questions", "Questions", "أسئلة"))} intro={t(L("The agent on its own, without a package: {n} applications and the coach for {d} days, {p}.", "L'agent seul, sans formule : {n} candidatures et le coach pendant {d} jours, {p}.", "الوكيل وحده دون باقة: {n} طلباً والمدرّب لمدة {d} يوماً، {p}."), { n: SERVICE_PLANS["pro-30"].applications, d: SERVICE_PLANS["pro-30"].days, p: price(servicePrice("pro-30")) })}>
        <FaqList items={faqs("xray", "agent", "applications", "sources", "ai-drafts", "coach", "assessments", "privacy-tools")} />
        <p className="mt-more z-body">{t(AI.photo)} <Link className="z-link" href="/linkedin/#photo">{t(AI.photoA)}</Link></p>
      </Section>
    </>
  );
}

// ── Questions and answers ────────────────────────────────────────────────────

function Faqs() {
  const { t } = useSite();
  return (
    <>
      <Css />
      <PageHead title={t(L("Questions, answered plainly.", "Des réponses claires.", "أسئلة وإجابات واضحة."))} lede={t(L("By topic. If yours isn't here, ask us and we'll answer it.", "Par sujet. Si la vôtre n'y est pas, posez-la-nous.", "حسب الموضوع. إن لم تجد سؤالك فاسألنا ونجيبك."))}>
        <Link className="z-btn z-btn-quiet" href="/contact/">{t(L("Ask a question", "Poser une question", "اطرح سؤالاً"))}</Link>
      </PageHead>
      <div className="z-wrap z-wrap-wide mf">
        <nav aria-label={t(L("Topics", "Sujets", "المواضيع"))}><ul>{FAQ.map(x => <li key={x.id}><a href={`#t-${x.id}`}>{t(x.name)}</a></li>)}</ul></nav>
        <div>{FAQ.map(x => <section key={x.id} id={`t-${x.id}`} aria-labelledby={`h-${x.id}`}><h2 id={`h-${x.id}`} className="z-h3">{t(x.name)}</h2><FaqList items={x.items} /></section>)}</div>
      </div>
    </>
  );
}

// ── Contact ──────────────────────────────────────────────────────────────────

const K = {
  h: L("Tell us what you need.", "Dites-nous ce qu'il vous faut.", "أخبرنا بما تحتاجه."),
  lede: L("Write to us in English, French or Arabic. We usually answer within one working day.", "Écrivez-nous en français, anglais ou arabe. Nous répondons en général sous un jour ouvré.", "راسلنا بالعربية أو الإنجليزية أو الفرنسية. نردّ خلال يوم عمل واحد عادةً."),
  formH: L("Ask a question, or for a recommendation", "Poser une question, ou demander un conseil", "اطرح سؤالاً أو اطلب توصية"),
  topic: L("What is it about?", "De quoi s'agit-il ?", "عمّ يدور سؤالك؟"), msg: L("Your message", "Votre message", "رسالتك"),
  hint: L("For a recommendation: the job you have, the one you want, and what you already have ready.", "Pour un conseil : votre poste actuel, celui que vous visez, et ce que vous avez déjà.", "للتوصية: وظيفتك الحالية والتي تريدها وما هو جاهز لديك."),
  goH: L("Or go straight to it", "Ou allez droit au but", "أو انتقل مباشرة"),
  nextH: L("What happens next", "La suite", "ماذا يحدث بعد ذلك"),
};
const TOPICS = [
  { v: "recommendation", name: L("Which service or package fits me", "Quel service ou quelle formule me convient", "أي خدمة أو باقة تناسبني") },
  { v: "order", name: L("An order I have placed", "Une commande passée", "طلب قدّمته") },
  { v: "agent", name: L("The AI job agent or the interview coach", "L'agent emploi IA ou le coach d'entretien", "وكيل الوظائف أو مدرّب المقابلات") },
  { v: "website", name: L("A website for my business", "Un site pour mon entreprise", "موقع لشركتي") },
  { v: "upgrade", name: L("Changing or upgrading my package", "Changer de formule", "تغيير باقتي أو ترقيتها") },
  { v: "other", name: L("Something else", "Autre chose", "شيء آخر") },
];
const NEXT: [L10n, L10n][] = [
  [L("You asked a question", "Vous avez posé une question", "طرحت سؤالاً"), L("We answer by email or WhatsApp. If a service fits, we name it with its price. Nothing is charged until you choose.", "Nous répondons par e-mail ou WhatsApp. Si un service convient, nous l'indiquons avec son prix. Rien n'est débité avant votre choix.", "نجيب بالبريد أو واتساب. وإن ناسبتك خدمة نسمّيها بسعرها. ولا يُخصم شيء قبل اختيارك.")],
  [L("You bought something", "Vous avez acheté", "اشتريت خدمة"), L("Your confirmation page and email link to a short brief. That is where your CV and your targets go, not this form.", "Votre page de confirmation et votre e-mail mènent à un court brief. C'est là que vont votre CV et vos cibles, pas dans ce formulaire.", "تقودك صفحة التأكيد والبريد إلى نموذج قصير. هناك ترسل سيرتك وأهدافك، لا في هذا النموذج.")],
  [L("You want a business website", "Vous voulez un site d'entreprise", "تريد موقعاً لشركتك"), L("We ask about your business, your content and your deadline, then send a quote for your project.", "Nous vous interrogeons sur votre activité, vos contenus et votre délai, puis envoyons un devis.", "نسأل عن نشاطك ومحتواك وموعدك، ثم نرسل عرض سعر لمشروعك.")],
];

function Contact() {
  const { t } = useSite();
  return (
    <>
      <Css />
      <PageHead title={t(K.h)} lede={t(K.lede)}>
        <a className="z-btn z-btn-primary" href={waLink(t(L("Hello Zenith Dubai CV.", "Bonjour Zenith Dubai CV.", "مرحباً Zenith Dubai CV.")))} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a className="z-link" href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
      </PageHead>
      <Section id="ask" title={t(K.formH)}>
        <RequestForm subject="Question from the contact page" fields={[
          { id: "topic", label: K.topic, kind: "select", options: TOPICS, value: "recommendation" },
          { id: "message", label: K.msg, kind: "area", required: true, hint: K.hint },
        ]} />
      </Section>
      <Section id="start" title={t(K.goH)}><Rows>{START.slice(0, 4).map(s => <RowLink key={s.href} href={s.href} name={t(s.name)} line={s.line ? t(s.line) : ""} />)}<RowLink href="/order/brief/" name={t(L("Send the brief for my order", "Envoyer le brief de ma commande", "أرسل معلومات طلبي"))} line={t(L("For orders already paid", "Pour les commandes déjà réglées", "للطلبات المدفوعة"))} /></Rows></Section>
      <Section id="next" title={t(K.nextH)}><dl className="al3">{NEXT.map(([a, b]) => <div key={a.en}><dt>{t(a)}</dt><dd>{t(b)}</dd></div>)}</dl></Section>
    </>
  );
}

const VIEWS = { "/cv-examples/": Examples, "/ai-tools/": AiTools, "/faq/": Faqs, "/contact/": Contact } as const;
export default function MorePage({ path }: { path: keyof typeof VIEWS }) {
  const View = VIEWS[path];
  return <SiteShell current={path}><View /></SiteShell>;
}

const CSS = `
.mt-look{margin-top:clamp(44px,5.4vw,80px)}
.mt{width:100%;border-collapse:collapse;table-layout:fixed}
.mt th,.mt td{padding:15px 16px 15px 0;text-align:start;vertical-align:top;font-weight:400;font-size:16px;line-height:1.5;border-bottom:1px solid var(--z-rule)}
[dir="rtl"] .mt th,[dir="rtl"] .mt td{padding:15px 0 15px 16px}
.mt thead th{font-size:15px;font-weight:600;border-bottom:1px solid var(--z-rule-strong)}
.mt thead th:first-child{width:52%}
.mt td{color:var(--z-gold-text)}
.mt [data-no]{color:var(--z-fg-3)}
.mt-more{margin-top:30px}
.mc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,4.4vw,68px);align-items:center}
.mc-t{margin-bottom:22px;font-family:var(--font-serif),Georgia,serif;font-size:clamp(20px,1.75vw,24px);line-height:1.5;text-wrap:pretty}
[dir="rtl"] .mc-t{font-family:var(--font-arabic-serif),var(--font-arabic),serif;line-height:1.8}
.mc-p{margin-top:10px;font-size:38px;line-height:1.1}
.mc-a{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}
.mf{display:grid;grid-template-columns:220px minmax(0,1fr);gap:clamp(28px,5vw,80px);padding-bottom:clamp(72px,9vw,128px);align-items:start}
.mf nav{position:sticky;top:104px}
.mf nav ul{list-style:none;margin:0;padding:0;display:grid}
.mf nav a{display:block;padding:9px 0;color:var(--z-fg-2);text-decoration:none;font-size:15.5px;line-height:1.4}
.mf nav a:hover{color:var(--z-gold-text)}
.mf section{scroll-margin-top:92px}
.mf section+section{margin-top:52px}
.mf h2{margin-bottom:16px}
.al3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px clamp(24px,3.4vw,56px)}
.al3>div{padding-top:16px;border-top:1px solid var(--z-rule-strong)}
.al3 dt{font-size:17.5px;font-weight:600}
.al3 dd{margin-top:7px;font-size:15.5px;line-height:1.6;color:var(--z-fg-2)}
@media (max-width:859px){.mc,.al3{grid-template-columns:minmax(0,1fr)}.mf{grid-template-columns:minmax(0,1fr)}.mf nav{position:static}.mf nav ul{display:flex;flex-wrap:wrap;gap:0 18px}}
@media (max-width:599px){.mt th,.mt td{font-size:14.5px;padding-inline-end:10px!important}.mt thead th:first-child{width:46%}}
`;
