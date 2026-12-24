"use client";
// components/site/pages/HomePage.tsx — the homepage as a way in, not a catalogue: what Zenith does, the three ways to
// work with us, then one short section for each, each leading to its own page. Everything it says is read from the same
// definitions as those pages.

import { useEffect, useState } from "react";
import Link from "next/link";
import { CV_CONCEPTS } from "@/lib/cv-concepts";
import { CONCEPTS } from "@/lib/showcase/catalog";
import { PORTFOLIOS, preview } from "@/lib/portfolios";
import { L, type L10n } from "@/lib/offer/l10n";
import { MOVED, START } from "@/lib/offer/nav";
import { PORTFOLIO_FROM, WEBSITE_FROM, servicePrice, type ServiceId } from "@/lib/offer/services";
import { ScaledCv } from "../CvDocument";
import HeroDrawing from "../HeroDrawing";
import { PackageBoard } from "../Packages";
import SiteShell, { useSite } from "../SiteShell";
import { P, Price, RowLink, Rows, Section } from "../parts";

const T = {
  chooseH: L("What would you like to build?", "Que souhaitez-vous construire ?", "ماذا تود أن تبني؟"),
  careerH: L("Career services", "Services carrière", "الخدمات المهنية"),
  careerI: L("Bought one at a time, or together in a package.", "À l'unité, ou réunis dans une formule.", "منفردة، أو مجتمعة في باقة."),
  cvH: L("CVs shaped for the reader they will meet", "Des CV pensés pour le lecteur qu'ils rencontreront", "سير مصمّمة لمن سيقرؤها"),
  cvI: L("Five of forty-two examples. The people, employers and figures in them are invented.", "Cinq exemples sur quarante-deux. Les personnes, employeurs et chiffres sont inventés.", "خمسة من اثنين وأربعين مثالاً. الأشخاص وجهات العمل والأرقام فيها غير حقيقية."),
  cvAll: L("See the full collection", "Voir toute la collection", "شاهد المجموعة كاملة"),
  pkH: L("Four packages, one AI job agent", "Quatre formules, un agent emploi IA", "أربع باقات ووكيل وظائف واحد"),
  pkI: L("A specialist writes your CV. The agent then writes an application for each job you choose, and you approve every one.", "Un spécialiste écrit votre CV. L'agent écrit ensuite une candidature pour chaque offre choisie, et vous validez chacune.", "يكتب مختص سيرتك، ثم يكتب الوكيل طلباً لكل وظيفة تختارها وتوافق أنت على كل طلب."),
  pkAll: L("Compare everything and see how it works", "Tout comparer et voir comment cela marche", "قارن كل شيء وشاهد كيف يعمل"),
  pfH: L("A website for one person: you", "Un site pour une personne : vous", "موقع لشخص واحد: أنت"),
  pfI: L("Personal portfolio websites for chefs, doctors, artists, engineers and executives. Each one is designed around the person, so no two look alike.", "Des sites portfolio pour chefs, médecins, artistes, ingénieurs et dirigeants. Chacun est conçu autour de la personne : aucun ne ressemble à un autre.", "مواقع تعريفية للطهاة والأطباء والفنانين والمهندسين والمديرين. كل موقع مصمَّم حول صاحبه، فلا يتشابه اثنان."),
  pfAll: L("Meet all {n}", "Découvrir les {n}", "تعرّف على الـ{n}"),
  wsH: L("A website for your business", "Un site pour votre entreprise", "موقع لشركتك"),
  wsI: L("Hotels, clinics, shops, developers and firms. We design and build complete websites, and these {n} are working examples you can open and use.", "Hôtels, cliniques, boutiques, promoteurs et cabinets. Nous concevons et développons des sites complets ; ces {n} exemples fonctionnent, ouvrez-les et utilisez-les.", "فنادق وعيادات ومتاجر ومطورون ومكاتب. نصمم مواقع كاملة ونبنيها، وهذه {n} نموذجاً عاملاً يمكنك فتحها واستخدامها."),
  wsAll: L("Explore the business websites", "Explorer les sites d'entreprise", "استكشف مواقع الأعمال"),
  wsOpen: L("Open {name}", "Ouvrir {name}", "افتح {name}"),
  wsNote: L("The businesses are fictional.", "Les entreprises sont fictives.", "الشركات خيالية."),
  aiH: L("Three tools, and what each one costs", "Trois outils, et ce que chacun coûte", "ثلاث أدوات وتكلفة كل منها"),
  whyH: L("A small practice with clear terms", "Un petit cabinet aux conditions claires", "مكتب صغير بشروط واضحة"),
  whyT: L("Zenith was founded by Abdelilah El Khayir after more than eleven years in hospitality operations, including international luxury hospitality. The work is done with you, from what you have really done.", "Zenith a été fondé par Abdelilah El Khayir après plus de onze ans dans l'exploitation hôtelière, notamment dans l'hôtellerie de luxe internationale. Le travail se fait avec vous, à partir de ce que vous avez réellement accompli.", "أسس Zenith عبد الإله الخاير بعد أكثر من أحد عشر عاماً في تشغيل قطاع الضيافة، بما في ذلك الضيافة الفاخرة الدولية. ننجز العمل معك ومما أنجزته فعلاً."),
  whyA: L("Meet the founder and read how we work", "Rencontrer le fondateur et notre façon de travailler", "تعرّف على المؤسس وطريقة عملنا"),
  goH: L("Where would you like to start?", "Par où souhaitez-vous commencer ?", "من أين تود أن تبدأ؟"),
};

// ── Three ways to work with us ───────────────────────────────────────────────

const WAYS: { id: string; href: string; name: L10n; who: L10n; what: L10n; go: L10n; from: number }[] = [
  { id: "career", href: "/career/", from: servicePrice("cover-letter"), name: L("Advance your career", "Faire avancer votre carrière", "تقدّم في مسيرتك"),
    who: L("For anyone looking for the next role.", "Pour qui cherche son prochain poste.", "لكل من يبحث عن وظيفته التالية."),
    what: L("CV writing and design, LinkedIn, cover letters, personal branding and coaching.", "CV, LinkedIn, lettres de motivation, personal branding et coaching.", "كتابة السيرة وتصميمها ولينكدإن وخطابات التغطية والعلامة الشخصية والتدريب."),
    go: L("Explore career services", "Découvrir les services carrière", "استكشف الخدمات المهنية") },
  { id: "portfolio", href: "/portfolios/", from: PORTFOLIO_FROM, name: L("Build your digital presence", "Construire votre présence en ligne", "ابنِ حضورك الرقمي"),
    who: L("For professionals who want a place of their own online.", "Pour les professionnels qui veulent leur propre lieu en ligne.", "للمهنيين الذين يريدون مكاناً خاصاً بهم على الإنترنت."),
    what: L("A personal portfolio website designed around you.", "Un site portfolio personnel conçu autour de vous.", "موقع تعريفي شخصي مصمَّم حولك."),
    go: L("Explore personal portfolios", "Découvrir les portfolios", "استكشف المواقع التعريفية") },
  { id: "business", href: "/websites/", from: WEBSITE_FROM, name: L("Build your business website", "Créer le site de votre entreprise", "أنشئ موقع شركتك"),
    who: L("For hotels, restaurants, clinics, shops, developers and firms.", "Pour hôtels, restaurants, cliniques, boutiques, promoteurs et cabinets.", "للفنادق والمطاعم والعيادات والمتاجر والمطورين والمكاتب."),
    what: L("A complete website, designed and developed for your company.", "Un site complet, conçu et développé pour votre société.", "موقع كامل نصممه ونطوّره لشركتك."),
    go: L("Explore business websites", "Découvrir les sites d'entreprise", "استكشف مواقع الأعمال") },
];

function WayPicture({ id }: { id: string }) {
  if (id === "career") return <span className="wy-cvs" aria-hidden="true"><ScaledCv concept={CV_CONCEPTS.find(c => c.id === "maison")!} decorative /><ScaledCv concept={CV_CONCEPTS.find(c => c.id === "boardroom")!} decorative /></span>;
  // eslint-disable-next-line @next/next/no-img-element
  if (id === "portfolio") return <span className="wy-pf" aria-hidden="true"><img src={preview.mobile("awa-ndiaye")} alt="" loading="lazy" /><img src={preview.mobile("kofi-mensah")} alt="" loading="lazy" /><img src={preview.mobile("mei-lin-zhou")} alt="" loading="lazy" /></span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="wy-ws" src={CONCEPTS.find(c => c.slug === "mawqid")?.image ?? CONCEPTS[0].image} alt="" loading="lazy" aria-hidden="true" />;
}

function Ways() {
  const { t } = useSite();
  return (
    <section id="choose" className="wy" aria-labelledby="wy-h">
      <div className="z-wrap z-wrap-wide">
        <h2 id="wy-h" className="z-h2">{t(T.chooseH)}</h2>
        <ul className="wy-l">
          {WAYS.map(w => (
            <li key={w.id} className="wy-i">
              <Link href={w.href}>
                <WayPicture id={w.id} />
                <span className="wy-text">
                  <span className="wy-name z-serif">{t(w.name)}</span>
                  <span className="wy-who">{t(w.who)}</span>
                  <span className="wy-what">{t(w.what)}</span>
                  <span className="wy-go"><span>{t(w.go)}</span><span className="wy-from">{t(P.from, { a: "" }).trim()} <Price aed={w.from} /></span></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ── Career services, one line each ───────────────────────────────────────────

const LINES: { id: ServiceId; href: string; name: L10n; line: L10n }[] = [
  { id: "cv-ats", href: "/cv/", name: L("CV writing", "Rédaction de CV", "كتابة السيرة الذاتية"), line: L("You receive a CV rewritten for the job you want, in the language you need.", "Vous recevez un CV réécrit pour le poste visé, dans la langue voulue.", "تستلم سيرة مكتوبة من جديد للوظيفة التي تريدها وباللغة التي تحتاجها.") },
  { id: "cv-design", href: "/cv/#design", name: L("Executive CV design", "Design de CV exécutif", "تصميم سيرة تنفيذية"), line: L("You receive your CV in a design from the collection, made to be read by people.", "Vous recevez votre CV dans un design de la collection, pensé pour être lu.", "تستلم سيرتك بتصميم من المجموعة أُعدّ ليقرأه الأشخاص.") },
  { id: "linkedin", href: "/linkedin/", name: L("LinkedIn optimisation", "Optimisation LinkedIn", "تحسين لينكدإن"), line: L("You receive a new headline, About section and experience, with the words recruiters search for.", "Vous recevez un nouveau titre, une section Infos et des expériences, avec les mots recherchés par les recruteurs.", "تستلم عنواناً وقسم «حول» وخبرات جديدة بالكلمات التي يبحث عنها مسؤولو التوظيف.") },
  { id: "cover-letter", href: "/cover-letters/", name: L("Cover letters", "Lettres de motivation", "خطابات التغطية"), line: L("You receive one letter, written for one job.", "Vous recevez une lettre, écrite pour une offre.", "تستلم خطاباً واحداً مكتوباً لوظيفة واحدة.") },
  { id: "strategy", href: "/coaching/", name: L("Career strategy", "Stratégie de carrière", "استراتيجية المسار المهني"), line: L("A one-to-one session: which roles and markets to aim for, and how to present yourself.", "Une séance individuelle : quels postes et marchés viser, et comment vous présenter.", "جلسة فردية: أي وظائف وأسواق تستهدف وكيف تقدّم نفسك.") },
  { id: "coach-30", href: "/coaching/#interviews", name: L("Interview coaching", "Préparation aux entretiens", "التدريب على المقابلات"), line: L("Practise out loud with the coach, and with a specialist from Career Automation.", "Entraînez-vous à voix haute avec le coach, et avec un spécialiste dès Carrière Automatisée.", "تدرّب بصوتك مع المدرّب، ومع مختص ابتداءً من أتمتة المسار المهني.") },
];

// ── Five CVs, one for each kind ──────────────────────────────────────────────

const KINDS: { kind: L10n; concept?: string; sheet?: number; to: string }[] = [
  { kind: L("ATS-friendly", "Compatible ATS", "متوافقة مع الفرز الآلي"), sheet: 5, to: "ats" },
  { kind: L("Executive", "Exécutif", "تنفيذية"), concept: "boardroom", to: "executive" },
  { kind: L("Design-focused", "Orienté design", "بتصميم مميز"), concept: "editorial", to: "design" },
  { kind: L("For one industry", "Pour un secteur", "لقطاع محدد"), concept: "maison", to: "hospitality" },
  { kind: L("In Arabic or French", "En arabe ou en français", "بالعربية أو الفرنسية"), concept: "majlis", to: "languages" },
];

// ── Business websites, one at a time ─────────────────────────────────────────

const REEL = ["cloudline", "house-of-sadu", "mews-22", "the-tide-table", "halo-ridge"].map(s => CONCEPTS.find(c => c.slug === s)).filter((c): c is (typeof CONCEPTS)[number] => !!c);

function Business() {
  const { t } = useSite();
  const [at, setAt] = useState(0);
  const c = REEL[at] ?? CONCEPTS[0];
  return (
    <section id="business" className="hw" aria-labelledby="hw-h">
      {REEL.map((x, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={x.slug} src={x.image} alt="" loading="lazy" decoding="async" data-on={i === at || undefined} style={{ objectPosition: x.focus }} />
      ))}
      <div className="z-wrap z-wrap-wide hw-in">
        <div className="hw-text">
          <h2 id="hw-h" className="z-h2">{t(T.wsH)}</h2>
          <p className="z-lede">{t(T.wsI, { n: CONCEPTS.length })}</p>
          <p className="hw-act"><Link className="z-btn z-btn-primary" href="/websites/">{t(T.wsAll)}</Link><span className="hw-from">{t(P.from, { a: "" }).trim()} <Price aed={WEBSITE_FROM} /></span></p>
        </div>
        <div className="hw-now">
          <ul>{REEL.map((x, i) => <li key={x.slug}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)} onPointerEnter={e => { if (e.pointerType === "mouse") setAt(i); }}>{x.name}</button></li>)}</ul>
          <p>{c.line[useSite().lang]}</p>
          <p><a className="z-link" href={`/showcase/${c.slug}/`}>{t(T.wsOpen, { name: c.name })}</a> <span className="hw-note">{t(T.wsNote)}</span></p>
        </div>
      </div>
    </section>
  );
}

// ── The AI tools ─────────────────────────────────────────────────────────────

const TOOLS: { href: string; name: L10n; free: L10n; paid: L10n | null; go: L10n }[] = [
  { href: "/x-ray/", name: L("CV X-Ray", "Radiographie de CV", "فحص السيرة"), free: L("Reads your CV in your browser and shows what screening software picks up, and what to fix first.", "Lit votre CV dans votre navigateur et montre ce que voient les logiciels de tri, et quoi corriger d'abord.", "يقرأ سيرتك داخل متصفحك ويُظهر ما تلتقطه أنظمة الفرز وما تصلحه أولاً."), paid: null, go: L("Run the X-Ray", "Lancer la radiographie", "ابدأ الفحص") },
  { href: "/agent/", name: L("AI job agent", "Agent emploi IA", "وكيل الوظائف"), free: L("Finds open jobs, ranks them against your CV and tracks your applications.", "Trouve des offres ouvertes, les classe selon votre CV et suit vos candidatures.", "يجد الوظائف القائمة ويرتّبها حسب سيرتك ويتابع طلباتك."), paid: L("With any package: writes a CV and cover letter for each job, and emails the ones you approve when the listing gives an address.", "Avec une formule : écrit un CV et une lettre pour chaque offre, et envoie par e-mail celles que vous validez quand l'annonce donne une adresse.", "مع أي باقة: يكتب سيرة وخطاباً لكل وظيفة، ويرسل بالبريد ما توافق عليه حين يذكر الإعلان عنواناً."), go: L("Open the agent", "Ouvrir l'agent", "افتح الوكيل") },
  { href: "/ai-tools/#coach", name: L("Interview coach", "Coach d'entretien", "مدرّب المقابلات"), free: L("One free interview to try it.", "Un entretien gratuit pour l'essayer.", "مقابلة مجانية واحدة لتجربته."), paid: L("From Career Advantage, or on its own for 30 days: practise as often as you like, with a scored report.", "Dès Avantage Carrière, ou seul pendant 30 jours : entraînez-vous autant que vous voulez, avec un rapport noté.", "ابتداءً من الميزة المهنية، أو وحده لمدة 30 يوماً: تدرّب كما تشاء مع تقرير بالدرجات."), go: L("See the coach", "Voir le coach", "شاهد المدرّب") },
];
const A = { free: L("Free", "Gratuit", "مجاناً"), paid: L("Paid", "Payant", "مدفوع"), all: L("Free and paid, compared", "Gratuit et payant, comparés", "المجاني والمدفوع، مقارنةً") };

const TERMS: [L10n, L10n][] = [
  [L("48 hours", "48 heures", "48 ساعة"), L("to your first draft, counted from your complete brief", "jusqu'à votre première version, à compter de votre brief complet", "حتى المسودة الأولى من استلام معلوماتك كاملة")],
  [L("30 days", "30 jours", "30 يوماً"), L("of changes after delivery, within your brief", "de modifications après livraison, dans le cadre du brief", "من التعديلات بعد التسليم ضمن معلوماتك")],
  [L("7 days", "7 jours", "7 أيام"), L("to ask for a full refund", "pour demander un remboursement intégral", "لطلب استرداد كامل")],
];
const NEVER = L("We never invent experience or figures, and we never promise interviews, offers or visas. Employers decide those.", "Nous n'inventons jamais d'expérience ni de chiffres, et ne promettons jamais d'entretien, d'offre ou de visa. Ce sont les employeurs qui décident.", "لا نختلق خبرة أو أرقاماً، ولا نعد بمقابلات أو عروض أو تأشيرات. فهذه قرارات أصحاب العمل.");

function Body() {
  const { t } = useSite();
  // Links to the old homepage sections go to the pages that hold them now.
  useEffect(() => {
    const to = MOVED[window.location.hash];
    if (to) window.location.replace(to);
  }, []);
  const people = PORTFOLIOS.slice(0, 7);
  return (
    <>
      <style href="zenith-home" precedence="medium">{CSS}</style>
      <HeroDrawing lang={useSite().lang} />
      <Ways />

      <Section id="career" title={t(T.careerH)} intro={t(T.careerI)}>
        <Rows>{LINES.map(x => <RowLink key={x.id} href={x.href} name={t(x.name)} line={t(x.line)} value={<Price aed={servicePrice(x.id)} />} />)}</Rows>
      </Section>

      <Section id="examples" title={t(T.cvH)} intro={t(T.cvI)} tone="paper" side={<Link className="z-btn z-btn-quiet" href="/cv-examples/">{t(T.cvAll)}</Link>}>
        <ul className="cx">
          {KINDS.map(k => (
            <li key={k.to}><Link href={`/cv-examples/#${k.to}`}>
              <span className="cx-page">{k.concept ? <ScaledCv concept={CV_CONCEPTS.find(c => c.id === k.concept)!} decorative />
                // eslint-disable-next-line @next/next/no-img-element
                : <img src={`/cv-samples/cv${k.sheet}-600.webp`} alt="" loading="lazy" width={600} height={849} />}</span>
              <span className="cx-kind">{t(k.kind)}</span>
            </Link></li>
          ))}
        </ul>
      </Section>

      <Section id="packages" title={t(T.pkH)} intro={t(T.pkI)}>
        <PackageBoard brief />
        <p className="hm-more"><Link className="z-link" href="/pricing/#application">{t(T.pkAll)}</Link></p>
      </Section>

      <section id="portfolios" className="hp" aria-labelledby="hp-h">
        <div className="z-wrap z-wrap-wide hp-in">
          <div>
            <h2 id="hp-h" className="z-h2">{t(T.pfH)}</h2>
            <p className="z-lede">{t(T.pfI)}</p>
            <p className="hw-act"><Link className="z-btn z-btn-primary" href="/portfolios/">{t(T.pfAll, { n: PORTFOLIOS.length })}</Link><span className="hw-from">{t(P.from, { a: "" }).trim()} <Price aed={PORTFOLIO_FROM} /></span></p>
          </div>
        </div>
        <ul className="hp-row">
          {people.map(p => (
            <li key={p.slug}><Link href={`/portfolios/#${p.slug}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview.mobile(p.slug)} alt="" loading="lazy" width={390} height={844} style={{ background: p.tone }} />
              <span>{p.name}</span><small>{t(p.role)}</small>
            </Link></li>
          ))}
        </ul>
      </section>

      <Business />

      <Section id="ai" title={t(T.aiH)}>
        <ul className="at">
          {TOOLS.map(x => (
            <li key={x.href}>
              <h3 className="z-serif">{t(x.name)}</h3>
              <p><b>{t(A.free)}</b>{t(x.free)}</p>
              <p data-none={!x.paid || undefined}>{x.paid && <><b>{t(A.paid)}</b>{t(x.paid)}</>}</p>
              <Link className="z-btn z-btn-quiet z-btn-small" href={x.href}>{t(x.go)}</Link>
            </li>
          ))}
        </ul>
        <p className="hm-more"><Link className="z-link" href="/ai-tools/">{t(A.all)}</Link></p>
      </Section>

      <Section id="why" title={t(T.whyH)} tone="paper">
        <div className="wz">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/about/founder-800.webp" alt={t(L("Abdelilah El Khayir, founder of Zenith Dubai", "Abdelilah El Khayir, fondateur de Zenith Dubai", "عبد الإله الخاير، مؤسس Zenith Dubai"))} loading="lazy" />
          <div>
            <p className="wz-t">{t(T.whyT)}</p>
            <dl>{TERMS.map(([a, b]) => <div key={a.en}><dt className="z-serif">{t(a)}</dt><dd>{t(b)}</dd></div>)}</dl>
            <p className="z-body">{t(NEVER)}</p>
            <p><Link className="z-link" href="/about/">{t(T.whyA)}</Link></p>
          </div>
        </div>
      </Section>

      <Section id="start" title={t(T.goH)}>
        <Rows>{START.map(s => <RowLink key={s.href} href={s.href} name={t(s.name)} line={s.line ? t(s.line) : ""} />)}</Rows>
      </Section>
    </>
  );
}

export default function HomePage() {
  return <SiteShell current="/"><Body /></SiteShell>;
}

const CSS = `
.hm-more{margin-top:30px}
.wy{padding-block:clamp(64px,8vw,112px)}
.wy-l{list-style:none;margin:clamp(28px,3.6vw,46px) 0 0;padding:0;display:flex;gap:14px;height:clamp(500px,46vw,620px)}
.wy-i{flex:1 1 0;min-width:0;border-radius:18px;overflow:hidden;background:var(--z-surface-2);transition:flex-grow .7s cubic-bezier(.22,1,.36,1)}
.wy-i>a{position:relative;display:flex;flex-direction:column;justify-content:flex-end;height:100%;color:#f5f1ea;text-decoration:none;isolation:isolate}
.wy-i>a::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to top,rgba(10,9,7,.97) 34%,rgba(10,9,7,.86) 53%,rgba(10,9,7,.08) 82%)}
.wy-text{display:grid;gap:6px;padding:26px 26px 24px;min-width:min(100%,280px)}
.wy-name{font-size:clamp(26px,2.5vw,36px);line-height:1.12;font-weight:500;letter-spacing:-.012em;text-wrap:balance}
[dir="rtl"] .wy-name{font-weight:700;line-height:1.4;font-size:clamp(23px,2.1vw,30px);letter-spacing:0}
.wy-who{margin-top:4px;font-size:16px;line-height:1.5}
.wy-what{font-size:15px;line-height:1.5;color:#cfc4b6}
.wy-go{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 16px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(237,232,224,.24);font-size:16px;font-weight:600;color:#e2c98e}
.wy-from{font-size:14px;font-weight:400;color:#cfc4b6}
.wy-go .pp{font-size:22px;font-weight:400;color:#f5f1ea}
.wy-go .pp-c{color:#cfc4b6}
.wy-ws{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.22,1,.36,1)}
.wy-cvs,.wy-pf{position:absolute;inset:0;z-index:-2;overflow:hidden}
.wy-cvs>div{position:absolute!important;width:min(300px,72%)!important;top:34px;box-shadow:0 30px 60px -24px rgba(0,0,0,.8);transition:transform .9s cubic-bezier(.22,1,.36,1)}
.wy-cvs>div:nth-child(1){left:8%;transform:rotate(-3deg)}
.wy-cvs>div:nth-child(2){left:40%;top:74px;transform:rotate(2deg)}
.wy-pf{background:#1c1914}
.wy-pf img{position:absolute;top:30px;width:min(190px,44%);border-radius:14px;box-shadow:0 30px 60px -24px rgba(0,0,0,.8);transition:transform .9s cubic-bezier(.22,1,.36,1)}
.wy-pf img:nth-child(1){left:6%;top:62px}.wy-pf img:nth-child(2){left:36%;top:26px}.wy-pf img:nth-child(3){left:66%;top:84px}
@media (hover:hover) and (min-width:900px){
  .wy-i:hover,.wy-i:focus-within{flex-grow:1.42}
  .wy-i:hover .wy-ws{transform:scale(1.04)}
  .wy-i:hover .wy-cvs>div:nth-child(1){transform:rotate(-5deg) translateX(-10px)}
  .wy-i:hover .wy-cvs>div:nth-child(2){transform:rotate(4deg) translateX(18px)}
  .wy-i:hover .wy-pf img:nth-child(odd){transform:translateY(-14px)}
}
@media (max-width:899px){.wy-l{flex-direction:column;height:auto}.wy-i{flex:none}.wy-i>a{min-height:460px}.wy-i>a::after{background:linear-gradient(to top,rgba(10,9,7,.98) 46%,rgba(10,9,7,.88) 57%,rgba(10,9,7,.06) 82%)}}

.cx{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(14px,1.8vw,26px)}
.cx a{display:grid;gap:12px;color:var(--z-fg);text-decoration:none}
.cx-page{display:block;overflow:hidden;background:#fff;box-shadow:0 18px 36px -24px rgba(60,40,20,.6);transition:transform .4s cubic-bezier(.22,1,.36,1)}
.cx-page img{display:block;width:100%;height:auto}
.cx a:hover .cx-page{transform:translateY(-6px)}
.cx-kind{font-size:15.5px;font-weight:600;line-height:1.4}
.cx a:hover .cx-kind{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
@media (max-width:859px){.cx{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;margin-inline:calc(-1 * clamp(16px,4vw,40px));padding-inline:clamp(16px,4vw,40px);scroll-padding-inline:clamp(16px,4vw,40px);padding-block:6px 14px}.cx li{flex:0 0 min(58vw,240px);scroll-snap-align:start}}

.hp{padding-block:clamp(64px,8vw,112px);border-top:1px solid var(--z-rule)}
.hp-in>div{max-width:660px}
.hp .z-lede,.hw .z-lede{margin-top:16px}
.hw-act{display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;margin-top:28px}
.hw-from{font-size:15px;color:inherit;opacity:.95}
.hw-from .pp{font-size:26px;margin-inline-start:6px}
.hp-row{list-style:none;margin:clamp(34px,4.4vw,60px) 0 0;padding:4px clamp(16px,4vw,40px) 16px;display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-inline:clamp(16px,4vw,40px);scrollbar-width:thin;scrollbar-color:var(--z-rule-strong) transparent}
.hp-row li{flex:0 0 clamp(150px,15.5vw,224px);scroll-snap-align:start}
.hp-row li:nth-child(even){margin-top:34px}
.hp-row a{display:grid;gap:3px;color:var(--z-fg);text-decoration:none;font-size:15.5px;font-weight:600;line-height:1.35}
.hp-row img{display:block;width:100%;height:auto;border-radius:14px;margin-bottom:10px;transition:transform .5s cubic-bezier(.22,1,.36,1)}
.hp-row small{font-size:13.5px;font-weight:400;color:var(--z-fg-2)}
.hp-row a:hover img{transform:translateY(-8px)}
.hp-row a:hover span{color:var(--z-gold-text)}

.hw{position:relative;min-height:min(820px,100svh);display:flex;align-items:flex-end;overflow:hidden;isolation:isolate;color:#f5f1ea;background:#0a0907}
.hw>img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .8s}
.hw>img[data-on]{opacity:1}
.hw::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to top,rgba(10,9,7,.94),rgba(10,9,7,.5) 58%,rgba(10,9,7,.34))}
.hw .z-h2{color:#f5f1ea}
.hw .z-lede,.hw p{color:#ded5c9}
.hw-in{width:100%;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:36px clamp(32px,6vw,96px);align-items:end;padding-block:clamp(72px,9vw,128px) clamp(36px,4.6vw,64px)}
.hw-now ul{list-style:none;margin:0 0 16px;padding:0;border-top:1px solid rgba(237,232,224,.28)}
.hw-now li{border-bottom:1px solid rgba(237,232,224,.16)}
.hw-now button{width:100%;min-height:46px;padding:9px 0;text-align:start;background:none;border:0;color:#cfc4b6;font:inherit;font-family:var(--font-serif),Georgia,serif;font-size:21px;cursor:pointer;transition:color .2s,padding .3s}
.hw-now button[aria-pressed="true"]{color:#fff;padding-inline-start:14px}
.hw-now p{font-size:15.5px;line-height:1.55;margin-top:6px}
.hw .z-link{color:#e2c98e}
.hw-note{font-size:13.5px;color:#b9ad9f;margin-inline-start:10px}
@media (max-width:859px){.hw-in{grid-template-columns:minmax(0,1fr)}}

.at{list-style:none;margin:0;padding:0;border-top:1px solid var(--z-rule-strong)}
.at li{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,4fr) minmax(0,4fr) 172px;gap:10px clamp(20px,2.6vw,40px);align-items:start;padding:26px 0;border-bottom:1px solid var(--z-rule)}
.at h3{font-size:26px;line-height:1.2;font-weight:500}
[dir="rtl"] .at h3{font-weight:700;font-size:23px}
.at p{font-size:15.5px;line-height:1.6;color:var(--z-fg-2)}
.at b{display:block;font-weight:600;color:var(--z-fg);font-size:14.5px}
.at p:nth-of-type(1) b{color:var(--z-gold-text)}
@media (max-width:959px){.at li{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.at h3{grid-column:1/-1}.at .z-btn{justify-self:start}}
@media (min-width:960px){.at .z-btn{justify-self:end}}
@media (max-width:599px){.at li{grid-template-columns:minmax(0,1fr)}.at p[data-none]{display:none}}

.wz{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(28px,5vw,80px);align-items:center}
.wz img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 16%;border-radius:4px;background:#0a0907}
.wz-t{font-family:var(--font-serif),Georgia,serif;font-size:clamp(20px,1.9vw,26px);line-height:1.5;text-wrap:pretty}
[dir="rtl"] .wz-t{font-family:var(--font-arabic-serif),var(--font-arabic),serif;line-height:1.8}
.wz dl{margin:30px 0 24px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;border-block:1px solid var(--z-rule-strong);padding:20px 0}
.wz dt{font-size:28px;line-height:1.2}
.wz dd{margin-top:4px;font-size:14.5px;line-height:1.5;color:var(--z-fg-2)}
.wz .z-body+p{margin-top:16px}
@media (max-width:799px){.wz{grid-template-columns:minmax(0,1fr)}.wz img{max-width:320px}.wz dl{grid-template-columns:minmax(0,1fr);gap:14px}}
@media (prefers-reduced-motion:reduce){.wy-i,.wy-i *,.cx-page,.hp-row img,.hw>img,.hw-now button{transition:none}}
`;
