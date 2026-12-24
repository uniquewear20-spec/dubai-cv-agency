// lib/packages.ts — the four packages: what each one is for, what our specialists make, what the AI job agent adds and
// how they compare (client-safe). Every page, email and checkout text reads from here, so an inclusion is written once.
//
// The numbers live in one place each: prices in lib/checkout/catalog.ts (TIERS), which is what the PayPal checkout
// route charges; AI applications, days of access and the interview coach in lib/offer/plans.ts, which is what the
// server enforces. Package keys keep the original tier ids (foundation, growth, executive, apex) so existing orders,
// order references and the confirmation page keep working.
//
// Gumroad: `gumroadUrl` is the product's page on zenithdubaicv.gumroad.com (same US$ price as PayPal). Gumroad sells
// as merchant of record and takes cards, PayPal, and Apple Pay or Google Pay on devices that support them. A null URL
// hides the Gumroad button. `gumroadProductId` is the id Gumroad shows in the product's license key block; the agent
// checks license keys with it. CV Essentials and Career Advantage have no license keys on Gumroad yet (null): until
// the owner switches them on, their Gumroad buyers can't open the agent themselves.

import { TIERS, type TierKey } from "@/lib/checkout/catalog";
import { L, type L10n } from "@/lib/offer/l10n";
import { PER_DAY, PLANS, VERSIONS, nApps, nDays, pace } from "@/lib/offer/plans";
import type { ServiceId } from "@/lib/offer/services";

export interface PackageDef {
  key: TierKey;
  /** Its page: /pricing/<slug>/ */
  slug: string;
  name: L10n;
  /** What the customer has at the end. */
  outcome: L10n;
  /** Who should choose it. */
  who: L10n;
  /** One sentence describing it, used in emails, the checkout and search results. */
  line: L10n;
  /** What our specialists write, design or do. */
  made: L10n[];
  /** How it prepares the customer for interviews. */
  prepare: L10n | null;
  /** What it adds to the package before it, each with a sentence of explanation. */
  adds: { name: L10n; text: L10n }[];
  /** What is not in it. */
  not: L10n;
  /** The Global Horizon ebook (packages 2–4 only). */
  ebook: boolean;
  recommended?: boolean;
  /** Gumroad checkout for card, Apple Pay and Google Pay. Null until the product exists. */
  gumroadUrl: string | null;
  /** Gumroad product id, used to check license keys for agent access. Null while the product has no license keys. */
  gumroadProductId: string | null;
}

const d = (k: TierKey) => nDays(PLANS[k].days);
/** `text` with {d} replaced by the package's days of access. */
const days = (k: TierKey, text: L10n): L10n => ({ en: text.en.replace("{d}", d(k).en), fr: text.fr.replace("{d}", d(k).fr), ar: text.ar.replace("{d}", d(k).ar) });
const apps = (k: TierKey, text: L10n): L10n => { const a = nApps(PLANS[k].applications), t = days(k, text); return { en: t.en.replace("{a}", a.en), fr: t.fr.replace("{a}", a.fr), ar: t.ar.replace("{a}", a.ar) }; };

export const PACKAGES: PackageDef[] = [
  {
    key: "foundation",
    slug: "cv-essentials",
    name: L("CV Essentials", "CV Essentiel", "أساسيات السيرة الذاتية"),
    outcome: L("A CV written for the job you want.", "Un CV écrit pour le poste que vous visez.", "سيرة ذاتية مكتوبة للوظيفة التي تريدها."),
    who: L("Choose it if your CV is what holds you back.", "À choisir si c'est votre CV qui vous freine.", "اخترها إن كانت سيرتك هي ما يعيقك."),
    line: apps("foundation", L("Your CV and cover letter written by a specialist, with {a} to put them to work.", "Votre CV et votre lettre écrits par un spécialiste, avec {a} pour les mettre en action.", "سيرتك وخطاب التغطية يكتبهما مختص، مع {a} للبدء بهما.")),
    made: [
      L("Your CV, ATS-friendly or in an executive design", "Votre CV, compatible ATS ou en design exécutif", "سيرتك، متوافقة مع الفرز الآلي أو بتصميم تنفيذي"),
      L("A cover letter", "Une lettre de motivation", "خطاب تغطية"),
      L("Your profile photo, enhanced with AI", "Votre photo de profil, améliorée par IA", "صورتك الشخصية محسّنة بالذكاء الاصطناعي"),
    ],
    prepare: null,
    adds: [
      { name: L("Your CV", "Votre CV", "سيرتك الذاتية"), text: L("Rewritten from your experience for the role you name, in the language you need. You choose one format: ATS-friendly, or an executive design from the collection.", "Réécrit à partir de votre parcours pour le poste que vous indiquez, dans la langue voulue. Vous choisissez un format : compatible ATS, ou un design exécutif de la collection.", "تُكتب من جديد من خبرتك للوظيفة التي تحددها وباللغة التي تحتاجها. وتختار صيغة واحدة: متوافقة مع الفرز الآلي أو تصميماً تنفيذياً من المجموعة.") },
      { name: L("Your cover letter and photo", "Votre lettre et votre photo", "خطاب التغطية وصورتك"), text: L("A letter that matches the CV, and a recent photo of you made ready for LinkedIn and your CV. Your features stay yours.", "Une lettre assortie au CV, et une photo récente de vous prête pour LinkedIn et votre CV. Vos traits restent les vôtres.", "خطاب متناسق مع السيرة، وصورة حديثة لك جاهزة للينكدإن وسيرتك، وتبقى ملامحك كما هي.") },
    ],
    not: L("LinkedIn, interview preparation and a portfolio website", "LinkedIn, préparation aux entretiens et site portfolio", "لينكدإن والتحضير للمقابلات والموقع التعريفي"),
    ebook: false,
    gumroadUrl: "https://zenithdubaicv.gumroad.com/l/cv-essentials",
    gumroadProductId: null,
  },
  {
    key: "growth",
    slug: "career-advantage",
    name: L("Career Advantage", "Avantage Carrière", "الميزة المهنية"),
    outcome: L("Easy to find, and ready for the interview.", "Facile à trouver, et prêt pour l'entretien.", "يسهل العثور عليك، وأنت جاهز للمقابلة."),
    who: L("Choose it if recruiters look at your LinkedIn as well as your CV.", "À choisir si les recruteurs regardent votre LinkedIn autant que votre CV.", "اخترها إن كان مسؤولو التوظيف ينظرون إلى لينكدإن كما ينظرون إلى سيرتك."),
    line: apps("growth", L("Your CV and LinkedIn profile aligned, the interview coach, and {a} over {d}.", "Votre CV et votre profil LinkedIn alignés, le coach d'entretien et {a} sur {d}.", "سيرتك وملفك على لينكدإن متناسقان، ومدرّب المقابلات، و{a} خلال {d}.")),
    made: [
      L("Your LinkedIn profile rewritten, with the right keywords", "Votre profil LinkedIn réécrit, avec les bons mots-clés", "ملفك على لينكدإن مكتوب من جديد بالكلمات المفتاحية المناسبة"),
      L("Your CV in both formats: ATS-friendly and executive design", "Votre CV dans les deux formats : compatible ATS et design exécutif", "سيرتك بالنسختين: متوافقة مع الفرز الآلي وبتصميم تنفيذي"),
      L("Cover letter and profile photo", "Lettre de motivation et photo de profil", "خطاب تغطية وصورة شخصية"),
    ],
    prepare: days("growth", L("The interview coach for {d}: practise out loud and get a scored report", "Le coach d'entretien pendant {d} : entraînez-vous à voix haute, avec un rapport noté", "مدرّب المقابلات لمدة {d}: تدرّب بصوتك واحصل على تقرير بالدرجات")),
    adds: [
      { name: L("Your LinkedIn profile", "Votre profil LinkedIn", "ملفك على لينكدإن"), text: L("Headline, About section and experience rewritten to say the same thing as your CV, with the words recruiters search for in your field.", "Titre, section Infos et expériences réécrits pour dire la même chose que votre CV, avec les mots que les recruteurs recherchent dans votre métier.", "العنوان وقسم «حول» والخبرات مكتوبة من جديد لتقول ما تقوله سيرتك، بالكلمات التي يبحث عنها مسؤولو التوظيف في مجالك.") },
      { name: L("Your CV in both formats", "Votre CV dans les deux formats", "سيرتك بالنسختين"), text: L("One for application systems, one designed for people to read.", "Un pour les logiciels de candidature, un conçu pour être lu par des personnes.", "نسخة لأنظمة التقديم ونسخة مصممة ليقرأها الأشخاص.") },
      { name: L("The interview coach", "Le coach d'entretien", "مدرّب المقابلات"), text: L("An animated interviewer asks about your role, follows up on your answers and scores them on eight criteria. By voice or typing, in English, French or Arabic.", "Un recruteur animé vous interroge sur votre métier, rebondit sur vos réponses et les note sur huit critères. À voix haute ou par écrit, en français, anglais ou arabe.", "محاوِر متحرك يسألك عن وظيفتك ويتابع إجاباتك ويقيّمها وفق ثمانية معايير، بالصوت أو الكتابة، بالعربية أو الإنجليزية أو الفرنسية.") },
      { name: L("The Global Horizon ebook", "L'ebook The Global Horizon", "كتاب The Global Horizon"), text: L("Our guide to a career across countries, to download.", "Notre guide pour une carrière internationale, à télécharger.", "دليلنا لمسيرة مهنية بين الدول، للتنزيل.") },
    ],
    not: L("One-to-one coaching, personal branding and a portfolio website", "Coaching individuel, personal branding et site portfolio", "التدريب الفردي وبناء العلامة الشخصية والموقع التعريفي"),
    ebook: true,
    gumroadUrl: "https://zenithdubaicv.gumroad.com/l/career-advantage",
    gumroadProductId: null,
  },
  {
    key: "executive",
    slug: "career-automation",
    name: L("Career Automation", "Carrière Automatisée", "أتمتة المسار المهني"),
    outcome: L("Your whole search, prepared by the agent and approved by you.", "Toute votre recherche, préparée par l'agent et validée par vous.", "بحثك كله يجهّزه الوكيل وتوافق عليه أنت."),
    who: L("Choose it if you are applying seriously and want the writing done for every job.", "À choisir si vous postulez sérieusement et voulez que tout soit rédigé pour chaque offre.", "اخترها إن كنت تتقدّم بجدية وتريد أن تكون كتابة كل طلب جاهزة."),
    line: apps("executive", L("The AI agent prepares {a} over {d}, while a specialist builds your profile and coaches you for interviews.", "L'agent IA prépare {a} sur {d}, pendant qu'un spécialiste construit votre profil et vous prépare aux entretiens.", "يجهّز الوكيل {a} خلال {d}، بينما يبني مختص ملفك ويدرّبك على المقابلات.")),
    made: [
      L("Full LinkedIn transformation, with your personal branding", "Transformation LinkedIn complète, avec votre personal branding", "تحويل كامل لملف لينكدإن مع بناء علامتك الشخصية"),
      L("An executive profile and a short pitch about you", "Un profil exécutif et un pitch court sur vous", "ملف تنفيذي وعرض تعريفي موجز عنك"),
      L("Your CV in both formats, cover letter and profile photo", "Votre CV dans les deux formats, lettre et photo de profil", "سيرتك بالنسختين وخطاب تغطية وصورة شخصية"),
    ],
    prepare: days("executive", L("The interview coach for {d}, and a 60-minute session with a specialist", "Le coach d'entretien pendant {d}, et une séance de 60 minutes avec un spécialiste", "مدرّب المقابلات لمدة {d}، وجلسة 60 دقيقة مع مختص")),
    adds: [
      { name: L("The agent for a complete search", "L'agent pour une recherche complète", "الوكيل لبحث كامل"), text: L(`${PLANS.executive.applications} applications over ${PLANS.executive.days} days, about ${pace(PLANS.executive)} a week: enough to apply steadily from the first week to the offer.`, `${PLANS.executive.applications} candidatures sur ${PLANS.executive.days} jours, environ ${pace(PLANS.executive)} par semaine : de quoi postuler régulièrement de la première semaine à l'offre.`, `${PLANS.executive.applications} طلب خلال ${PLANS.executive.days} يوماً، نحو ${pace(PLANS.executive)} في الأسبوع: ما يكفي للتقديم بانتظام من الأسبوع الأول حتى العرض.`) },
      { name: L("Your personal branding", "Votre personal branding", "علامتك الشخصية"), text: L("One clear position carried through your whole LinkedIn profile, an executive profile of one page, and a short pitch you can say or send.", "Un positionnement clair tenu sur tout votre profil LinkedIn, un profil exécutif d'une page et un pitch court à dire ou à envoyer.", "تموضع واحد واضح في ملفك كله على لينكدإن، وملف تنفيذي من صفحة واحدة، وعرض موجز تقوله أو ترسله.") },
      { name: L("60 minutes with a specialist", "60 minutes avec un spécialiste", "60 دقيقة مع مختص"), text: L("One to one, before the interview that matters: your answers, your examples and the questions you worry about.", "En tête-à-tête, avant l'entretien qui compte : vos réponses, vos exemples et les questions qui vous inquiètent.", "جلسة فردية قبل المقابلة المهمة: إجاباتك وأمثلتك والأسئلة التي تقلقك.") },
    ],
    not: L("A portfolio website and a dedicated consultant", "Site portfolio et consultant dédié", "الموقع التعريفي والمستشار المخصّص"),
    ebook: true,
    recommended: true,
    gumroadUrl: "https://zenithdubaicv.gumroad.com/l/career-automation",
    gumroadProductId: "fXzEa7lD_kUyi8-7elslzw==",
  },
  {
    key: "apex",
    slug: "executive-career-suite",
    name: L("Executive Career Suite", "Suite Carrière Exécutive", "الباقة التنفيذية المتكاملة"),
    outcome: L("One strategy, one consultant, one website of your own.", "Une stratégie, un consultant, un site à vous.", "استراتيجية واحدة ومستشار واحد وموقع يخصّك."),
    who: L("Choose it for a senior move, where how you are positioned counts as much as where you apply.", "À choisir pour un poste de direction, où votre positionnement compte autant que vos candidatures.", "اخترها لخطوة قيادية، حيث يهم تموضعك بقدر ما يهم أين تتقدّم."),
    line: apps("apex", L("Everything in Career Automation with {a} over {d}, your own portfolio website and a consultant beside you.", "Tout Carrière Automatisée avec {a} sur {d}, votre site portfolio et un consultant à vos côtés.", "كل ما في أتمتة المسار المهني مع {a} خلال {d}، وموقعك التعريفي ومستشار إلى جانبك.")),
    made: [
      L("Your personal portfolio website", "Votre site portfolio personnel", "موقعك التعريفي الشخصي"),
      L("Your career narrative, shaped in a one-to-one session", "Votre récit de carrière, construit en séance individuelle", "سردك المهني نصوغه في جلسة فردية"),
      L("Everything written in Career Automation", "Tout ce qui est rédigé dans Carrière Automatisée", "كل ما يُكتب في أتمتة المسار المهني"),
    ],
    prepare: days("apex", L("The interview coach for {d}, a 60-minute session, and your consultant for 30 days", "Le coach d'entretien pendant {d}, une séance de 60 minutes et votre consultant pendant 30 jours", "مدرّب المقابلات لمدة {d}، وجلسة 60 دقيقة، ومستشارك لمدة 30 يوماً")),
    adds: [
      { name: L("Your portfolio website", "Votre site portfolio", "موقعك التعريفي"), text: L("A website about you, designed around your profession, for computer and phone, in English, French or Arabic.", "Un site sur vous, conçu autour de votre métier, pour ordinateur et téléphone, en français, anglais ou arabe.", "موقع عنك مصمَّم حول مهنتك، للحاسوب والهاتف، بالعربية أو الإنجليزية أو الفرنسية.") },
      { name: L("Your career narrative", "Votre récit de carrière", "سردك المهني"), text: L("A one-to-one session that turns your career into one story, then written into your CV, LinkedIn and website.", "Une séance individuelle qui fait de votre parcours une seule histoire, reprise dans votre CV, LinkedIn et votre site.", "جلسة فردية تجعل مسيرتك قصة واحدة تظهر في سيرتك ولينكدإن وموقعك.") },
      { name: L("Your consultant for 30 days", "Votre consultant pendant 30 jours", "مستشارك لمدة 30 يوماً"), text: L("One person who knows your file: two check-in calls, and an answer to your messages within one working day.", "Une personne qui connaît votre dossier : deux appels de suivi, et une réponse à vos messages sous un jour ouvré.", "شخص واحد يعرف ملفك: مكالمتا متابعة، وردّ على رسائلك خلال يوم عمل واحد.") },
      { name: L("The agent for half a year", "L'agent pendant six mois", "الوكيل لنصف عام"), text: L(`${PLANS.apex.applications} applications over ${PLANS.apex.days} days, because senior searches take longer.`, `${PLANS.apex.applications} candidatures sur ${PLANS.apex.days} jours, car les recherches de cadres dirigeants durent plus longtemps.`, `${PLANS.apex.applications} طلب خلال ${PLANS.apex.days} يوماً، لأن البحث عن منصب قيادي يستغرق وقتاً أطول.`) },
    ],
    not: L("A domain name for your portfolio, and a website for a company; both are quoted separately", "Le nom de domaine de votre portfolio et le site d'une entreprise, qui font l'objet d'un devis séparé", "اسم نطاق لموقعك التعريفي، وموقع لشركة؛ وكلاهما يُسعَّر على حدة"),
    ebook: true,
    gumroadUrl: "https://zenithdubaicv.gumroad.com/l/executive-career-suite",
    gumroadProductId: "POC2Tb9C8IkI7KYA3Jdc-g==",
  },
];

// ── Side by side ─────────────────────────────────────────────────────────────

/** Every deliverable, side by side. `false` = not included. The four values follow the order of PACKAGES. */
export type Cell = boolean | L10n;
export interface CompareRow { id: string; label: L10n; note?: L10n; cells: [Cell, Cell, Cell, Cell] }
export interface CompareGroup { id: string; name: L10n; rows: CompareRow[] }

const KEYS: TierKey[] = ["foundation", "growth", "executive", "apex"];
const each = (f: (k: TierKey) => Cell) => KEYS.map(f) as [Cell, Cell, Cell, Cell];
const all: [Cell, Cell, Cell, Cell] = [true, true, true, true];
const both = L("Both formats", "Les deux formats", "النسختان");

export const COMPARE: CompareGroup[] = [
  {
    id: "agent",
    name: L("The AI job agent", "L'agent emploi IA", "وكيل الوظائف بالذكاء الاصطناعي"),
    rows: [
      { id: "apps", label: L("AI applications", "Candidatures IA", "طلبات بالذكاء الاصطناعي"), note: L(`Each one: a CV and a cover letter written for one job, in up to ${VERSIONS} versions`, `Chacune : un CV et une lettre écrits pour une offre, en ${VERSIONS} versions au plus`, `كل طلب: سيرة وخطاب تغطية لوظيفة واحدة، بما يصل إلى ${VERSIONS} نسخ`), cells: each(k => { const n = String(PLANS[k].applications); return L(n, n, n); }) },
      { id: "days", label: L("The agent stays open for", "L'agent reste ouvert", "يبقى الوكيل مفتوحاً"), note: L("From the day you first open it", "À partir du jour où vous l'ouvrez", "من يوم فتحك له أول مرة"), cells: each(k => nDays(PLANS[k].days)) },
      { id: "pace", label: L("If you spread them out", "Si vous les étalez", "إن وزّعتها"), cells: each(k => { const n = pace(PLANS[k]); return L(`about ${n} a week`, `environ ${n} par semaine`, `نحو ${n} في الأسبوع`); }) },
      { id: "find", label: L("Job search, ranking and tracking", "Recherche, classement et suivi des offres", "البحث عن الوظائف وترتيبها ومتابعتها"), note: L("Free for everyone, with or without a package", "Gratuit pour tous, avec ou sans formule", "مجاني للجميع، بباقة أو بدونها"), cells: all },
      { id: "read", label: L("AI reads your best matches", "L'IA lit vos meilleures offres", "يقرأ الذكاء الاصطناعي أفضل الوظائف لك"), note: L("And says which to apply to first, five times a day", "Et dit où postuler d'abord, cinq fois par jour", "ويقول أين تقدّم أولاً، خمس مرات يومياً"), cells: all },
      { id: "send", label: L("Sent for you by email", "Envoyées pour vous par e-mail", "تُرسل عنك بالبريد"), note: L(`After you approve, when the listing gives an address, up to ${PER_DAY} a day. On an employer's own site you send it yourself, with everything ready to paste.`, `Après votre validation, quand l'annonce donne une adresse, jusqu'à ${PER_DAY} par jour. Sur le site d'un employeur, vous l'envoyez vous-même, tout étant prêt à coller.`, `بعد موافقتك، حين يذكر الإعلان عنواناً، حتى ${PER_DAY} يومياً. أما في موقع صاحب العمل فترسله بنفسك وكل شيء جاهز للنسخ.`), cells: all },
      { id: "coach", label: L("Interview coach", "Coach d'entretien", "مدرّب المقابلات"), note: L("Animated interviewer, scored report", "Recruteur animé, rapport noté", "محاوِر متحرك وتقرير بالدرجات"), cells: each(k => (PLANS[k].coach ? nDays(PLANS[k].days) : false)) },
    ],
  },
  {
    id: "written",
    name: L("Written and designed for you", "Rédigé et conçu pour vous", "نكتبه ونصمّمه لك"),
    rows: [
      { id: "cv", label: L("CV from your experience", "CV à partir de votre parcours", "سيرة ذاتية من خبرتك"), note: L("In the language you need", "Dans la langue voulue", "باللغة التي تحتاجها"), cells: [L("ATS-friendly or executive design, you choose", "Compatible ATS ou design exécutif, au choix", "الفرز الآلي أو التصميم التنفيذي، حسب اختيارك"), both, both, both] },
      { id: "cover", label: L("Cover letter", "Lettre de motivation", "خطاب تغطية"), cells: all },
      { id: "photo", label: L("Profile photo enhanced with AI", "Photo de profil améliorée par IA", "صورة شخصية محسّنة بالذكاء الاصطناعي"), cells: all },
      { id: "linkedin", label: L("LinkedIn profile", "Profil LinkedIn", "ملف لينكدإن"), cells: [false, L("Rewritten, with keywords", "Réécrit, avec mots-clés", "مكتوب من جديد بالكلمات المفتاحية"), L("Transformed, with branding", "Transformé, avec branding", "محوَّل بالكامل مع علامتك الشخصية"), L("Transformed, with branding", "Transformé, avec branding", "محوَّل بالكامل مع علامتك الشخصية")] },
      { id: "pitch", label: L("Executive profile and short pitch", "Profil exécutif et pitch court", "ملف تنفيذي وعرض موجز"), cells: [false, false, true, true] },
      { id: "site", label: L("Personal portfolio website", "Site portfolio personnel", "موقع تعريفي شخصي"), cells: [false, false, false, true] },
    ],
  },
  {
    id: "specialist",
    name: L("Time with a specialist", "Du temps avec un spécialiste", "وقت مع مختص"),
    rows: [
      { id: "session", label: L("Interview coaching, one to one", "Préparation aux entretiens, en tête-à-tête", "تدريب فردي على المقابلات"), cells: [false, false, L("60 minutes", "60 minutes", "60 دقيقة"), L("60 minutes", "60 minutes", "60 دقيقة")] },
      { id: "narrative", label: L("Career-narrative session", "Séance récit de carrière", "جلسة السرد المهني"), cells: [false, false, false, true] },
      { id: "consultant", label: L("Your consultant", "Votre consultant", "مستشارك"), note: L("Two calls, and answers within one working day", "Deux appels, et des réponses sous un jour ouvré", "مكالمتان وردود خلال يوم عمل واحد"), cells: [false, false, false, L("30 days", "30 jours", "30 يوماً")] },
    ],
  },
  {
    id: "terms",
    name: L("How we work with you", "Notre façon de travailler", "طريقة عملنا معك"),
    rows: [
      { id: "ebook", label: L("The Global Horizon ebook", "Ebook The Global Horizon", "كتاب The Global Horizon"), cells: [false, true, true, true] },
      { id: "draft", label: L("First draft of your documents", "Première version de vos documents", "المسودة الأولى لمستنداتك"), note: L("Counted from your complete brief", "À compter de votre brief complet", "من استلام معلوماتك كاملة"), cells: Array(4).fill(L("48 hours", "48 heures", "48 ساعة")) as [Cell, Cell, Cell, Cell] },
      { id: "revisions", label: L("Changes after delivery", "Modifications après livraison", "التعديلات بعد التسليم"), note: L("As many as you need, within your brief", "Autant que nécessaire, dans le cadre du brief", "بقدر ما تحتاج ضمن معلوماتك"), cells: Array(4).fill(L("30 days", "30 jours", "30 يوماً")) as [Cell, Cell, Cell, Cell] },
      { id: "refund", label: L("Full refund", "Remboursement intégral", "استرداد كامل"), cells: Array(4).fill(L("Within 7 days", "Sous 7 jours", "خلال 7 أيام")) as [Cell, Cell, Cell, Cell] },
    ],
  },
];

/** What each package covers of the services sold one by one, so nobody pays more for less. */
const COVERS: Record<TierKey, { ids: ServiceId[]; /** Only one of these two. */ oneOf?: [ServiceId, ServiceId] }> = {
  foundation: { ids: ["cv-ats", "cv-design", "cover-letter", "photo"], oneOf: ["cv-ats", "cv-design"] },
  growth: { ids: ["cv-ats", "cv-design", "cover-letter", "photo", "linkedin", "coach-30", "ebook", "pro-30"] },
  executive: { ids: ["cv-ats", "cv-design", "cover-letter", "photo", "linkedin", "linkedin-full", "coach-30", "ebook", "pro-30"] },
  apex: { ids: ["cv-ats", "cv-design", "cover-letter", "photo", "linkedin", "linkedin-full", "coach-30", "ebook", "pro-30", "narrative", "branding"] },
};

/** The smallest package that holds every chosen service, if it costs no more than `total` plus `margin` (AED). */
export function betterPackage(ids: readonly string[], total: number, margin = 0): PackageDef | null {
  if (!ids.length) return null;
  for (const p of PACKAGES) {
    const c = COVERS[p.key];
    if (!ids.every((id) => (c.ids as string[]).includes(id))) continue;
    if (c.oneOf && c.oneOf.every((id) => ids.includes(id))) continue;
    return TIERS[p.key].price <= total + margin ? p : null;
  }
  return null;
}

export const packagePrice = (key: TierKey): number => TIERS[key].price;
export const packageByKey = (key: TierKey): PackageDef => PACKAGES.find((p) => p.key === key)!;
export const packageBySlug = (slug: string): PackageDef | undefined => PACKAGES.find((p) => p.slug === slug);
export const packageName = (key: TierKey, lang: keyof L10n): string => packageByKey(key).name[lang];
