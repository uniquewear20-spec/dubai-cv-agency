// lib/offer/nav.ts — every destination in the header, the phone menu and the footer, once.
import { L, type L10n } from "./l10n";

export interface NavLink { href: string; name: L10n; line?: L10n; /** Shown as a small tag. */ tag?: L10n }
export interface NavGroup {
  id: string;
  name: L10n;
  /** Where the group's own name leads. */
  href?: string;
  /** What the link to `href` is called inside the group's list. */
  all?: L10n;
  links?: NavLink[];
}

const free = L("Free", "Gratuit", "مجاني");

export const NAV: NavGroup[] = [
  {
    id: "career", href: "/career/", all: L("All career services", "Tous les services carrière", "كل الخدمات المهنية"),
    name: L("Career services", "Services carrière", "الخدمات المهنية"),
    links: [
      { href: "/cv/", name: L("CV writing and design", "CV : rédaction et design", "كتابة السيرة وتصميمها"), line: L("Written for the job you want", "Écrit pour le poste visé", "مكتوبة للوظيفة التي تريدها") },
      { href: "/linkedin/", name: L("LinkedIn optimisation", "Optimisation LinkedIn", "تحسين لينكدإن"), line: L("So recruiters find you", "Pour que les recruteurs vous trouvent", "ليجدك مسؤولو التوظيف") },
      { href: "/cover-letters/", name: L("Cover letters", "Lettres de motivation", "خطابات التغطية"), line: L("One letter for one role", "Une lettre pour un poste", "خطاب لكل وظيفة") },
      { href: "/branding/", name: L("Executive personal branding", "Personal branding exécutif", "العلامة الشخصية التنفيذية"), line: L("One clear position everywhere", "Un positionnement clair partout", "تموضع واحد واضح في كل مكان") },
      { href: "/coaching/", name: L("Career coaching", "Coaching carrière", "التدريب المهني"), line: L("Strategy, story and interviews", "Stratégie, récit et entretiens", "الاستراتيجية والسرد والمقابلات") },
    ],
  },
  {
    id: "websites",
    name: L("Websites", "Sites web", "المواقع"),
    links: [
      { href: "/portfolios/", name: L("Personal portfolio websites", "Sites portfolio personnels", "مواقع تعريفية شخصية"), line: L("For one person", "Pour une personne", "لشخص واحد") },
      { href: "/websites/", name: L("Business websites", "Sites d'entreprise", "مواقع الأعمال"), line: L("For a company or a brand", "Pour une entreprise ou une marque", "لشركة أو علامة تجارية") },
    ],
  },
  {
    id: "ai", href: "/ai-tools/", all: L("Free and paid, compared", "Gratuit et payant, comparés", "المجاني والمدفوع، مقارنةً"),
    name: L("AI tools", "Outils IA", "أدوات الذكاء الاصطناعي"),
    links: [
      { href: "/x-ray/", name: L("CV X-Ray", "Radiographie de CV", "فحص السيرة"), line: L("See what screening software reads", "Voyez ce que lisent les logiciels de tri", "شاهد ما تقرؤه أنظمة الفرز"), tag: free },
      { href: "/agent/", name: L("AI job agent", "Agent emploi IA", "وكيل الوظائف"), line: L("Find, rank and track jobs", "Trouver, classer et suivre les offres", "ابحث عن الوظائف ورتّبها وتابعها"), tag: free },
      { href: "/ai-tools/#coach", name: L("Interview coach", "Coach d'entretien", "مدرّب المقابلات"), line: L("Practise out loud", "Entraînez-vous à voix haute", "تدرّب بصوتك") },
    ],
  },
  { id: "pricing", href: "/pricing/", name: L("Pricing", "Tarifs", "الأسعار") },
  { id: "about", href: "/about/", name: L("About", "À propos", "من نحن") },
];

/** The five ways to begin: the "Get started" button, the homepage's last section and the contact page. */
export const START: NavLink[] = [
  { href: "/pricing/#find", name: L("Find my CV package", "Trouver ma formule CV", "اختر باقة السيرة المناسبة"), line: L("Say what you need, see the package", "Dites ce qu'il vous faut, voyez la formule", "حدّد ما تحتاجه وشاهد الباقة") },
  { href: "/linkedin/", name: L("Optimise my LinkedIn", "Optimiser mon LinkedIn", "حسّن ملفي على لينكدإن"), line: L("Makeover or full transformation", "Refonte ou transformation complète", "تجديد أو تحويل كامل") },
  { href: "/portfolios/#request", name: L("Build my portfolio", "Créer mon portfolio", "أنشئ موقعي التعريفي"), line: L("A website for one person", "Un site pour une personne", "موقع لشخص واحد") },
  { href: "/websites/#start", name: L("Build my business website", "Créer le site de mon entreprise", "أنشئ موقع شركتي"), line: L("A website for a company or a brand", "Un site pour une entreprise ou une marque", "موقع لشركة أو علامة تجارية") },
  { href: "/contact/", name: L("Ask for a recommendation", "Demander un conseil", "اطلب توصية"), line: L("Not sure yet? Ask us", "Vous hésitez ? Demandez-nous", "لست متأكداً؟ اسألنا") },
];

export const MORE: NavLink[] = [
  { href: "/cv-examples/", name: L("CV examples", "Exemples de CV", "نماذج السير الذاتية") },
  { href: "/faq/", name: L("Questions and answers", "Questions et réponses", "الأسئلة والأجوبة") },
  { href: "/contact/", name: L("Contact", "Contact", "التواصل") },
];

export const COMPANY: NavLink[] = [
  { href: "/about/#philosophy", name: L("Our approach", "Notre approche", "نهجنا") },
  { href: "/about/#founder", name: L("Founder", "Le fondateur", "المؤسس") },
  { href: "/about/#working", name: L("How we work", "Notre façon de travailler", "طريقة عملنا") },
  { href: "/review/", name: L("Share your experience", "Partager votre expérience", "شارك تجربتك") },
];

export const LEGAL: NavLink[] = [
  { href: "/privacy/", name: L("Privacy policy", "Politique de confidentialité", "سياسة الخصوصية") },
  { href: "/terms/", name: L("Terms of service", "Conditions d'utilisation", "شروط الخدمة") },
  { href: "/refund/", name: L("Refund policy", "Politique de remboursement", "سياسة الاسترداد") },
];

/** Where the homepage's old section links lead now, so links already shared keep working. */
export const MOVED: Record<string, string> = {
  "#cv-designs": "/cv-examples/",
  "#custom-builder": "/pricing/#services",
  "#websites": "/portfolios/",
  "#zenith-ai": "/ai-tools/",
  "#faq": "/faq/",
  "#contact": "/contact/",
  "#standard": "/about/#standard",
};
