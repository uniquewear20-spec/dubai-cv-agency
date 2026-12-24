// lib/offer/services.ts — what each individual service is, what the customer receives and where it is explained.
// Prices and the ids PayPal charges for live in lib/checkout/catalog.ts and are only read here, never repeated.
import { SERVICES } from "@/lib/checkout/catalog";
import { L, type L10n } from "./l10n";
import { SERVICE_PLANS, nApps, nDays } from "./plans";

const PRO = SERVICE_PLANS["pro-30"];

export type ServiceId =
  | "cv-ats" | "cv-design" | "cover-letter" | "linkedin" | "linkedin-full" | "photo" | "branding"
  | "pro-30" | "coach-30" | "strategy" | "narrative" | "ebook";

export interface ServiceInfo {
  id: ServiceId;
  name: L10n;
  /** One line: what it does for the customer. */
  short: L10n;
  /** What the customer receives. */
  get: L10n[];
  /** What it isn't, where that could be misunderstood. */
  not?: L10n;
  /** The page that explains it. */
  page: string;
}

export const INFO: Record<ServiceId, ServiceInfo> = {
  "cv-ats": {
    id: "cv-ats", page: "/cv/",
    name: L("CV writing", "Rédaction de CV", "كتابة السيرة الذاتية"),
    short: L("Your CV rewritten for the job you want.", "Votre CV réécrit pour le poste que vous visez.", "إعادة كتابة سيرتك الذاتية للوظيفة التي تريدها."),
    get: [
      L("Your experience rewritten around your results and the role you target", "Votre parcours réécrit autour de vos résultats et du poste visé", "خبرتك مكتوبة من جديد حول نتائجك والوظيفة المستهدفة"),
      L("An ATS-friendly layout: one column, standard headings, the keywords of your field", "Une mise en page compatible ATS : une colonne, des titres standard, les mots-clés de votre métier", "تنسيق متوافق مع أنظمة الفرز الآلي: عمود واحد وعناوين قياسية وكلمات مجالك المفتاحية"),
      L("Written in the language you need", "Rédigé dans la langue dont vous avez besoin", "مكتوبة باللغة التي تحتاجها"),
    ],
  },
  "cv-design": {
    id: "cv-design", page: "/cv/",
    name: L("Executive CV design", "Design de CV exécutif", "تصميم سيرة ذاتية تنفيذية"),
    short: L("Your CV in a design made to be read by people.", "Votre CV dans un design pensé pour être lu par des personnes.", "سيرتك بتصميم أُعدّ ليقرأه الأشخاص."),
    get: [
      L("A design you choose from the Zenith collection", "Un design de votre choix dans la collection Zenith", "تصميم تختاره من مجموعة Zenith"),
      L("Typography, structure and colour set for your career level", "Typographie, structure et couleurs adaptées à votre niveau", "خطوط وبنية وألوان تناسب مستواك المهني"),
    ],
    not: L("Writing is a separate service. Career Advantage brings both together.", "La rédaction est un service distinct. Avantage Carrière réunit les deux.", "الكتابة خدمة منفصلة، وتجمع باقة الميزة المهنية بين الخدمتين."),
  },
  "cover-letter": {
    id: "cover-letter", page: "/cover-letters/",
    name: L("Cover letter", "Lettre de motivation", "خطاب تغطية"),
    short: L("One letter, written for one role.", "Une lettre, écrite pour un poste précis.", "خطاب واحد مكتوب لوظيفة محددة."),
    get: [
      L("Written from your real experience and the job ad", "Rédigée à partir de votre parcours réel et de l'annonce", "مكتوب من خبرتك الحقيقية ومن إعلان الوظيفة"),
      L("Matched to your CV, in the same language", "Assortie à votre CV, dans la même langue", "متناسق مع سيرتك وباللغة نفسها"),
    ],
  },
  linkedin: {
    id: "linkedin", page: "/linkedin/",
    name: L("LinkedIn makeover", "Refonte LinkedIn", "تجديد ملف لينكدإن"),
    short: L("Your profile rewritten so recruiters can find it.", "Votre profil réécrit pour que les recruteurs le trouvent.", "إعادة كتابة ملفك ليجده مسؤولو التوظيف."),
    get: [
      L("Your headline, About section and experience rewritten", "Votre titre, la section Infos et vos expériences réécrits", "العنوان وقسم «حول» والخبرات مكتوبة من جديد"),
      L("The keywords recruiters search for in your field", "Les mots-clés que les recruteurs recherchent dans votre métier", "الكلمات المفتاحية التي يبحث عنها مسؤولو التوظيف في مجالك"),
    ],
  },
  "linkedin-full": {
    id: "linkedin-full", page: "/linkedin/",
    name: L("Full LinkedIn transformation", "Transformation LinkedIn complète", "تحويل كامل لملف لينكدإن"),
    short: L("The makeover, plus your personal branding.", "La refonte, plus votre personal branding.", "التجديد مع بناء علامتك الشخصية."),
    get: [
      L("Everything in the makeover", "Tout le contenu de la refonte", "كل ما في التجديد"),
      L("Your personal branding: one clear position, carried through the whole profile", "Votre personal branding : un positionnement clair, tenu sur tout le profil", "علامتك الشخصية: تموضع واحد واضح في الملف كله"),
    ],
  },
  photo: {
    id: "photo", page: "/linkedin/#photo",
    name: L("AI profile photo enhancement", "Amélioration de photo de profil par IA", "تحسين الصورة الشخصية بالذكاء الاصطناعي"),
    short: L("A recent photo of you, made ready for LinkedIn and your CV.", "Une photo récente de vous, prête pour LinkedIn et votre CV.", "صورة حديثة لك جاهزة للينكدإن وسيرتك."),
    get: [
      L("Even light, a clean background and the right framing", "Une lumière équilibrée, un fond net et le bon cadrage", "إضاءة متوازنة وخلفية نظيفة وتأطير صحيح"),
      L("Your face, features and skin tone stay yours", "Votre visage, vos traits et votre teint restent les vôtres", "ملامحك ولون بشرتك تبقى كما هي"),
    ],
  },
  branding: {
    id: "branding", page: "/portfolios/",
    name: L("Personal portfolio website", "Site portfolio personnel", "موقع تعريفي شخصي"),
    short: L("Your experience, your work and your name at one address.", "Votre parcours, votre travail et votre nom à une seule adresse.", "خبرتك وأعمالك واسمك في عنوان واحد."),
    get: [
      L("A website designed around you and your profession", "Un site conçu autour de vous et de votre métier", "موقع مصمَّم حولك وحول مهنتك"),
      L("Made for computer, tablet and phone", "Pensé pour l'ordinateur, la tablette et le téléphone", "مناسب للحاسوب والجهاز اللوحي والهاتف"),
      L("In English, French or Arabic", "En français, en anglais ou en arabe", "بالعربية أو الإنجليزية أو الفرنسية"),
    ],
    not: L("For one person. A domain name and a website for a company are separate.", "Pour une personne. Le nom de domaine et le site d'une entreprise sont à part.", "لشخص واحد. أما اسم النطاق وموقع الشركة فمنفصلان."),
  },
  "pro-30": {
    id: "pro-30", page: "/ai-tools/#agent",
    name: L(`AI job agent, ${PRO.days} days`, `Agent emploi IA, ${PRO.days} jours`, `وكيل الوظائف بالذكاء الاصطناعي، ‏${nDays(PRO.days).ar}`),
    short: L(`${nApps(PRO.applications).en} and the interview coach.`, `${nApps(PRO.applications).fr} et le coach d'entretien.`, `${nApps(PRO.applications).ar} ومدرّب المقابلات.`),
    get: [
      L("A complete CV and a cover letter written for each job you choose, from your own CV", "Un CV complet et une lettre écrits pour chaque offre choisie, à partir de votre CV", "سيرة كاملة وخطاب تغطية لكل وظيفة تختارها، من سيرتك أنت"),
      L("Sent by email once you approve, when the listing gives an address, up to 10 a day", "Envoyées par e-mail après votre accord, quand l'annonce donne une adresse, jusqu'à 10 par jour", "تُرسل بالبريد بعد موافقتك حين يذكر الإعلان عنواناً، حتى 10 يومياً"),
      L("Your files and answers ready to paste when the employer has a form of its own", "Vos fichiers et réponses prêts à coller quand l'employeur a son propre formulaire", "ملفاتك وإجاباتك جاهزة للنسخ حين يكون لصاحب العمل نموذجه الخاص"),
      L(`The interview coach for the same ${PRO.days} days`, `Le coach d'entretien pendant les mêmes ${PRO.days} jours`, "مدرّب المقابلات للمدة نفسها"),
    ],
    not: L("It doesn't fill in employers' forms or job-board applications for you.", "Il ne remplit pas à votre place les formulaires des employeurs ni ceux des sites d'emploi.", "لا يملأ نيابةً عنك نماذج أصحاب العمل أو مواقع التوظيف."),
  },
  "coach-30": {
    id: "coach-30", page: "/ai-tools/#coach",
    name: L("Interview coach, 30 days", "Coach d'entretien, 30 jours", "مدرّب المقابلات، ‏30 يوماً"),
    short: L("Practise the interview out loud before the real one.", "Entraînez-vous à voix haute avant le vrai entretien.", "تدرّب على المقابلة بصوتك قبل المقابلة الحقيقية."),
    get: [
      L("An animated interviewer asks about your role and follows up on your answers", "Un recruteur animé vous interroge sur votre métier et rebondit sur vos réponses", "محاوِر متحرك يسألك عن وظيفتك ويتابع إجاباتك"),
      L("A report scored on eight criteria, with an action plan", "Un rapport noté sur huit critères, avec un plan d'action", "تقرير وفق ثمانية معايير مع خطة عمل"),
      L("In English, French or Arabic, by voice or by typing", "En français, anglais ou arabe, à voix haute ou par écrit", "بالعربية أو الإنجليزية أو الفرنسية، بصوتك أو بالكتابة"),
    ],
    not: L("The interviewer is animated, and the score follows fixed rules. It isn't a person.", "Le recruteur est animé et la note suit des règles fixes. Ce n'est pas une personne.", "المحاوِر شخصية متحركة والتقييم بقواعد ثابتة، وليس شخصاً حقيقياً."),
  },
  strategy: {
    id: "strategy", page: "/coaching/",
    name: L("Career strategy session", "Séance de stratégie de carrière", "جلسة استراتيجية مهنية"),
    short: L("Decide your next move with a specialist.", "Décidez de votre prochaine étape avec un spécialiste.", "حدّد خطوتك التالية مع مختص."),
    get: [
      L("One to one: the roles and markets to aim for, and how to position yourself", "En tête-à-tête : les postes et les marchés à viser, et votre positionnement", "جلسة فردية: الوظائف والأسواق التي تستهدفها وكيف تقدّم نفسك"),
    ],
  },
  narrative: {
    id: "narrative", page: "/coaching/",
    name: L("Career-narrative session", "Séance récit de carrière", "جلسة السرد المهني"),
    short: L("Shape the story that connects your whole career.", "Construisez le récit qui relie tout votre parcours.", "صُغ القصة التي تربط مسيرتك كلها."),
    get: [
      L("One to one: the thread of your career, and the introduction you open interviews with", "En tête-à-tête : le fil de votre carrière et la présentation qui ouvre vos entretiens", "جلسة فردية: خيط مسيرتك والتقديم الذي تفتتح به مقابلاتك"),
    ],
  },
  ebook: {
    id: "ebook", page: "/coaching/#global-horizon",
    name: L("The Global Horizon (ebook)", "The Global Horizon (ebook)", "كتاب The Global Horizon"),
    short: L("Our executive playbook for careers abroad.", "Notre guide exécutif des carrières à l'international.", "دليلنا التنفيذي للمسارات المهنية الدولية."),
    get: [
      L("A PDF on the Middle East, Europe, Canada, the UK, the USA and Singapore", "Un PDF sur le Moyen-Orient, l'Europe, le Canada, le Royaume-Uni, les États-Unis et Singapour", "ملف PDF عن الشرق الأوسط وأوروبا وكندا والمملكة المتحدة والولايات المتحدة وسنغافورة"),
    ],
  },
};

/** The individual services in the order they are offered, grouped by what the customer is after. */
export const SERVICE_GROUPS: { id: string; name: L10n; ids: ServiceId[] }[] = [
  { id: "documents", name: L("CV and letters", "CV et lettres", "السيرة والخطابات"), ids: ["cv-ats", "cv-design", "cover-letter"] },
  { id: "presence", name: L("LinkedIn and personal presence", "LinkedIn et présence personnelle", "لينكدإن والحضور الشخصي"), ids: ["linkedin", "linkedin-full", "photo", "branding"] },
  { id: "guidance", name: L("Coaching and guidance", "Coaching et conseils", "التدريب والإرشاد"), ids: ["strategy", "narrative", "coach-30", "ebook"] },
  { id: "tools", name: L("Job search", "Recherche d'emploi", "البحث عن عمل"), ids: ["pro-30"] },
];

const PRICE = new Map(SERVICES.map((s) => [s.id, s.price]));
/** The list price in AED, from the checkout catalogue. */
export const servicePrice = (id: ServiceId): number => PRICE.get(id) ?? 0;

/** Where each kind of website starts, in AED. A portfolio is bought as "branding"; a business website is quoted. */
export const PORTFOLIO_FROM = servicePrice("branding");
export const WEBSITE_FROM = 1000;
