// lib/offer/brief.ts — what we need to know to deliver an order, beyond the CV and the target roles: the questions that
// come with a package or a service. The form shows them, the server accepts only these ids and uses the English names.
import type { TierKey } from "@/lib/checkout/catalog";
import { L, type L10n } from "./l10n";

export interface BriefQuestion {
  id: string;
  /** Its name in the email to Zenith. */
  admin: string;
  q: L10n;
  hint?: L10n;
  kind: "text" | "area" | "url" | "choice";
  options?: { id: string; name: L10n }[];
  required?: boolean;
  /** The packages and services it belongs to. */
  tiers: TierKey[];
  items?: string[];
}

const UP: TierKey[] = ["growth", "executive", "apex"];
export const BRIEF_QUESTIONS: BriefQuestion[] = [
  { id: "format", admin: "CV format", kind: "choice", required: true, tiers: ["foundation"],
    q: L("Which CV format would you like?", "Quel format de CV souhaitez-vous ?", "أي صيغة للسيرة تفضّل؟"),
    options: [{ id: "ATS-friendly", name: L("ATS-friendly, for online applications", "Compatible ATS, pour les candidatures en ligne", "متوافقة مع الفرز الآلي، للتقديم عبر الإنترنت") }, { id: "Executive design", name: L("Executive design, made to be read by people", "Design exécutif, pensé pour être lu", "تصميم تنفيذي ليقرأه الأشخاص") }] },
  { id: "design", admin: "Design they like", kind: "text", tiers: ["foundation", ...UP], items: ["cv-design"],
    q: L("A design you like from our CV collection (optional)", "Un design de notre collection qui vous plaît (facultatif)", "تصميم أعجبك من مجموعتنا (اختياري)"), hint: L("Its name or profession, from the CV examples page.", "Son nom ou son métier, sur la page des exemples de CV.", "اسمه أو مهنته من صفحة أمثلة السير.") },
  { id: "letter", admin: "Cover letter for", kind: "text", tiers: ["foundation", ...UP], items: ["cover-letter"],
    q: L("The job your cover letter is for (optional)", "Le poste visé par votre lettre (facultatif)", "الوظيفة التي يخصّها خطاب التغطية (اختياري)"), hint: L("A link to the listing, or the title and employer.", "Le lien de l'annonce, ou le poste et l'employeur.", "رابط الإعلان، أو المسمى وصاحب العمل.") },
  { id: "linkedin", admin: "LinkedIn profile", kind: "url", required: true, tiers: UP, items: ["linkedin", "linkedin-full"],
    q: L("Your LinkedIn address", "L'adresse de votre profil LinkedIn", "رابط ملفك على لينكدإن"), hint: L("We never ask for your password.", "Nous ne demandons jamais votre mot de passe.", "لا نطلب كلمة مرورك أبداً.") },
  { id: "session", admin: "Times for the session", kind: "area", tiers: ["executive", "apex"], items: ["strategy", "narrative"],
    q: L("When could we speak? (optional)", "Quand pourrions-nous nous parler ? (facultatif)", "متى يمكننا التحدث؟ (اختياري)"), hint: L("Your time zone and two or three times that suit you, for your one-to-one session.", "Votre fuseau horaire et deux ou trois créneaux, pour votre séance individuelle.", "منطقتك الزمنية ووقتان أو ثلاثة تناسبك لجلستك الفردية.") },
  { id: "siteWork", admin: "Portfolio website: content", kind: "area", required: true, tiers: ["apex"], items: ["branding"],
    q: L("What should your website show?", "Que doit montrer votre site ?", "ما الذي ينبغي أن يعرضه موقعك؟"), hint: L("Your work, projects, press or links. You can send pictures later by email.", "Vos réalisations, projets, presse ou liens. Vous pourrez envoyer les images plus tard par e-mail.", "أعمالك ومشاريعك وما كُتب عنك والروابط. ويمكنك إرسال الصور لاحقاً بالبريد.") },
  { id: "siteStyle", admin: "Portfolio website: example they like", kind: "text", tiers: ["apex"], items: ["branding"],
    q: L("A portfolio from our collection you like (optional)", "Un portfolio de notre collection qui vous plaît (facultatif)", "موقع تعريفي أعجبك من مجموعتنا (اختياري)") },
  { id: "siteAddress", admin: "Portfolio website: address", kind: "text", tiers: ["apex"], items: ["branding"],
    q: L("The web address you own or would like (optional)", "L'adresse web que vous possédez ou souhaitez (facultatif)", "عنوان الموقع الذي تملكه أو تريده (اختياري)"), hint: L("A new domain name isn't part of the price. We tell you what it costs before anything is bought.", "Un nouveau nom de domaine n'est pas compris dans le prix. Nous vous indiquons son coût avant tout achat.", "اسم النطاق الجديد غير مشمول في السعر، ونخبرك بتكلفته قبل شراء أي شيء.") },
];

/** Services that open the agent or arrive by email: nothing to tell us first. */
export const NO_BRIEF = ["pro-30", "coach-30", "ebook"];

export const questionsFor = (tier: TierKey | null, items: readonly string[]): BriefQuestion[] =>
  BRIEF_QUESTIONS.filter(q => (tier ? q.tiers.includes(tier) : Boolean(q.items?.some(i => items.includes(i)))));
