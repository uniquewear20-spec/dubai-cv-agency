// lib/agent/interview/people.ts — the five interviewers: who they are and how each one interviews. They are fictional and
// AI-made (portrait, film and voice), and the coach says so wherever they appear. Browser and server.

import type { IvLang, IvType } from "./types";

export type WhoId = "adam" | "amal" | "karim" | "sofia" | "maya";
export const WHO_IDS: WhoId[] = ["maya", "amal", "karim", "sofia", "adam"];

export interface Person {
  id: WhoId;
  her: boolean;
  name: Record<IvLang, string>;
  role: Record<IvLang, string>;
  /** One line on the card: how this person interviews. */
  way: Record<IvLang, string>;
  /** Who should practise with them. */
  best: Record<IvLang, string>;
  /** What the overall score of this person's report weighs most. */
  looks: Record<IvLang, string>;
  /** The kind of interview (kept with every session, also used by older reports). */
  type: IvType;
  /** The voice (0 to 9) and its pace. */
  voice: number;
  speed: number;
}

export const PEOPLE: Record<WhoId, Person> = {
  maya: {
    id: "maya", her: true, type: "screening", voice: 1, speed: 1.02,
    name: { en: "Maya", fr: "Maya", ar: "مايا" },
    role: { en: "General Recruiter", fr: "Recruteuse généraliste", ar: "مسؤولة توظيف عام" },
    way: {
      en: "A friendly first interview: your background, your motivation, what you're good at and the practical side.",
      fr: "Un premier entretien bienveillant : votre parcours, votre motivation, vos points forts et le côté pratique.",
      ar: "مقابلة أولى ودّية: خلفيتك ودوافعك ونقاط قوتك والجوانب العملية.",
    },
    best: { en: "First interviews, any job", fr: "Premiers entretiens, tous métiers", ar: "المقابلات الأولى لأي وظيفة" },
    looks: { en: "clear, relevant answers", fr: "des réponses claires et pertinentes", ar: "الإجابات الواضحة والمرتبطة بالسؤال" },
  },
  amal: {
    id: "amal", her: true, type: "competency", voice: 4, speed: 1,
    name: { en: "Amal", fr: "Amal", ar: "أمل" },
    role: { en: "HR Director", fr: "Directrice des ressources humaines", ar: "مديرة الموارد البشرية" },
    way: {
      en: "Real situations, one competency at a time. She walks you through each story: the situation, your part, the result, the lesson.",
      fr: "Des situations réelles, une compétence à la fois. Elle vous fait dérouler chaque histoire : la situation, votre rôle, le résultat, la leçon.",
      ar: "مواقف حقيقية، كفاءة واحدة في كل مرة. ترافقك خطوة بخطوة في كل قصة: الموقف ودورك والنتيجة والدرس.",
    },
    best: { en: "Competency and behavioural interviews", fr: "Entretiens par compétences", ar: "مقابلات الكفاءات والسلوك" },
    looks: { en: "structure and real examples", fr: "la structure et les exemples réels", ar: "ترتيب الإجابة والأمثلة الحقيقية" },
  },
  karim: {
    id: "karim", her: false, type: "professional", voice: 8, speed: 1.05,
    name: { en: "Karim", fr: "Karim", ar: "كريم" },
    role: { en: "Technical Recruiter", fr: "Recruteur technique", ar: "مسؤول توظيف تقني" },
    way: {
      en: "How you really do the work. He picks one subject and keeps going deeper: how, why, what if.",
      fr: "Votre façon concrète de travailler. Il prend un sujet et creuse : comment, pourquoi, et si.",
      ar: "كيف تؤدي عملك فعلاً. يختار موضوعاً واحداً ويتعمق فيه: كيف، ولماذا، وماذا لو.",
    },
    best: { en: "Technical and specialist jobs", fr: "Métiers techniques et spécialisés", ar: "الوظائف التقنية والتخصصية" },
    looks: { en: "role knowledge and problem-solving", fr: "la maîtrise du métier et la résolution de problèmes", ar: "معرفة المهنة وحل المشكلات" },
  },
  sofia: {
    id: "sofia", her: true, type: "professional", voice: 2, speed: 1,
    name: { en: "Sofia", fr: "Sofia", ar: "صوفيا" },
    role: { en: "Hospitality Director", fr: "Directrice hôtellerie-restauration", ar: "مديرة ضيافة" },
    way: {
      en: "She puts you on the floor: a full house, an unhappy guest, a colleague missing. Then the scene gets harder.",
      fr: "Elle vous met en service : une salle pleine, un client mécontent, un collègue absent. Puis la scène se complique.",
      ar: "تضعك في قلب الخدمة: صالة ممتلئة، ضيف غير راضٍ، زميل غائب. ثم يزداد الموقف صعوبة.",
    },
    best: { en: "Luxury hotels, restaurants, bars", fr: "Hôtels de luxe, restaurants, bars", ar: "الفنادق الفاخرة والمطاعم والبارات" },
    looks: { en: "the guest, the standard and your exact words", fr: "le client, le standard et vos mots exacts", ar: "الضيف والمعايير وكلماتك بالضبط" },
  },
  adam: {
    id: "adam", her: false, type: "executive", voice: 6, speed: 0.98,
    name: { en: "Adam", fr: "Adam", ar: "آدم" },
    role: { en: "Executive Recruiter", fr: "Recruteur de dirigeants", ar: "مستشار توظيف القيادات" },
    way: {
      en: "Few words, hard questions: your results, your decisions, your numbers, and how you lead the people who lead others.",
      fr: "Peu de mots, des questions exigeantes : vos résultats, vos décisions, vos chiffres et votre façon de diriger des responsables.",
      ar: "كلمات قليلة وأسئلة صعبة: نتائجك وقراراتك وأرقامك وكيف تقود من يقودون غيرهم.",
    },
    best: { en: "Managers, directors, executives", fr: "Managers, directeurs, dirigeants", ar: "المدراء والمدراء التنفيذيون" },
    looks: { en: "results, decisions and leadership", fr: "les résultats, les décisions et le leadership", ar: "النتائج والقرارات والقيادة" },
  },
};

/** Sessions from before the five interviewers kept "lina", a look that no longer exists: Maya stands in for her. */
export const whoOf = (id: unknown): WhoId => ((WHO_IDS as unknown[]).includes(id) ? (id as WhoId) : id === "lina" ? "maya" : "amal");
