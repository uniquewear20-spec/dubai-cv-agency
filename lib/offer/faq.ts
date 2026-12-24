// lib/offer/faq.ts — the questions customers ask, once, by topic. The FAQ page shows all of them; other pages pick
// the few that belong to them by id. Numbers come from the price list, so an answer can't disagree with a page.
import { TIERS } from "@/lib/checkout/catalog";
import { PORTFOLIOS } from "@/lib/portfolios";
import { CONCEPTS } from "@/lib/showcase/catalog";
import { L, type L10n } from "./l10n";
import { SERVICE_PLANS, VERSIONS } from "./plans";
import { PORTFOLIO_FROM, WEBSITE_FROM, servicePrice } from "./services";

const PRO = SERVICE_PLANS["pro-30"];

export interface Faq { id: string; q: L10n; a: L10n; link?: { href: string; name: L10n } }
export interface FaqTopic { id: string; name: L10n; items: Faq[] }

const refundLink = { href: "/refund/", name: L("Read the refund policy", "Lire la politique de remboursement", "اقرأ سياسة الاسترداد") };
const from = Math.min(...Object.values(TIERS).map(t => t.price)), to = Math.max(...Object.values(TIERS).map(t => t.price));
const site = (n: number) => n.toLocaleString("en-US");

export const FAQ: FaqTopic[] = [
  {
    id: "cv", name: L("CV services", "Services CV", "خدمات السيرة الذاتية"),
    items: [
      {
        id: "who-writes",
        q: L("Who writes my CV?", "Qui rédige mon CV ?", "من يكتب سيرتي الذاتية؟"),
        a: L(
          "A career specialist, from your real experience and the brief you fill in after payment: your current CV, the roles you're aiming for and anything else we should know.",
          "Un spécialiste carrière, à partir de votre parcours réel et du brief que vous remplissez après le paiement : votre CV actuel, les postes visés et tout ce que nous devons savoir.",
          "مختص في المسارات المهنية، اعتماداً على خبرتك الحقيقية والمعلومات التي ترسلها بعد الدفع: سيرتك الحالية والوظائف التي تستهدفها وكل ما ينبغي أن نعرفه.",
        ),
      },
      {
        id: "real-experience",
        q: L("Will you add experience or results I don't have?", "Allez-vous ajouter des expériences ou des résultats que je n'ai pas ?", "هل ستضيفون خبرات أو نتائج لا أملكها؟"),
        a: L(
          "No. We help you put your results into words, and every figure comes from you. An invented detail can cost you the job at interview or in a background check.",
          "Non. Nous vous aidons à formuler vos résultats, et chaque chiffre vient de vous. Un détail inventé peut vous coûter le poste en entretien ou lors d'une vérification d'antécédents.",
          "لا. نساعدك على صياغة نتائجك، وكل رقم مصدره أنت. فالتفصيل المختلَق قد يكلّفك الوظيفة في المقابلة أو عند التحقق من خلفيتك.",
        ),
      },
      {
        id: "ats",
        q: L("ATS-friendly or designed: which one do I need?", "Compatible ATS ou design : lequel me faut-il ?", "متوافقة مع الفرز الآلي أم بتصميم مميز: أيهما أحتاج؟"),
        a: L(
          "Use the ATS-friendly CV for online portals: one column, real text, standard headings and the keywords of the role. Use the designed CV when a person opens it first, by email or in a meeting. Each screening system is set up differently, so we don't promise a score.",
          "Prenez le CV compatible ATS pour les portails en ligne : une colonne, du vrai texte, des titres standard et les mots-clés du poste. Prenez le CV design lorsqu'une personne l'ouvre en premier, par e-mail ou en rendez-vous. Chaque logiciel de tri est réglé différemment : nous ne promettons donc aucune note.",
          "استخدم النسخة المتوافقة مع الفرز الآلي لبوابات التقديم: عمود واحد ونص حقيقي وعناوين قياسية وكلمات الوظيفة المفتاحية. واستخدم النسخة المصمَّمة حين يفتحها شخص أولاً، بالبريد أو في لقاء. ولأن كل نظام فرز مضبوط بطريقة مختلفة، لا نعد بأي تقييم.",
        ),
      },
      {
        id: "languages",
        q: L("Which languages do you write in?", "Dans quelles langues rédigez-vous ?", "بأي لغات تكتبون؟"),
        a: L(
          "English, French and Arabic. If you need another language, ask us before you order.",
          "En français, en anglais et en arabe. Pour une autre langue, demandez-nous avant de commander.",
          "بالعربية والإنجليزية والفرنسية. وإن احتجت لغة أخرى فاسألنا قبل الطلب.",
        ),
      },
      {
        id: "guarantee",
        q: L("Do you guarantee interviews or a job?", "Garantissez-vous des entretiens ou un emploi ?", "هل تضمنون المقابلات أو الحصول على وظيفة؟"),
        a: L(
          "No. We give you the strongest honest case, but employers decide on interviews, offers and salaries.",
          "Non. Nous défendons au mieux votre candidature, honnêtement, mais ce sont les employeurs qui décident des entretiens, des offres et des salaires.",
          "لا. نقدّم أقوى صورة صادقة لك، لكن أصحاب العمل هم من يقررون المقابلات والعروض والرواتب.",
        ),
      },
    ],
  },
  {
    id: "linkedin", name: L("LinkedIn", "LinkedIn", "لينكدإن"),
    items: [
      {
        id: "li-difference",
        q: L("What is the difference between the makeover and the full transformation?", "Quelle différence entre la refonte et la transformation complète ?", "ما الفرق بين التجديد والتحويل الكامل؟"),
        a: L(
          `The makeover (AED ${servicePrice("linkedin")}) rewrites your profile with the keywords recruiters search for. The full transformation (AED ${servicePrice("linkedin-full")}) adds personal branding: one clear position that your whole profile supports.`,
          `La refonte (${servicePrice("linkedin")} AED) réécrit votre profil avec les mots-clés que cherchent les recruteurs. La transformation complète (${servicePrice("linkedin-full")} AED) ajoute le personal branding : un positionnement clair que tout le profil soutient.`,
          `يعيد التجديد (${servicePrice("linkedin")} درهماً) كتابة ملفك بالكلمات التي يبحث عنها مسؤولو التوظيف. ويضيف التحويل الكامل (${servicePrice("linkedin-full")} درهماً) بناء علامتك الشخصية: تموضع واحد واضح يدعمه ملفك كله.`,
        ),
        link: { href: "/linkedin/", name: L("Compare the two", "Comparer les deux", "قارن بينهما") },
      },
      {
        id: "li-password",
        q: L("Do you need my LinkedIn password?", "Avez-vous besoin de mon mot de passe LinkedIn ?", "هل تحتاجون كلمة مرور حسابي على لينكدإن؟"),
        a: L(
          "No, and please never send it. You receive the finished text for each section, ready to paste into your profile.",
          "Non, et ne nous l'envoyez jamais. Vous recevez le texte final de chaque section, prêt à coller dans votre profil.",
          "لا، ولا ترسلها أبداً. تستلم النص النهائي لكل قسم جاهزاً للصق في ملفك.",
        ),
      },
    ],
  },
  {
    id: "packages", name: L("Packages and pricing", "Formules et tarifs", "الباقات والأسعار"),
    items: [
      {
        id: "which-package",
        q: L("Which package should I choose?", "Quelle formule choisir ?", "أي باقة أختار؟"),
        a: L(
          "Start from what is holding you back. CV only: CV Essentials. CV and LinkedIn: Career Advantage. A complete, active search: Career Automation. A senior move with a consultant beside you: Executive Career Suite.",
          "Partez de ce qui vous freine. Le CV seul : CV Essentiel. Le CV et LinkedIn : Avantage Carrière. Une recherche large et active : Carrière Automatisée. Un poste senior avec un consultant à vos côtés : Suite Carrière Exécutive.",
          "ابدأ بما يعيقك. السيرة فقط: أساسيات السيرة الذاتية. السيرة ولينكدإن: الميزة المهنية. بحث واسع ونشط: أتمتة المسار المهني. انتقال قيادي مع مستشار إلى جانبك: الباقة التنفيذية المتكاملة.",
        ),
        link: { href: "/pricing/#find", name: L("Find my package", "Trouver ma formule", "اختر باقتي") },
      },
      {
        id: "cost",
        q: L("How much does it cost?", "Combien cela coûte-t-il ?", "كم التكلفة؟"),
        a: L(
          `Packages cost AED ${from} to AED ${to}. Single services start at AED ${servicePrice("cover-letter")}. Everything is one payment, with no subscription.`,
          `Les formules vont de ${from} à ${to} AED. Les services à l'unité commencent à ${servicePrice("cover-letter")} AED. Tout se règle en un seul paiement, sans abonnement.`,
          `تتراوح الباقات بين ${from} و${to} درهماً، وتبدأ الخدمات المنفردة من ${servicePrice("cover-letter")} درهماً. كل شيء بدفعة واحدة دون اشتراك.`,
        ),
        link: { href: "/pricing/", name: L("See all prices", "Voir tous les tarifs", "اطّلع على كل الأسعار") },
      },
      {
        id: "applications",
        q: L("How do the AI applications work?", "Comment fonctionnent les candidatures IA ?", "كيف تعمل الطلبات بالذكاء الاصطناعي؟"),
        a: L(
          `You choose a job, and the agent writes a complete CV and a cover letter for it from your own CV. That is one application, in up to ${VERSIONS} versions. You read it, change it and approve it. When the listing gives an email address we send it for you. On an employer's own site you send it, with your files and answers ready.`,
          `Vous choisissez une offre, et l'agent écrit un CV complet et une lettre à partir de votre CV. C'est une candidature, en ${VERSIONS} versions au plus. Vous la lisez, la modifiez et la validez. Quand l'annonce donne une adresse e-mail, nous l'envoyons pour vous. Sur le site d'un employeur, vous l'envoyez, avec vos fichiers et vos réponses prêts.`,
          `تختار وظيفة فيكتب الوكيل لها سيرة كاملة وخطاب تغطية من سيرتك. هذا طلب واحد بما يصل إلى ${VERSIONS} نسخ. تقرؤه وتعدّله وتوافق عليه. وحين يذكر الإعلان بريداً نرسله عنك، أما في موقع صاحب العمل فترسله أنت وملفاتك وإجاباتك جاهزة.`,
        ),
        link: { href: "/pricing/#application", name: L("See one application, step by step", "Voir une candidature, étape par étape", "شاهد طلباً خطوة بخطوة") },
      },
      {
        id: "used-up",
        q: L("What happens when my applications or my days run out?", "Que se passe-t-il quand mes candidatures ou mes jours sont écoulés ?", "ماذا يحدث حين تنتهي طلباتي أو أيامي؟"),
        a: L(
          `Everything you prepared stays yours, and searching, ranking and tracking stay free. You can add ${PRO.applications} applications and ${PRO.days} days for AED ${servicePrice("pro-30")}, or move to a larger package. Your days count from when you first open the agent, not from the payment.`,
          `Tout ce que vous avez préparé reste à vous, et la recherche, le classement et le suivi restent gratuits. Vous pouvez ajouter ${PRO.applications} candidatures et ${PRO.days} jours pour ${servicePrice("pro-30")} AED, ou passer à une formule supérieure. Vos jours comptent à partir de la première ouverture de l'agent, pas du paiement.`,
          `يبقى لك كل ما جهّزته، ويبقى البحث والترتيب والمتابعة مجاناً. ويمكنك إضافة ${PRO.applications} طلباً و${PRO.days} يوماً مقابل ${servicePrice("pro-30")} درهماً، أو الانتقال إلى باقة أكبر. وتُحسب أيامك من أول فتح للوكيل لا من يوم الدفع.`,
        ),
        link: { href: "/pricing/#allowance", name: L("How the allowance works", "Comment fonctionne le quota", "كيف يعمل الرصيد") },
      },
      {
        id: "one-service",
        q: L("Can I buy one service on its own?", "Puis-je acheter un seul service ?", "هل يمكنني شراء خدمة واحدة فقط؟"),
        a: L(
          "Yes. Every service has its own price, and two or more together cost less. If a package holds the same services for less, we show it to you before you pay.",
          "Oui. Chaque service a son prix, et deux services ou plus coûtent moins cher ensemble. Si une formule contient les mêmes services pour moins cher, nous vous la montrons avant le paiement.",
          "نعم. لكل خدمة سعرها، والجمع بين خدمتين أو أكثر أقل تكلفة. وإن كانت إحدى الباقات تضم الخدمات نفسها بسعر أقل، نعرضها عليك قبل الدفع.",
        ),
        link: { href: "/pricing/#services", name: L("See single services", "Voir les services à l'unité", "اطّلع على الخدمات المنفردة") },
      },
    ],
  },
  {
    id: "portfolios", name: L("Personal portfolio websites", "Sites portfolio personnels", "المواقع التعريفية الشخصية"),
    items: [
      {
        id: "pf-what",
        q: L("What is a personal portfolio website?", "Qu'est-ce qu'un site portfolio personnel ?", "ما هو الموقع التعريفي الشخصي؟"),
        a: L(
          `A website about one person: your experience, your work and how to reach you, at one address you can put on your CV and LinkedIn. It starts at AED ${PORTFOLIO_FROM}.`,
          `Un site consacré à une personne : votre parcours, votre travail et comment vous joindre, à une seule adresse à mettre sur votre CV et LinkedIn. À partir de ${PORTFOLIO_FROM} AED.`,
          `موقع عن شخص واحد: خبرتك وأعمالك وطريقة التواصل معك، في عنوان واحد تضعه في سيرتك وعلى لينكدإن. يبدأ من ${PORTFOLIO_FROM} درهماً.`,
        ),
        link: { href: "/portfolios/", name: L("Meet the portfolios", "Découvrir les portfolios", "تعرّف على المواقع") },
      },
      {
        id: "pf-real",
        q: L("Are the example portfolios real people?", "Les portfolios d'exemple sont-ils de vraies personnes ?", "هل نماذج المواقع لأشخاص حقيقيين؟"),
        a: L(
          `One is a real client's live website. The other ${PORTFOLIOS.filter(p => p.kind === "concept").length} are working websites we designed for invented people, and each one is marked as fictional.`,
          `L'un est le site en ligne d'un vrai client. Les ${PORTFOLIOS.filter(p => p.kind === "concept").length} autres sont des sites qui fonctionnent, conçus pour des personnes inventées, et chacun est signalé comme fictif.`,
          `أحدها موقع فعلي لعميل حقيقي. أما الـ${PORTFOLIOS.filter(p => p.kind === "concept").length} الأخرى فمواقع تعمل صمّمناها لأشخاص متخيَّلين، وكل منها موسوم بأنه افتراضي.`,
        ),
      },
      {
        id: "pf-domain",
        q: L("Is a domain name included?", "Un nom de domaine est-il inclus ?", "هل يشمل السعر اسم نطاق؟"),
        a: L(
          "No. The price covers designing and building the website. Before we start, we agree with you on the address where it will be published. If you want a domain name of your own, say so in your brief and we tell you what it costs before you decide.",
          "Non. Le prix couvre la conception et la réalisation du site. Avant de commencer, nous convenons avec vous de l'adresse où il sera publié. Si vous voulez votre propre nom de domaine, dites-le dans votre brief : nous vous indiquons son coût avant que vous décidiez.",
          "لا. يشمل السعر تصميم الموقع وبناءه. ونتفق معك قبل البدء على العنوان الذي سيُنشر عليه. وإن أردت اسم نطاق خاصاً بك فاذكر ذلك في معلوماتك، ونخبرك بتكلفته قبل أن تقرر.",
        ),
      },
      {
        id: "pf-business",
        q: L("Can my portfolio be a website for my company?", "Mon portfolio peut-il servir de site à mon entreprise ?", "هل يصلح موقعي التعريفي موقعاً لشركتي؟"),
        a: L(
          "It is made for one person. A company needs pages for its services, its team and often bookings or a shop. That is a business website.",
          "Il est conçu pour une personne. Une entreprise a besoin de pages pour ses services, son équipe, et souvent de réservations ou d'une boutique : c'est un site d'entreprise.",
          "صُمّم لشخص واحد. أما الشركة فتحتاج صفحات لخدماتها وفريقها، وغالباً حجوزات أو متجراً: وهذا موقع أعمال.",
        ),
        link: { href: "/websites/", name: L("See business websites", "Voir les sites d'entreprise", "اطّلع على مواقع الأعمال") },
      },
    ],
  },
  {
    id: "websites", name: L("Business websites", "Sites d'entreprise", "مواقع الأعمال"),
    items: [
      {
        id: "ws-cost",
        q: L("How much does a business website cost?", "Combien coûte un site d'entreprise ?", "كم تكلفة موقع الشركة؟"),
        a: L(
          `From AED ${site(WEBSITE_FROM)}. The price depends on the pages, the languages and what the website has to do. You tell us what you need, and we reply with a quote and a timeline before you pay anything.`,
          `À partir de ${site(WEBSITE_FROM)} AED. Le prix dépend des pages, des langues et de ce que le site doit faire. Dites-nous ce qu'il vous faut : nous répondons avec un devis et un délai avant tout paiement.`,
          `ابتداءً من ${site(WEBSITE_FROM)} درهم. ويعتمد السعر على الصفحات واللغات وما يجب أن يؤديه الموقع. أخبرنا بما تحتاجه، ونرد بعرض سعر وجدول زمني قبل أن تدفع أي شيء.`,
        ),
        link: { href: "/websites/#start", name: L("Ask for a quote", "Demander un devis", "اطلب عرض سعر") },
      },
      {
        id: "ws-real",
        q: L("Are the example businesses real?", "Les entreprises d'exemple existent-elles ?", "هل الشركات المعروضة حقيقية؟"),
        a: L(
          `No. The ${CONCEPTS.length} websites work, but the businesses are ideas of ours. Their shops and booking forms are demonstrations: nothing is sold and no payment is taken.`,
          `Non. Les ${CONCEPTS.length} sites fonctionnent, mais les entreprises sont nos inventions. Leurs boutiques et formulaires de réservation sont des démonstrations : rien n'est vendu et aucun paiement n'est pris.`,
          `لا. المواقع الـ${CONCEPTS.length} تعمل، لكن الشركات من ابتكارنا. ومتاجرها ونماذج الحجز فيها للعرض: لا يُباع شيء ولا يُؤخذ أي دفع.`,
        ),
      },
      {
        id: "ws-payments",
        q: L("Can my website take payments and bookings?", "Mon site pourra-t-il encaisser et prendre des réservations ?", "هل يمكن لموقعي استقبال المدفوعات والحجوزات؟"),
        a: L(
          "Yes, through a payment or booking service in your company's name. Which one depends on your country, and it is part of your quote.",
          "Oui, grâce à un service de paiement ou de réservation au nom de votre entreprise. Le choix dépend de votre pays et figure dans votre devis.",
          "نعم، عبر خدمة دفع أو حجز باسم شركتك. ويعتمد اختيارها على بلدك وتكون جزءاً من عرض السعر.",
        ),
      },
    ],
  },
  {
    id: "ai", name: L("AI tools", "Outils IA", "أدوات الذكاء الاصطناعي"),
    items: [
      {
        id: "xray",
        q: L("How does the free CV X-Ray work?", "Comment fonctionne la radiographie de CV gratuite ?", "كيف يعمل فحص السيرة المجاني؟"),
        a: L(
          "Add your CV as a PDF or Word file, and a job ad if you have one. It is read in your browser and never uploaded. You see seven checks, from readability to fit with the role. It uses fixed rules and isn't an official ATS score.",
          "Ajoutez votre CV en PDF ou Word, et une offre si vous en avez une. Il est lu dans votre navigateur et jamais envoyé. Vous voyez sept vérifications, de la lisibilité à l'adéquation au poste. L'outil suit des règles fixes : ce n'est pas une note ATS officielle.",
          "أضف سيرتك بصيغة PDF أو Word، مع إعلان الوظيفة إن وُجد. تُقرأ داخل متصفحك ولا تُرفع أبداً. ترى سبعة فحوص، من قابلية القراءة إلى التوافق مع الوظيفة. يعتمد على قواعد ثابتة وليس تقييماً رسمياً.",
        ),
        link: { href: "/x-ray/", name: L("Run the free X-Ray", "Lancer la radiographie gratuite", "ابدأ الفحص المجاني") },
      },
      {
        id: "agent",
        q: L("What does the AI job agent do, and what doesn't it do?", "Que fait l'agent emploi IA, et que ne fait-il pas ?", "ماذا يفعل وكيل الوظائف وماذا لا يفعل؟"),
        a: L(
          "It searches public job sources, ranks the listings against your CV and tracks your applications. That is free for everyone. With a package it also writes a CV and a cover letter for each job you choose, and emails the ones you approve when the listing gives an address. It doesn't fill in forms on employers' sites or job boards, and it sends nothing without your approval.",
          "Il cherche dans des sources d'offres publiques, classe les annonces selon votre CV et suit vos candidatures. C'est gratuit pour tous. Avec une formule, il écrit aussi un CV et une lettre pour chaque offre choisie, et envoie par e-mail celles que vous validez quand l'annonce donne une adresse. Il ne remplit pas les formulaires des employeurs ni des sites d'emploi, et n'envoie rien sans votre accord.",
          "يبحث في مصادر وظائف عامة ويرتّب الإعلانات حسب سيرتك ويتابع طلباتك، وهذا مجاني للجميع. ومع أي باقة يكتب أيضاً سيرة وخطاب تغطية لكل وظيفة تختارها، ويرسل بالبريد ما توافق عليه حين يذكر الإعلان عنواناً. لا يملأ نماذج مواقع أصحاب العمل أو مواقع التوظيف، ولا يرسل شيئاً دون موافقتك.",
        ),
        link: { href: "/ai-tools/", name: L("Compare free and paid", "Comparer gratuit et payant", "قارن بين المجاني والمدفوع") },
      },
      {
        id: "sources",
        q: L("Where does the agent find jobs?", "Où l'agent trouve-t-il les offres ?", "من أين يجد الوكيل الوظائف؟"),
        a: L(
          "In five public sources: Workable, Himalayas, Jobicy, Remotive and Arbeitnow, each linked to the original listing. LinkedIn, Indeed, Bayt and GulfTalent don't give open access, so the agent opens the same search there. You can also add any listing by hand.",
          "Dans cinq sources publiques : Workable, Himalayas, Jobicy, Remotive et Arbeitnow, avec le lien vers l'annonce d'origine. LinkedIn, Indeed, Bayt et GulfTalent ne donnent pas d'accès ouvert : l'agent y ouvre la même recherche. Vous pouvez aussi ajouter une annonce à la main.",
          "في خمسة مصادر عامة: Workable وHimalayas وJobicy وRemotive وArbeitnow، مع رابط الإعلان الأصلي. أما LinkedIn وIndeed وBayt وGulfTalent فلا تتيح وصولاً مفتوحاً، لذا يفتح الوكيل البحث نفسه هناك. ويمكنك إضافة أي إعلان يدوياً.",
        ),
      },
      {
        id: "ai-drafts",
        q: L("Does AI write my CV?", "L'IA écrit-elle mon CV ?", "هل يكتب الذكاء الاصطناعي سيرتي؟"),
        a: L(
          "Your main CV is written by a specialist. The agent then writes a version of it for each job you choose. Every line is traced back to your own CV, and anything it doesn't support is left out or marked for you to check.",
          "Votre CV principal est écrit par un spécialiste. L'agent en écrit ensuite une version pour chaque offre choisie. Chaque ligne est reliée à votre CV, et ce qu'il ne confirme pas est écarté ou signalé pour que vous le vérifiiez.",
          "سيرتك الأساسية يكتبها مختص. ثم يكتب الوكيل نسخة منها لكل وظيفة تختارها. يعود كل سطر إلى سيرتك، وما لا تدعمه يُحذف أو يُعلَّم لتراجعه.",
        ),
      },
      {
        id: "coach",
        q: L("Is the interview coach a real person?", "Le coach d'entretien est-il une vraie personne ?", "هل مدرّب المقابلات شخص حقيقي؟"),
        a: L(
          "No. An animated interviewer asks questions for your role in English, French or Arabic, and you answer by voice or by typing. It follows up, then scores your words on eight criteria with fixed rules. It doesn't judge your voice, accent or face.",
          "Non. Un recruteur animé pose des questions sur votre métier en français, en anglais ou en arabe, et vous répondez à voix haute ou par écrit. Il relance, puis note vos mots sur huit critères selon des règles fixes. Il ne juge ni votre voix, ni votre accent, ni votre visage.",
          "لا. يطرح محاوِر متحرك أسئلة عن وظيفتك بالعربية أو الإنجليزية أو الفرنسية، وتجيب بصوتك أو بالكتابة. يتابع إجاباتك ثم يقيّم كلماتك وفق ثمانية معايير بقواعد ثابتة، ولا يحكم على صوتك أو لهجتك أو وجهك.",
        ),
        link: { href: "/ai-tools/#coach", name: L("See the interview coach", "Voir le coach d'entretien", "اطّلع على مدرّب المقابلات") },
      },
      {
        id: "assessments",
        q: L("Will you take tests or interviews for me?", "Passerez-vous des tests ou des entretiens à ma place ?", "هل ستجرون الاختبارات أو المقابلات بدلاً مني؟"),
        a: L(
          "No. Tests, video interviews and portal sign-ups have to be yours. Doing them for you would mislead the employer.",
          "Non. Les tests, les entretiens vidéo et les inscriptions sur les portails doivent être faits par vous. Les faire à votre place tromperait l'employeur.",
          "لا. الاختبارات ومقابلات الفيديو والتسجيل في البوابات يجب أن تقوم بها بنفسك، فأداؤها نيابةً عنك تضليل لصاحب العمل.",
        ),
      },
    ],
  },
  {
    id: "payment", name: L("Payment", "Paiement", "الدفع"),
    items: [
      {
        id: "pay",
        q: L("How can I pay?", "Comment puis-je payer ?", "كيف يمكنني الدفع؟"),
        a: L(
          "Packages: by card, Apple Pay or Google Pay on Gumroad, or with PayPal. Single services: with PayPal, which also takes cards in many countries. Prices are listed in dirhams and charged in US dollars at the official rate. Gumroad may add tax where it applies.",
          "Formules : par carte, Apple Pay ou Google Pay sur Gumroad, ou avec PayPal. Services à l'unité : avec PayPal, qui accepte aussi les cartes dans de nombreux pays. Les prix sont affichés en dirhams et débités en dollars US au taux officiel. Gumroad peut ajouter la TVA selon votre pays.",
          "الباقات: بالبطاقة أو Apple Pay أو Google Pay عبر Gumroad، أو عبر PayPal. والخدمات المنفردة: عبر PayPal الذي يقبل البطاقات أيضاً في بلدان كثيرة. الأسعار معروضة بالدرهم وتُخصم بالدولار الأمريكي وفق السعر الرسمي. وقد يضيف Gumroad ضريبة حيث تنطبق.",
        ),
      },
      {
        id: "after-pay",
        q: L("What happens after I pay?", "Que se passe-t-il après le paiement ?", "ماذا يحدث بعد الدفع؟"),
        a: L(
          "The payment provider confirms your payment, and you get an order reference with a link to a short form. There you upload your CV and name the roles and countries you want. We start when your brief is complete.",
          "Le prestataire confirme votre paiement et vous recevez une référence de commande avec un lien vers un court formulaire. Vous y déposez votre CV et indiquez les postes et pays visés. Nous commençons dès que votre brief est complet.",
          "يؤكد مزوّد الدفع عمليتك وتحصل على رقم طلب مع رابط إلى نموذج قصير. ترفع فيه سيرتك وتحدد الوظائف والدول التي تريدها، ونبدأ فور اكتمال معلوماتك.",
        ),
      },
      {
        id: "declined",
        q: L("My payment was declined. What now?", "Mon paiement a été refusé. Que faire ?", "رُفض دفعي. ماذا أفعل؟"),
        a: L(
          "Nothing was charged and no order was created. Try another card or the other payment method. If it keeps failing, message us on WhatsApp.",
          "Rien n'a été débité et aucune commande n'a été créée. Essayez une autre carte ou l'autre moyen de paiement. Si cela continue, écrivez-nous sur WhatsApp.",
          "لم يُخصم أي مبلغ ولم يُنشأ أي طلب. جرّب بطاقة أخرى أو طريقة الدفع الثانية. وإن تكرر الرفض فراسلنا عبر واتساب.",
        ),
      },
    ],
  },
  {
    id: "delivery", name: L("Delivery and revisions", "Livraison et révisions", "التسليم والتعديلات"),
    items: [
      {
        id: "speed",
        q: L("When will I receive my CV?", "Quand vais-je recevoir mon CV ?", "متى أستلم سيرتي؟"),
        a: L(
          "The first draft arrives within 48 hours of your complete brief. LinkedIn work and sessions follow on dates we agree with you. The AI agent is yours to open as soon as your payment is confirmed.",
          "La première version arrive sous 48 heures après votre brief complet. LinkedIn et les séances suivent à des dates fixées avec vous. L'agent IA est à vous dès que votre paiement est confirmé.",
          "تصلك المسودة الأولى خلال 48 ساعة من اكتمال معلوماتك. ثم يأتي لينكدإن والجلسات في مواعيد نتفق عليها معك. أما الوكيل فيمكنك فتحه فور تأكيد الدفع.",
        ),
      },
      {
        id: "revisions",
        q: L("How many revisions do I get?", "À combien de révisions ai-je droit ?", "كم تعديلاً أحصل عليه؟"),
        a: L(
          "As many as you need for 30 days after delivery, within your original brief. A change of direction, such as a different industry, may be quoted as new work.",
          "Autant que nécessaire pendant 30 jours après la livraison, dans le cadre de votre brief initial. Un changement de cap, comme un autre secteur, peut faire l'objet d'un nouveau devis.",
          "بقدر ما تحتاج لمدة 30 يوماً بعد التسليم، ضمن معلوماتك الأصلية. أما تغيير الاتجاه، كالانتقال إلى مجال آخر، فقد يُسعَّر كعمل جديد.",
        ),
      },
    ],
  },
  {
    id: "refunds", name: L("Refunds", "Remboursements", "الاسترداد"),
    items: [
      {
        id: "refund",
        q: L("Can I get a refund?", "Puis-je être remboursé ?", "هل يمكنني استرداد المبلغ؟"),
        a: L(
          "Yes. Ask within 7 days of your purchase and you get the full amount back, to the payment method you used.",
          "Oui. Demandez-le dans les 7 jours suivant l'achat : vous récupérez la totalité, sur le moyen de paiement utilisé.",
          "نعم. اطلبه خلال 7 أيام من الشراء ويعود إليك المبلغ كاملاً إلى وسيلة الدفع التي استخدمتها.",
        ),
        link: refundLink,
      },
    ],
  },
  {
    id: "privacy", name: L("Privacy", "Confidentialité", "الخصوصية"),
    items: [
      {
        id: "privacy",
        q: L("Who sees my CV and my details?", "Qui voit mon CV et mes informations ?", "من يطّلع على سيرتي ومعلوماتي؟"),
        a: L(
          "The people who deliver your order, and the services that carry it, such as our email and payment providers. We never publish client documents. You can ask us to delete your data at any time.",
          "Les personnes qui réalisent votre commande, et les services qui l'acheminent, comme notre messagerie et le prestataire de paiement. Nous ne publions jamais de documents clients. Vous pouvez demander la suppression de vos données à tout moment.",
          "من ينفّذون طلبك، والخدمات التي ينتقل عبرها مثل مزوّد البريد ومزوّد الدفع. لا ننشر وثائق العملاء أبداً، ويمكنك طلب حذف بياناتك في أي وقت.",
        ),
        link: { href: "/privacy/", name: L("Read the privacy policy", "Lire la politique de confidentialité", "اقرأ سياسة الخصوصية") },
      },
      {
        id: "privacy-tools",
        q: L("Do the AI tools upload my CV?", "Les outils IA envoient-ils mon CV ?", "هل ترفع الأدوات سيرتي؟"),
        a: L(
          "The X-Ray and the free agent read it in your browser and keep it there. It leaves your device only if you send us a brief, or approve an application that Zenith emails for you.",
          "La radiographie et l'agent gratuit le lisent dans votre navigateur et l'y laissent. Il ne quitte votre appareil que si vous nous envoyez un brief ou validez une candidature que Zenith envoie pour vous.",
          "يقرأ الفحص والوكيل المجاني سيرتك داخل متصفحك وتبقى فيه. ولا تغادر جهازك إلا إذا أرسلت إلينا معلومات طلبك، أو وافقت على طلب ترسله Zenith بالبريد نيابةً عنك.",
        ),
      },
    ],
  },
];

const BY_ID = new Map(FAQ.flatMap(t => t.items).map(x => [x.id, x]));
export const faqs = (...ids: string[]): Faq[] => ids.map(id => BY_ID.get(id)).filter((x): x is Faq => !!x);
