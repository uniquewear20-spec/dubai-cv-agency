// components/websites/sites.ts — which websites the landing page (/websites/) shows, in what order, and what each
// one is for. Names, lines and pictures come from lib/showcase/catalog.ts. Every count on the page is taken from
// these lists, so it only reports what is there.
import { CATEGORIES, CONCEPTS, type CategoryId, type Concept } from "@/lib/showcase/catalog";
import type { L10n, Lang } from "@/lib/site";

/** Websites that are not shown yet. */
const ON_HOLD: string[] = [];

/** Along the strip, so that neighbours differ in colour and trade. */
const ORDER = [
  "tifawt", "cloudline", "nomad", "villa-eclat", "ophrys", "kai-8", "vivagno", "muskana", "seven-knots", "house-of-sadu", "khayyal", "salon-hala",
  "thahab", "align", "mawqid", "halo-ridge", "luma-gold", "oriel-88", "terrazzo-teak", "hayrat", "mirage-optics",
  "lantern-capital", "mabsam", "sahra-stables", "the-tide-table", "zill", "mews-22", "shoreline-9", "albora",
];
const live = CONCEPTS.filter((c) => !ON_HOLD.includes(c.slug));
const bySlug = (slug: string) => live.find((c) => c.slug === slug);
const known = (c: Concept | undefined): c is Concept => !!c;

export const SITES: Concept[] = [...ORDER.map(bySlug).filter(known), ...live.filter((c) => !ORDER.includes(c.slug))];
export const INDUSTRIES = CATEGORIES.filter((k) => SITES.some((c) => c.category === k.id));
export const industry = (id: CategoryId, lang: Lang): string => CATEGORIES.find((k) => k.id === id)?.name[lang] ?? id;
/** One word each, for the row of industries above the film. */
const SHORT: Partial<Record<CategoryId, L10n>> = {
  ecommerce: { en: "Shops", fr: "Boutiques", ar: "المتاجر" }, architecture: { en: "Architecture", fr: "Architecture", ar: "العمارة" }, healthcare: { en: "Healthcare", fr: "Santé", ar: "الصحة" },
  automotive: { en: "Cars", fr: "Automobile", ar: "السيارات" }, professional: { en: "Finance", fr: "Finance", ar: "المال" },
};
export const industryShort = (id: CategoryId, lang: Lang): string => SHORT[id]?.[lang] ?? industry(id, lang);

/** The websites that also speak Arabic; the others are in English. */
const ARABIC = new Set(["albora", "halo-ridge", "hayrat", "khayyal", "mabsam", "mawqid", "muskana", "oriel-88", "shoreline-9", "thahab", "tifawt", "zill"]);
export const inArabic = (c: Concept) => ARABIC.has(c.slug);
/** The real website. Arabic visitors arrive in Arabic where the website speaks it. */
export const siteHref = (c: Concept, lang: Lang) => `/showcase/${c.slug}/${lang === "ar" && inArabic(c) ? "?lang=ar" : ""}`;

/** Cover pictures, made at build time and served from this domain (app/websites/covers). */
export const COVER_WIDTHS = [720, 1440, 2200] as const;
export const cover = (slug: string, w: (typeof COVER_WIDTHS)[number]) => `/websites/covers/${slug}-${w}.webp`;

/** Which slice of the cover shows while a door is ajar, where the cover's own focus misses the subject. */
const SLICE: Record<string, string> = { "luma-gold": "50% 55%", hayrat: "36% 55%" };
export const slice = (c: Concept) => SLICE[c.slug] ?? c.focus ?? "50% 50%";

/** The brief's "Type of website" for each industry in the catalog. */
export const TYPE_OF: Record<CategoryId, string> = {
  "real-estate": "Real estate", beauty: "Beauty & salon", hotels: "Hotel & travel", restaurants: "Restaurant & café", ecommerce: "Online store",
  architecture: "Construction & interiors", healthcare: "Clinic & healthcare", automotive: "Other", professional: "Law & consulting",
  fitness: "Fitness & wellness", travel: "Hotel & travel", events: "Events & weddings",
};

const L = (en: string, fr: string, ar: string): L10n => ({ en, fr, ar });
/** The same websites, sorted by the job they do for the business. */
export const GOALS: { id: string; name: L10n; what: L10n; sites: Concept[] }[] = [
  {
    id: "sell",
    name: L("Sell online", "Vendre en ligne", "البيع عبر الإنترنت"),
    what: L("Collections, options, a bag and a checkout.", "Collections, options, panier et commande.", "مجموعات وخيارات وسلة وإتمام للطلب."),
    sites: ["tifawt", "nomad", "ophrys", "vivagno", "luma-gold", "house-of-sadu", "mirage-optics", "muskana"].map(bySlug).filter(known),
  },
  {
    id: "book",
    name: L("Take bookings", "Prendre des réservations", "استقبال الحجوزات"),
    what: L("Rooms, tables, chairs and appointments, chosen on the website.", "Chambres, tables, fauteuils et rendez-vous, choisis sur le site.", "غرف وطاولات ومقاعد ومواعيد، تُختار من الموقع نفسه."),
    sites: ["hayrat", "kai-8", "salon-hala", "mawqid", "seven-knots", "align", "thahab", "the-tide-table", "mabsam"].map(bySlug).filter(known),
  },
  {
    id: "property",
    name: L("Present a property", "Présenter un bien", "عرض عقار"),
    what: L("Walkthroughs, plans, prices and viewing requests.", "Visites, plans, prix et demandes de visite.", "جولات ومخططات وأسعار وطلبات زيارة."),
    sites: ["villa-eclat", "albora", "oriel-88", "halo-ridge", "mews-22", "cloudline", "shoreline-9", "sahra-stables"].map(bySlug).filter(known),
  },
  {
    id: "clients",
    name: L("Win clients", "Gagner des clients", "كسب العملاء"),
    what: L("The work explained, a first estimate and an easy way to ask.", "Le travail expliqué, une première estimation et une demande facile.", "شرح للعمل وتقدير أولي وطريقة سهلة للسؤال."),
    sites: ["zill", "terrazzo-teak", "khayyal", "lantern-capital"].map(bySlug).filter(known),
  },
];

/** What the brief opens with when a visitor starts from this page. */
export interface BriefStart { type: string; style?: string; languages?: string[]; inspired?: { name: string; slug: string } }
