"use client";
// components/site/pages/career.tsx — the career service pages: CV, LinkedIn, cover letters, personal branding, coaching,
// and the page that gathers them. Each one answers the same questions in its own way: what you receive, what it costs,
// how to buy it, and which package already holds it.

import React from "react";
import Link from "next/link";
import { CV_CONCEPTS } from "@/lib/cv-concepts";
import { quotePackage } from "@/lib/checkout/catalog";
import { faqs } from "@/lib/offer/faq";
import { L, type L10n } from "@/lib/offer/l10n";
import { NAV } from "@/lib/offer/nav";
import { PLANS, nApps } from "@/lib/offer/plans";
import { INFO, servicePrice, type ServiceId } from "@/lib/offer/services";
import { PACKAGES, packagePrice, type PackageDef } from "@/lib/packages";
import { ScaledCv } from "../CvDocument";
import JourneyStory from "../JourneyStory";
import PhotoSection from "../PhotoSection";
import SiteShell, { useSite } from "../SiteShell";
import { FaqList, FindPackage, PageHead, Price, RowLink, Rows, Section, Spec, Steps } from "../parts";

const C = {
  buy: L("Buy {name}", "Acheter : {name}", "اشترِ {name}"),
  get: L("You receive", "Vous recevez", "تستلم"),
  draft: L("First draft", "Première version", "المسودة الأولى"), draftV: L("48 hours after your brief", "48 heures après votre brief", "48 ساعة بعد معلوماتك"),
  changes: L("Changes", "Modifications", "التعديلات"), changesV: L("30 days after delivery", "30 jours après la livraison", "30 يوماً بعد التسليم"),
  refund: L("Refund", "Remboursement", "الاسترداد"), refundV: L("In full within 7 days", "Intégral sous 7 jours", "كاملاً خلال 7 أيام"),
  lang: L("Language", "Langue", "اللغة"), langV: L("The one you need", "Celle qu'il vous faut", "التي تحتاجها"),
  inH: L("Also part of a package", "Aussi dans une formule", "ضمن الباقات أيضاً"), after: L("After you pay", "Après le paiement", "بعد الدفع"), q: L("Questions", "Questions", "أسئلة"),
  example: L("An example. The person and the figures are invented.", "Un exemple. La personne et les chiffres sont inventés.", "مثال. الشخص والأرقام غير حقيقية."),
};

const terms = (t: (v: L10n) => string): [string, React.ReactNode][] => [[t(C.draft), t(C.draftV)], [t(C.changes), t(C.changesV)], [t(C.refund), t(C.refundV)]];

/** The packages that hold a service, as rows. */
function InPackages({ from }: { from: PackageDef["key"] }) {
  const { t } = useSite();
  const i = PACKAGES.findIndex(p => p.key === from);
  return <Rows>{PACKAGES.slice(i, i + 3).map(p => <RowLink key={p.key} href={`/pricing/${p.slug}/`} name={t(p.name)} line={t(p.line)} value={<Price aed={packagePrice(p.key)} />} />)}</Rows>;
}

function Buy({ id, quiet }: { id: ServiceId; quiet?: boolean }) {
  const { t, buy } = useSite();
  return <button type="button" className={`z-btn z-btn-block ${quiet ? "z-btn-quiet" : "z-btn-primary"}`} onClick={() => buy({ items: [id] })}>{t(C.buy, { name: t(INFO[id].name) })}</button>;
}

/** Two or three things that can be bought here, side by side: what each holds and what it costs. */
function Offers({ ids }: { ids: ServiceId[] }) {
  const { t } = useSite();
  return (
    <ul className="cs-of" data-n={ids.length}>
      {ids.map((id, i) => (
        <li key={id} id={`offer-${id}`}>
          <h3 className="z-serif">{t(INFO[id].name)}</h3>
          <p className="cs-of-p"><Price aed={servicePrice(id)} /></p>
          <ul>{INFO[id].get.map(g => <li key={g.en}>{t(g)}</li>)}</ul>
          {INFO[id].not && <p className="z-small">{t(INFO[id].not!)}</p>}
          <Buy id={id} quiet={i > 0} />
        </li>
      ))}
    </ul>
  );
}

const Css = () => <style href="zenith-career" precedence="medium">{CSS}</style>;

// ── CV ───────────────────────────────────────────────────────────────────────

const EDITS: { before: L10n; after: L10n; why: L10n }[] = [
  { before: L("Responsible for the daily running of restaurants and staff.", "Responsable de la gestion quotidienne des restaurants et du personnel.", "مسؤولة عن التشغيل اليومي للمطاعم والموظفين."), after: L("Run nine outlets and a team of 240, with AED 96m in annual revenue.", "Dirige neuf points de vente et une équipe de 240 personnes, pour 96 M AED de chiffre d'affaires annuel.", "أدير تسعة منافذ وفريقاً من 240 شخصاً بإيرادات سنوية 96 مليون درهم."), why: L("Lead with scope: outlets, team, revenue.", "Commencer par l'envergure : points de vente, équipe, chiffre d'affaires.", "ابدأ بحجم المسؤولية: المنافذ والفريق والإيرادات.") },
  { before: L("Helped to reduce costs.", "A participé à la réduction des coûts.", "ساعدت في خفض التكاليف."), after: L("Brought food cost from 31% to 27.5% through menu engineering.", "A ramené le coût matière de 31 % à 27,5 % grâce au menu engineering.", "خفضت كلفة الطعام من 31% إلى 27.5% عبر هندسة القائمة."), why: L("Replace effort with a result you can measure.", "Remplacer l'effort par un résultat mesurable.", "استبدل الجهد بنتيجة يمكن قياسها.") },
  { before: L("Worked on backend services for the mobile app.", "A travaillé sur les services backend de l'application mobile.", "عملت على الخدمات الخلفية لتطبيق الهاتف."), after: L("Rebuilt the payments API in Go, cutting checkout time from 4.2 s to 1.1 s.", "A refait l'API de paiement en Go, ramenant le temps de paiement de 4,2 s à 1,1 s.", "أعدت بناء واجهة الدفع بلغة Go فانخفض زمن الدفع من 4.2 إلى 1.1 ثانية."), why: L("Name the tool and the change, then the number that proves it.", "Nommer l'outil et le changement, puis le chiffre qui le prouve.", "اذكر الأداة والتغيير ثم الرقم الذي يثبته.") },
];
const CV = {
  h: L("A CV written for the job you want.", "Un CV écrit pour le poste que vous visez.", "سيرة ذاتية مكتوبة للوظيفة التي تريدها."),
  lede: L("We rewrite your CV from what you have really done, around your results and the role you are aiming for. In English, French, Arabic or the language you need.", "Nous réécrivons votre CV à partir de ce que vous avez réellement accompli, autour de vos résultats et du poste visé. En français, anglais, arabe ou dans la langue voulue.", "نعيد كتابة سيرتك مما أنجزته فعلاً، حول نتائجك والوظيفة التي تستهدفها. بالعربية أو الإنجليزية أو الفرنسية أو اللغة التي تحتاجها."),
  better: L("CV Essentials adds a cover letter, your photo and {a} for AED {p}.", "CV Essentiel ajoute une lettre, votre photo et {a} pour {p} AED.", "تضيف باقة أساسيات السيرة خطاب تغطية وصورتك و{a} مقابل {p} درهماً."),
  see: L("See CV Essentials", "Voir CV Essentiel", "اطّلع على أساسيات السيرة"),
  editH: L("What changes, line by line", "Ce qui change, ligne par ligne", "ما الذي يتغيّر سطراً بسطر"), before: L("Before", "Avant", "قبل"), aft: L("After", "Après", "بعد"),
  twoH: L("Two formats for two readers", "Deux formats pour deux lecteurs", "صيغتان لقارئين مختلفين"),
  ats: L("ATS-friendly", "Compatible ATS", "متوافقة مع الفرز الآلي"), atsT: L("One column, standard headings and the words of your field, so application software reads it in the right order. The one to upload.", "Une colonne, des titres standard et les mots de votre métier, pour que les logiciels de candidature le lisent dans l'ordre. Celui à déposer en ligne.", "عمود واحد وعناوين قياسية وكلمات مجالك، لتقرأها أنظمة التقديم بالترتيب الصحيح. وهي التي ترفعها."),
  des: L("Executive design", "Design exécutif", "تصميم تنفيذي"), desT: L("The same content in a design from our collection, for the person who opens it: a referral, a recruiter, a meeting.", "Le même contenu dans un design de notre collection, pour la personne qui l'ouvre : une recommandation, un recruteur, un rendez-vous.", "المحتوى نفسه بتصميم من مجموعتنا لمن يفتحها: توصية أو مسؤول توظيف أو اجتماع."),
  all: L("Browse the full CV collection", "Parcourir toute la collection de CV", "تصفّح مجموعة السير كاملة"),
};
function Cv() {
  const { t, buy } = useSite();
  return (
    <>
      <Css />
      <PageHead title={t(CV.h)} lede={t(CV.lede)} aside={
        <Spec name={t(INFO["cv-ats"].name)} price={<Price aed={servicePrice("cv-ats")} />} rows={[[t(C.get), t(L("Your CV rewritten, ATS-friendly", "Votre CV réécrit, compatible ATS", "سيرتك مكتوبة من جديد ومتوافقة مع الفرز الآلي"))], [t(C.lang), t(C.langV)], ...terms(t)]}>
          <Buy id="cv-ats" /></Spec>}>
        <p className="cs-tip">{t(CV.better, { a: t(nApps(PLANS.foundation.applications)), p: packagePrice("foundation") })} <Link className="z-link" href="/pricing/cv-essentials/">{t(CV.see)}</Link></p>
      </PageHead>
      <Section id="edit" title={t(CV.editH)} tone="paper">
        <ol className="cs-ed">{EDITS.map(e => <li key={e.before.en}><p className="cs-ed-b"><span className="z-sr">{t(CV.before)}: </span><s>{t(e.before)}</s></p><p className="cs-ed-a z-serif"><span className="z-sr">{t(CV.aft)}: </span>{t(e.after)}</p><p className="cs-ed-w">{t(e.why)}</p></li>)}</ol>
        <p className="z-micro cs-note">{t(C.example)}</p>
      </Section>
      <Section id="design" title={t(CV.twoH)} side={<Link className="z-link" href="/cv-examples/">{t(CV.all)}</Link>}>
        <div className="cs-two">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <figure><span className="cs-page"><img src="/cv-samples/cv5-600.webp" alt="" width={600} height={849} loading="lazy" /></span><figcaption><h3 className="z-h3">{t(CV.ats)}</h3><p className="z-body">{t(CV.atsT)}</p><p className="cs-act"><Price aed={servicePrice("cv-ats")} /><button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => buy({ items: ["cv-ats"] })}>{t(L("Buy", "Acheter", "شراء"))}</button></p></figcaption></figure>
          <figure><span className="cs-page"><ScaledCv concept={CV_CONCEPTS.find(c => c.id === "maison")!} decorative /></span><figcaption><h3 className="z-h3">{t(CV.des)}</h3><p className="z-body">{t(CV.desT)}</p><p className="cs-act"><Price aed={servicePrice("cv-design")} /><button type="button" className="z-btn z-btn-quiet z-btn-small" onClick={() => buy({ items: ["cv-design"] })}>{t(L("Buy", "Acheter", "شراء"))}</button></p></figcaption></figure>
        </div>
        <p className="z-micro cs-note">{t(C.example)}</p>
      </Section>
      <Section id="packages" title={t(C.inH)}><InPackages from="foundation" /></Section>
      <Section id="after" title={t(C.after)}><Steps /></Section>
      <Section id="questions" title={t(C.q)}><FaqList items={faqs("who-writes", "real-experience", "ats", "languages", "guarantee", "revisions")} /></Section>
    </>
  );
}

// ── LinkedIn ─────────────────────────────────────────────────────────────────

const LI = {
  h: L("Easy to find, and clear once they do.", "Facile à trouver, et clair une fois trouvé.", "يسهل العثور عليك، ويتضح من أنت فوراً."),
  lede: L("Recruiters search LinkedIn by words, then decide in a few lines. We rewrite your profile for both moments.", "Les recruteurs cherchent sur LinkedIn par mots-clés, puis décident en quelques lignes. Nous réécrivons votre profil pour ces deux moments.", "يبحث مسؤولو التوظيف في لينكدإن بالكلمات ثم يقررون من بضعة أسطر. نعيد كتابة ملفك للحظتين معاً."),
  whatH: L("What we rewrite", "Ce que nous réécrivons", "ما الذي نعيد كتابته"),
  parts: [
    [L("Your headline", "Votre titre", "العنوان"), L("The 220 characters every search result shows. Your role, your field and what you are known for.", "Les 220 caractères visibles dans chaque résultat de recherche : votre poste, votre domaine et ce qui vous distingue.", "220 حرفاً تظهر في كل نتيجة بحث: وظيفتك ومجالك وما تُعرف به.")],
    [L("Your About section", "Votre section Infos", "قسم «حول»"), L("Who you are professionally, in your own voice, with the first two lines doing the work.", "Qui vous êtes professionnellement, avec votre voix, et deux premières lignes qui comptent.", "من أنت مهنياً وبصوتك، مع سطرين أولين يؤديان المهمة.")],
    [L("Your experience", "Vos expériences", "خبراتك"), L("Results for each role, saying the same thing as your CV.", "Des résultats pour chaque poste, en accord avec votre CV.", "نتائج لكل وظيفة، متناسقة مع سيرتك.")],
    [L("Your skills and keywords", "Vos compétences et mots-clés", "مهاراتك وكلماتك المفتاحية"), L("The words recruiters type for the job you want next.", "Les mots que tapent les recruteurs pour votre prochain poste.", "الكلمات التي يكتبها مسؤولو التوظيف لوظيفتك التالية.")],
  ] as [L10n, L10n][],
  pickH: L("Two ways to do it", "Deux façons de faire", "طريقتان"),
};
function LinkedIn() {
  const { t, lang } = useSite();
  return (
    <>
      <Css />
      <PageHead title={t(LI.h)} lede={t(LI.lede)} aside={
        <Spec name={t(INFO.linkedin.name)} price={<Price aed={servicePrice("linkedin")} />} rows={[[t(C.get), t(L("Your profile text, ready to paste", "Les textes de votre profil, prêts à coller", "نصوص ملفك جاهزة للنسخ"))], [t(C.lang), t(C.langV)], ...terms(t)]}><Buy id="linkedin" /></Spec>} />
      <Section id="what" title={t(LI.whatH)}><dl className="cs-parts">{LI.parts.map(([a, b]) => <div key={a.en}><dt className="z-serif">{t(a)}</dt><dd>{t(b)}</dd></div>)}</dl></Section>
      <Section id="choose" title={t(LI.pickH)} tone="paper"><Offers ids={["linkedin", "linkedin-full"]} /></Section>
      <div id="photo"><PhotoSection lang={lang} /></div>
      <Section id="packages" title={t(C.inH)}><InPackages from="growth" /></Section>
      <Section id="questions" title={t(C.q)}><FaqList items={faqs("li-difference", "li-password", "speed", "revisions", "refund")} /></Section>
    </>
  );
}

// ── Cover letters ────────────────────────────────────────────────────────────

const CLT = {
  h: L("One letter, written for one job.", "Une lettre, écrite pour une offre.", "خطاب واحد مكتوب لوظيفة واحدة."),
  lede: L("Send us the listing. We write the letter from your experience and what that employer asks for, to match your CV.", "Envoyez-nous l'annonce. Nous écrivons la lettre à partir de votre parcours et de ce que demande cet employeur, assortie à votre CV.", "أرسل لنا الإعلان، ونكتب الخطاب من خبرتك ومما يطلبه صاحب العمل، متناسقاً مع سيرتك."),
  exH: L("What a good one does", "Ce que fait une bonne lettre", "ما الذي يفعله الخطاب الجيد"),
  body: [
    [L("Your listing asks for someone who can open a flagship restaurant without losing the room in the first month.", "Votre annonce demande quelqu'un capable d'ouvrir un restaurant phare sans perdre la salle le premier mois.", "يطلب إعلانكم من يفتتح مطعماً رئيسياً دون أن يفقد أجواء الصالة في الشهر الأول."), L("Starts with their need, in their words.", "Commence par leur besoin, avec leurs mots.", "يبدأ بحاجتهم وبكلماتهم.")],
    [L("I opened two in Dubai. The second reached 260 covers a night in its sixth week, with a team I had hired and trained myself.", "J'en ai ouvert deux à Dubaï. Le second servait 260 couverts par soir dès la sixième semaine, avec une équipe que j'avais recrutée et formée.", "افتتحت مطعمين في دبي. بلغ الثاني 260 ضيفاً في الليلة في أسبوعه السادس بفريق وظّفته ودرّبته بنفسي."), L("Answers with one result, not a list.", "Répond par un résultat, pas par une liste.", "يجيب بنتيجة واحدة لا بقائمة.")],
    [L("I would like to show you the opening plan I used, and hear how you see your first ninety days.", "J'aimerais vous montrer le plan d'ouverture que j'ai utilisé et connaître votre vision des quatre-vingt-dix premiers jours.", "أود أن أعرض عليكم خطة الافتتاح التي استخدمتها وأسمع رؤيتكم للأيام التسعين الأولى."), L("Ends with something to talk about.", "Se termine par un sujet de conversation.", "ينتهي بما يستحق النقاش.")],
  ] as [L10n, L10n][],
  manyH: L("Applying to several jobs?", "Vous postulez à plusieurs offres ?", "تتقدّم إلى عدة وظائف؟"),
  many: L("The AI job agent writes a CV and a letter for each job you choose, from your own CV. Every package includes some, and you approve each one.", "L'agent emploi IA écrit un CV et une lettre pour chaque offre choisie, à partir de votre CV. Chaque formule en comprend, et vous validez chacune.", "يكتب وكيل الوظائف سيرة وخطاباً لكل وظيفة تختارها من سيرتك. وتشمل كل باقة عدداً منها، وتوافق على كل واحد."),
};
function Letters() {
  const { t } = useSite();
  return (
    <>
      <Css />
      <PageHead title={t(CLT.h)} lede={t(CLT.lede)} aside={
        <Spec name={t(INFO["cover-letter"].name)} price={<Price aed={servicePrice("cover-letter")} />} rows={[[t(C.get), t(L("One letter in Word", "Une lettre au format Word", "خطاب واحد بصيغة Word"))], [t(C.lang), t(C.langV)], ...terms(t)]}><Buy id="cover-letter" /></Spec>} />
      <Section id="example" title={t(CLT.exH)} tone="paper">
        <div className="cs-let">{CLT.body.map(([a, b]) => <React.Fragment key={a.en}><p className="cs-let-t">{t(a)}</p><p className="cs-let-n">{t(b)}</p></React.Fragment>)}</div>
        <p className="z-micro cs-note">{t(C.example)}</p>
      </Section>
      <Section id="packages" title={t(CLT.manyH)} intro={t(CLT.many)}><InPackages from="foundation" /></Section>
      <Section id="questions" title={t(C.q)}><FaqList items={faqs("applications", "ai-drafts", "real-experience", "languages", "speed", "revisions")} /></Section>
    </>
  );
}

// ── Personal branding ────────────────────────────────────────────────────────

const TOGETHER: ServiceId[] = ["narrative", "linkedin-full", "branding"];
const BR = {
  h: L("One clear position, everywhere they look.", "Un positionnement clair, partout où l'on vous cherche.", "تموضع واحد واضح أينما بحثوا عنك."),
  lede: L("Before a senior conversation, people read your profile, search your name and ask someone who knows you. Personal branding makes sure all three say the same thing.", "Avant un échange à haut niveau, on lit votre profil, on cherche votre nom et on interroge quelqu'un qui vous connaît. Le personal branding fait en sorte que les trois disent la même chose.", "قبل أي حديث على مستوى قيادي يقرأ الناس ملفك ويبحثون عن اسمك ويسألون من يعرفك. تضمن العلامة الشخصية أن يقول الثلاثة الشيء نفسه."),
  all: L("All three together", "Les trois ensemble", "الثلاثة معاً"), save: L("{p}% less than one by one", "{p} % de moins qu'à l'unité", "أقل بنسبة {p}% من الشراء المنفرد"),
  orderH: L("In this order", "Dans cet ordre", "بهذا الترتيب"),
  suite: L("For a senior move", "Pour un poste de direction", "لخطوة قيادية"),
};
function Branding() {
  const { t, buy } = useSite();
  const q = quotePackage(TOGETHER);
  return (
    <>
      <Css />
      <PageHead title={t(BR.h)} lede={t(BR.lede)} aside={
        <Spec name={t(BR.all)} price={<Price aed={q.total} />} rows={[...TOGETHER.map((id): [string, React.ReactNode] => [t(INFO[id].name), <Price key={id} aed={servicePrice(id)} />]), [t(L("Together", "Ensemble", "معاً")), t(BR.save, { p: Math.round(q.discount * 100) })]]}>
          <button type="button" className="z-btn z-btn-primary z-btn-block" onClick={() => buy({ items: TOGETHER })}>{t(L("Buy the three", "Acheter les trois", "اشترِ الثلاثة"))}</button></Spec>} />
      <Section id="order" title={t(BR.orderH)}><Offers ids={TOGETHER} /></Section>
      <Section id="packages" title={t(BR.suite)}><InPackages from="executive" /></Section>
      <Section id="questions" title={t(C.q)}><FaqList items={faqs("li-difference", "pf-what", "pf-business", "li-password", "refund")} /></Section>
    </>
  );
}

// ── Coaching ─────────────────────────────────────────────────────────────────

const CO = {
  h: L("Decide, tell the story, then practise it.", "Décider, raconter, puis s'entraîner.", "قرّر، واروِ قصتك، ثم تدرّب عليها."),
  lede: L("Three kinds of help for three moments: when you don't know what to aim for, when you can't explain your path, and when the interview is next week.", "Trois aides pour trois moments : quand vous ne savez pas quoi viser, quand vous peinez à expliquer votre parcours, et quand l'entretien est la semaine prochaine.", "ثلاثة أنواع من المساعدة لثلاث لحظات: حين لا تعرف ما تستهدف، وحين يصعب عليك شرح مسيرتك، وحين تكون المقابلة الأسبوع القادم."),
  talkH: L("One to one", "En tête-à-tête", "جلسات فردية"),
  ivH: L("Before the interview", "Avant l'entretien", "قبل المقابلة"), ivI: L("Practise alone with the coach as often as you like. From Career Automation, a specialist also works with you for 60 minutes.", "Entraînez-vous seul avec le coach autant que vous voulez. Dès Carrière Automatisée, un spécialiste travaille aussi avec vous pendant 60 minutes.", "تدرّب وحدك مع المدرّب كما تشاء. وابتداءً من أتمتة المسار المهني يعمل معك مختص لمدة 60 دقيقة."),
  readH: L("To read on your own", "À lire de votre côté", "للقراءة على مهلك"),
  try: L("Try one interview free", "Essayer un entretien gratuit", "جرّب مقابلة مجانية"),
};
function Coaching() {
  const { t } = useSite();
  return (
    <>
      <Css />
      <PageHead title={t(CO.h)} lede={t(CO.lede)}><Link className="z-btn z-btn-primary" href="/agent/#interview">{t(CO.try)}</Link></PageHead>
      <Section id="sessions" title={t(CO.talkH)}><Offers ids={["strategy", "narrative"]} /></Section>
      <Section id="interviews" title={t(CO.ivH)} intro={t(CO.ivI)} tone="paper"><Offers ids={["coach-30"]} /></Section>
      <Section id="global-horizon" title={t(CO.readH)}>
        <div className="cs-book">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/the-global-horizon.webp" alt="" loading="lazy" />
          <Offers ids={["ebook"]} />
        </div>
      </Section>
      <Section id="packages" title={t(C.inH)}><InPackages from="growth" /></Section>
      <Section id="questions" title={t(C.q)}><FaqList items={faqs("coach", "assessments", "speed", "refund")} /></Section>
    </>
  );
}

// ── All of them ──────────────────────────────────────────────────────────────

const HUB = {
  h: L("Everything between you and the next role.", "Tout ce qui vous sépare du prochain poste.", "كل ما بينك وبين وظيفتك التالية."),
  lede: L("Buy one service, or a package that holds several and opens the AI job agent. Not sure? Start with the free X-Ray of your CV.", "Achetez un service, ou une formule qui en réunit plusieurs et ouvre l'agent emploi IA. Vous hésitez ? Commencez par la radiographie gratuite de votre CV.", "اشترِ خدمة واحدة، أو باقة تضم عدة خدمات وتفتح وكيل الوظائف. لست متأكداً؟ ابدأ بفحص سيرتك المجاني."),
  xray: L("Run the free X-Ray", "Lancer la radiographie gratuite", "ابدأ الفحص المجاني"),
  svc: L("The services", "Les services", "الخدمات"), find: L("Find the package that fits", "Trouver la formule qui convient", "اعثر على الباقة المناسبة"),
};
const FROM: Record<string, number> = { "/cv/": servicePrice("cv-design"), "/linkedin/": servicePrice("linkedin"), "/cover-letters/": servicePrice("cover-letter"), "/branding/": servicePrice("linkedin-full"), "/coaching/": servicePrice("ebook") };
function Hub() {
  const { t, lang } = useSite();
  const links = NAV.find(n => n.id === "career")!.links!;
  return (
    <>
      <PageHead title={t(HUB.h)} lede={t(HUB.lede)}><Link className="z-btn z-btn-primary" href="/pricing/">{t(L("See the packages", "Voir les formules", "عرض الباقات"))}</Link><Link className="z-btn z-btn-quiet" href="/x-ray/">{t(HUB.xray)}</Link></PageHead>
      <Section id="services" title={t(HUB.svc)}><Rows>{links.map(x => <RowLink key={x.href} href={x.href} name={t(x.name)} line={x.line ? t(x.line) : ""} value={<><small>{t(L("From", "Dès", "من"))} </small><Price aed={FROM[x.href]} /></>} />)}</Rows></Section>
      <JourneyStory lang={lang} />
      <Section id="find" title={t(HUB.find)}><FindPackage /></Section>
      <Section id="questions" title={t(C.q)}><FaqList items={faqs("which-package", "one-service", "who-writes", "applications", "speed", "refund")} /></Section>
    </>
  );
}

const VIEWS = { "/cv/": Cv, "/linkedin/": LinkedIn, "/cover-letters/": Letters, "/branding/": Branding, "/coaching/": Coaching, "/career/": Hub } as const;
export default function CareerPage({ path }: { path: keyof typeof VIEWS }) {
  const View = VIEWS[path];
  return <SiteShell current={path}><View /></SiteShell>;
}

const CSS = `
.cs-tip{flex-basis:100%;max-width:54ch;padding-inline-start:14px;border-inline-start:2px solid var(--z-gold);font-size:16px;line-height:1.6;color:var(--z-fg-2)}
.cs-note{margin-top:22px}
.cs-ed{list-style:none;margin:0;padding:0;border-top:1px solid var(--z-rule-strong)}
.cs-ed li{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:8px clamp(24px,4vw,64px);padding:28px 0;border-bottom:1px solid var(--z-rule);align-items:baseline}
.cs-ed-b{grid-row:1/3;font-size:16.5px;line-height:1.55;color:var(--z-fg-3)}
.cs-ed-b s{text-decoration-color:var(--z-gold);text-decoration-thickness:2px}
.cs-ed-a{font-size:clamp(22px,2.4vw,33px);line-height:1.28;text-wrap:pretty}
[dir="rtl"] .cs-ed-a{line-height:1.6;font-size:clamp(20px,2vw,28px)}
.cs-ed-w{font-size:15px;line-height:1.55;color:var(--z-gold-text)}
.cs-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,5vw,80px)}
.cs-two figure{margin:0;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(18px,2.4vw,32px);align-items:start}
.cs-page{display:block;background:#fff;overflow:hidden;box-shadow:0 24px 50px -30px rgba(0,0,0,.8)}
.cs-page img{display:block;width:100%;height:auto}
.cs-two .z-body{margin-top:8px}
.cs-act{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin-top:18px;font-size:27px}
.cs-parts{border-top:1px solid var(--z-rule-strong)}
.cs-parts>div{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:8px clamp(24px,4vw,64px);padding:24px 0;border-bottom:1px solid var(--z-rule);align-items:baseline}
.cs-parts dt{font-size:clamp(22px,2.2vw,30px);line-height:1.25;font-weight:500}
[dir="rtl"] .cs-parts dt{font-weight:700}
.cs-parts dd{font-size:17px;line-height:1.6;color:var(--z-fg-2);max-width:56ch}
.cs-of{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));border-block:1px solid var(--z-rule-strong)}
.cs-of>li{display:flex;flex-direction:column;padding:28px clamp(20px,2.6vw,40px) 30px}
.cs-of>li:first-child{padding-inline-start:0}
.cs-of>li:last-child{padding-inline-end:0}
.cs-of>li+li{border-inline-start:1px solid var(--z-rule)}
.cs-of h3{font-size:clamp(23px,2.2vw,30px);line-height:1.2;font-weight:500;text-wrap:balance}
[dir="rtl"] .cs-of h3{font-weight:700}
.cs-of-p{margin-top:10px;font-size:34px;line-height:1.1}
.cs-of li ul{list-style:none;margin:20px 0 16px;padding:16px 0 0;border-top:1px solid var(--z-rule);display:grid;gap:9px}
.cs-of li li{font-size:16px;line-height:1.55;color:var(--z-fg-2)}
.cs-of .z-small{margin-bottom:16px}
.cs-of .z-btn{margin-top:auto}
.cs-of[data-n="1"]{max-width:620px}
.cs-let{display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:26px clamp(24px,4vw,64px);align-items:start;border-top:1px solid var(--z-rule-strong);padding-top:32px}
.cs-let-t{font-family:var(--font-serif),Georgia,serif;font-size:clamp(20px,2vw,28px);line-height:1.45;text-wrap:pretty}
[dir="rtl"] .cs-let-t{font-family:var(--font-arabic-serif),var(--font-arabic),serif;line-height:1.75}
.cs-let-n{padding-top:8px;font-size:15.5px;line-height:1.55;color:var(--z-gold-text)}
.cs-book{display:grid;grid-template-columns:240px minmax(0,1fr);gap:clamp(28px,5vw,72px);align-items:center}
.cs-book img{width:100%;height:auto;box-shadow:0 24px 50px -30px rgba(0,0,0,.8)}
@media (max-width:899px){.cs-two{grid-template-columns:minmax(0,1fr)}.cs-of>li,.cs-of>li:first-child,.cs-of>li:last-child{padding-inline:0}.cs-of>li+li{border-inline-start:0;border-top:1px solid var(--z-rule)}}
@media (max-width:699px){.cs-ed li,.cs-parts>div,.cs-let{grid-template-columns:minmax(0,1fr)}.cs-ed-b{grid-row:auto}.cs-let{gap:6px}.cs-let-n{margin-bottom:22px}.cs-book{grid-template-columns:minmax(0,1fr)}.cs-book img{max-width:200px}}
@media (max-width:479px){.cs-two figure{grid-template-columns:minmax(0,1fr)}.cs-page{max-width:300px}}
`;
