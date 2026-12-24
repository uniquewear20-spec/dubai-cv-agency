// lib/legal/docs.ts — the privacy policy, terms of service and refund policy, in English, French and Arabic.
// Generated from the previous pages' wording, with the sections about payments, the AI job agent and data handling
// rewritten to match how the site works. Edit here; app/privacy, app/terms and app/refund only render it.

import type { Lang } from "@/lib/site";

export interface LegalSection { id: string; title: string; body: string[] }
export interface LegalDoc { title: string; updated: string; intro: string; highlight?: string; sections: LegalSection[] }

export const PRIVACY: Record<Lang, LegalDoc> = {
  "en": {
    "title": "Privacy Policy",
    "updated": "Last updated: 24 December 2026",
    "intro": "This policy explains what Zenith Dubai CV (“Zenith”, “we”) collects when you use zenithdubaicv.com, our services and the Zenith AI job agent, why we collect it, who processes it for us, and how to have it corrected or deleted.",
    "sections": [
      {
        "id": "01",
        "title": "Information we collect",
        "body": [
          "Enquiries and requests: when you use a form on the site or write to us, we receive your name, email address, message, optional phone number and any files you attach, such as a CV or a photo.",
          "Orders: when you pay through PayPal, PayPal tells us your name, email address, what you bought and whether the payment completed. When you pay through Gumroad, Gumroad tells us your email address and your order. We never receive or store your card details.",
          "Your brief: after a purchase, the brief form sends us your name, email address, optional WhatsApp number, target roles and places, languages, your answers about the services you bought, your CV file and an optional photo, as an email to our mailbox.",
          "Server logs: our hosting provider keeps standard request logs, such as IP address, time and page requested, for security and operations."
        ]
      },
      {
        "id": "02",
        "title": "The Zenith AI job agent",
        "body": [
          "Your agent profile, CV text and the CV file you upload, saved jobs, applications and notes are stored in your own browser (IndexedDB). Your CV is read on your device: the details the agent finds in it (contacts, work history, education, languages) are shown to you to check and are only added to your profile when you choose. You can export or delete all of this at any time in the agent's “Your data” section.",
          "When you search, your browser sends our server only your target roles, countries and work type. Our server asks the job sources and returns the listings; it does not store your search.",
          "When you ask the agent to write an application, or to read your best matches, your CV text with email addresses and phone numbers removed and your name and web links replaced by placeholders, your headline, target roles, languages, listed skills and the job listings concerned are sent through our server to an AI service. The agent names the service and asks for your consent the first time. It is Claude, made by Anthropic, reached directly or through Vercel's AI Gateway, or an open model run through that gateway or by Cloudflare Workers AI. These services do not use your text to train AI models; they may keep it for a limited time for security under their own terms. Zenith does not store what is sent or written: the result is kept in your browser.",
          "When you ask Zenith to email an application, the message, your CV and your letter go to the employer through Resend, the service that sends our emails, with a copy to you. Zenith does not keep a copy. Resend keeps sent emails for up to 30 days.",
          "If you enter an order number or a license key, it is kept in your browser and checked with PayPal or Gumroad when you use something that needs a purchase. For each purchase our server keeps a small record under a one-way code derived from it: when your access started and ends, how many AI applications and emails you have used, and a coded mark for each listing written for. It holds no name, no CV and not the order number or key itself.",
          "If you choose to keep your work on all your devices, your browser encrypts it with a key made from your order number or license key before it is sent. Our server stores only that encrypted copy, which cannot be read without the order number or key.",
          "The interview coach (from Career Advantage, with the 30-day AI job agent, or on its own) keeps your interview reports and progress in your browser. Each answer is sent as text to our server, which chooses the interviewer's next question and scores the interview with fixed rules; the answers are not stored and no AI service receives them. If you answer by speaking, your browser turns your speech into text: in most browsers this is done by the browser maker's speech service (for example Google in Chrome, Microsoft in Edge, Apple in Safari) under its own privacy terms, and Zenith never receives the audio. If you turn on the camera in the coach, the picture is shown only on your screen and is never recorded or sent. The interviewer's voice comes from your device; online voices send the interviewer's lines, not your answers, to the browser maker."
        ]
      },
      {
        "id": "03",
        "title": "How we use your information",
        "body": [
          "We use your information only to answer your enquiries, deliver and support the services you buy, confirm payments, send your documents, and run the agent features you choose to use.",
          "We do not use your personal information for marketing purposes without your explicit consent. We do not sell, rent, or share your information with third parties for commercial purposes under any circumstances."
        ]
      },
      {
        "id": "04",
        "title": "Who processes it for us",
        "body": [
          "We share personal data only with the services that run this site and your order: Vercel (hosting, and the AI Gateway when it is used), Upstash (storage for the agent's usage records and encrypted copies), Resend (sends the site's emails and keeps them for up to 30 days), GoDaddy (our mailbox), PayPal and Gumroad (payments; Gumroad sells digital products as merchant of record and handles their delivery), and Anthropic or Cloudflare (AI writing, only when you use it).",
          "Job sources (Workable, Himalayas, Jobicy, Remotive and Arbeitnow, and Jooble or Adzuna if we connect them) receive only search terms from our server, never your CV or contact details. To show prices in other currencies, your browser requests exchange rates from open.er-api.com.",
          "We may disclose your information if required by applicable law or a valid legal process. In such cases, we will notify you to the extent permitted by law."
        ]
      },
      {
        "id": "05",
        "title": "Data Security",
        "body": [
          "We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. Access to your information is limited to team members directly involved in delivering your service.",
          "While we take every reasonable precaution to safeguard your data, no method of transmission over the internet is entirely secure. We encourage you to contact us via our secure form or WhatsApp for sensitive communications."
        ]
      },
      {
        "id": "06",
        "title": "Cookies and browser storage",
        "body": [
          "We use no advertising or analytics cookies and no third-party behavioural trackers.",
          "Your browser stores your theme, language and currency choices (localStorage) and, if you use the agent, your agent data (IndexedDB). This stays on your device, unless you choose to keep an encrypted copy for your other devices (section 02)."
        ]
      },
      {
        "id": "07",
        "title": "Your Rights",
        "body": [
          "You have the right to access the personal information we hold about you, request correction of inaccurate data, request deletion of your data, withdraw consent for any processing based on consent, and lodge a complaint with a relevant data protection authority.",
          "To exercise any of these rights, please contact us at info@zenithdubaicv.com. We will respond to all legitimate requests within 30 days."
        ]
      },
      {
        "id": "08",
        "title": "Data retention",
        "body": [
          "We retain your information for the duration of your engagement with us and for a reasonable period thereafter for record-keeping, legal, and quality assurance purposes. Files and correspondence are not retained indefinitely.",
          "You may request deletion of your personal data at any time by contacting us at info@zenithdubaicv.com. We will process deletion requests promptly, subject to any legal obligations to retain certain records.",
          "Agent data stays in your browser until you delete it. The encrypted copy for your other devices is deleted when you delete your data, or 400 days after its last change. The usage record of a purchase is deleted 800 days after its last use. PayPal and Gumroad also keep payment records under their own policies."
        ]
      },
      {
        "id": "09",
        "title": "International data transfers",
        "body": [
          "We serve clients globally, and the providers listed above may process your information in other countries, including the United States.",
          "By submitting your information through our website, you acknowledge and consent to this transfer. We ensure appropriate safeguards are in place for any international transfer of personal data."
        ]
      },
      {
        "id": "10",
        "title": "Changes to This Policy",
        "body": [
          "We may update this Privacy Policy from time to time to reflect changes in our practices or applicable law. The date of the most recent revision is indicated at the top of this page.",
          "Continued use of our website or services following any update constitutes your acceptance of the revised policy. We encourage you to review this page periodically."
        ]
      },
      {
        "id": "11",
        "title": "Contact Information",
        "body": [
          "If you have any questions about this Privacy Policy or how we handle your personal data, please contact us at info@zenithdubaicv.com or via WhatsApp at +971 50 287 9462."
        ]
      }
    ]
  },
  "fr": {
    "title": "Politique de Confidentialité",
    "updated": "Dernière mise à jour : 24 décembre 2026",
    "intro": "Cette politique explique ce que Zenith Dubai CV (« Zenith », « nous ») collecte lorsque vous utilisez zenithdubaicv.com, nos services et l'agent emploi Zenith AI, pourquoi, qui le traite pour nous, et comment le faire corriger ou supprimer.",
    "sections": [
      {
        "id": "01",
        "title": "Informations que nous collectons",
        "body": [
          "Demandes : lorsque vous utilisez un formulaire du site ou nous écrivez, nous recevons votre nom, votre adresse e-mail, votre message, votre téléphone si vous le donnez et les fichiers joints, comme un CV ou une photo.",
          "Commandes : lorsque vous payez via PayPal, PayPal nous communique votre nom, votre adresse e-mail, ce que vous avez acheté et si le paiement a abouti. Lorsque vous payez via Gumroad, Gumroad nous communique votre adresse e-mail et votre commande. Nous ne recevons ni ne conservons jamais les données de votre carte.",
          "Votre brief : après un achat, le formulaire de brief nous transmet votre nom, votre adresse e-mail, votre numéro WhatsApp (facultatif), les postes et lieux visés, les langues, vos réponses sur les services achetés, votre CV et une photo facultative, sous forme d'e-mail adressé à notre messagerie.",
          "Journaux du serveur : notre hébergeur conserve des journaux de requêtes standard (adresse IP, heure, page demandée) à des fins de sécurité et d'exploitation."
        ]
      },
      {
        "id": "02",
        "title": "L'agent emploi Zenith AI",
        "body": [
          "Votre profil, le texte et le fichier de votre CV, les offres enregistrées, vos candidatures et vos notes sont stockés dans votre propre navigateur (IndexedDB). Votre CV est lu sur votre appareil : les informations que l'agent y trouve (coordonnées, parcours, formation, langues) vous sont présentées pour vérification et ne sont ajoutées à votre profil que si vous le choisissez. Vous pouvez exporter ou supprimer tout cela à tout moment dans la section « Vos données » de l'agent.",
          "Lorsque vous lancez une recherche, votre navigateur n'envoie à notre serveur que vos postes visés, vos pays et le type de poste. Notre serveur interroge les sources d'offres et renvoie les annonces ; il ne conserve pas votre recherche.",
          "Lorsque vous demandez à l'agent d'écrire une candidature ou de lire vos meilleures offres, le texte de votre CV sans adresses e-mail ni numéros de téléphone (votre nom et vos liens remplacés par des repères), votre accroche, vos postes visés, vos langues, vos compétences et les offres concernées sont transmis par notre serveur à un service d'IA. L'agent nomme ce service et vous demande votre accord la première fois. Il s'agit de Claude, d'Anthropic, joint directement ou par l'AI Gateway de Vercel, ou d'un modèle ouvert exécuté par cette passerelle ou par Cloudflare Workers AI. Ces services n'utilisent pas votre texte pour entraîner des modèles d'IA ; ils peuvent le garder un temps limité pour la sécurité, selon leurs propres conditions. Zenith ne conserve ni ce qui est envoyé ni ce qui est écrit : le résultat reste dans votre navigateur.",
          "Lorsque vous demandez à Zenith d'envoyer une candidature par e-mail, le message, votre CV et votre lettre parviennent à l'employeur par Resend, le service qui envoie nos e-mails, avec une copie pour vous. Zenith n'en conserve aucune copie. Resend garde les e-mails envoyés pendant 30 jours au maximum.",
          "Si vous saisissez un numéro de commande ou une clé de licence, il est conservé dans votre navigateur et vérifié auprès de PayPal ou de Gumroad lorsque vous utilisez une fonction liée à un achat. Pour chaque achat, notre serveur garde une courte fiche sous un code irréversible qui en est dérivé : le début et la fin de votre accès, le nombre de candidatures IA et d'e-mails utilisés, et une marque codée pour chaque offre traitée. Elle ne contient ni nom, ni CV, ni le numéro ou la clé eux-mêmes.",
          "Si vous choisissez de garder votre travail sur tous vos appareils, votre navigateur le chiffre avec une clé tirée de votre numéro de commande ou de votre clé de licence avant de l'envoyer. Notre serveur ne conserve que cette copie chiffrée, illisible sans ce numéro ou cette clé.",
          "Le coach d'entretien (dès Avantage Carrière, avec l'agent emploi IA de 30 jours, ou seul) conserve vos rapports d'entretien et votre progression dans votre navigateur. Chaque réponse est envoyée sous forme de texte à notre serveur, qui choisit la question suivante du recruteur et note l'entretien selon des règles fixes ; les réponses ne sont pas conservées et aucun service d'IA ne les reçoit. Si vous répondez à l'oral, votre navigateur transforme votre voix en texte : dans la plupart des navigateurs, c'est le service vocal de son éditeur qui s'en charge (par exemple Google dans Chrome, Microsoft dans Edge, Apple dans Safari), selon ses propres conditions de confidentialité, et Zenith ne reçoit jamais l'audio. Si vous activez la caméra dans le coach, l'image s'affiche uniquement sur votre écran et n'est jamais enregistrée ni envoyée. La voix du recruteur provient de votre appareil ; les voix en ligne envoient les phrases du recruteur, et non vos réponses, à l'éditeur du navigateur."
        ]
      },
      {
        "id": "03",
        "title": "Utilisation de vos informations",
        "body": [
          "Nous utilisons vos informations uniquement pour répondre à vos demandes, fournir et suivre les services achetés, confirmer les paiements, vous envoyer vos documents et faire fonctionner les fonctions de l'agent que vous choisissez d'utiliser.",
          "Nous n'utilisons pas vos informations à des fins marketing sans votre consentement explicite. Nous ne vendons, ne louons ni ne partageons vos informations avec des tiers à des fins commerciales, en aucune circonstance."
        ]
      },
      {
        "id": "04",
        "title": "Qui les traite pour nous",
        "body": [
          "Nous ne partageons des données personnelles qu'avec les services qui font fonctionner ce site et votre commande : Vercel (hébergement, et l'AI Gateway lorsqu'elle est utilisée), Upstash (stockage des fiches d'usage de l'agent et des copies chiffrées), Resend (envoie les e-mails du site et les garde 30 jours au maximum), GoDaddy (notre messagerie), PayPal et Gumroad (paiements ; Gumroad vend les produits numériques en tant que vendeur officiel et en assure la livraison) et Anthropic ou Cloudflare (rédaction par IA, uniquement lorsque vous l'utilisez).",
          "Les sources d'offres (Workable, Himalayas, Jobicy, Remotive et Arbeitnow, ainsi que Jooble ou Adzuna si nous les connectons) ne reçoivent de notre serveur que des termes de recherche, jamais votre CV ni vos coordonnées. Pour afficher les prix dans d'autres devises, votre navigateur demande les taux de change à open.er-api.com.",
          "Nous pouvons divulguer vos informations si la loi applicable ou une procédure légale valide l'exige. Nous vous en informerons dans la mesure permise par la loi."
        ]
      },
      {
        "id": "05",
        "title": "Sécurité des données",
        "body": [
          "Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, modification, divulgation ou destruction. L'accès est limité aux membres de l'équipe directement impliqués dans la prestation de votre service.",
          "Bien que nous prenions toutes les précautions raisonnables, aucun mode de transmission sur Internet n'est entièrement sécurisé. Nous vous encourageons à nous contacter via notre formulaire sécurisé ou WhatsApp pour les communications sensibles."
        ]
      },
      {
        "id": "06",
        "title": "Cookies et stockage dans le navigateur",
        "body": [
          "Nous n'utilisons aucun cookie publicitaire ou de mesure d'audience, ni aucun outil de suivi comportemental tiers.",
          "Votre navigateur enregistre vos choix de thème, de langue et de devise (localStorage) et, si vous utilisez l'agent, vos données d'agent (IndexedDB). Elles restent sur votre appareil, sauf si vous choisissez d'en garder une copie chiffrée pour vos autres appareils (section 02)."
        ]
      },
      {
        "id": "07",
        "title": "Vos droits",
        "body": [
          "Vous avez le droit d'accéder aux informations personnelles que nous détenons, de demander la correction de données inexactes, de demander leur suppression, de retirer votre consentement, et de déposer une plainte auprès d'une autorité de protection des données.",
          "Pour exercer l'un de ces droits, contactez-nous à info@zenithdubaicv.com. Nous répondrons à toutes les demandes légitimes dans un délai de 30 jours."
        ]
      },
      {
        "id": "08",
        "title": "Conservation des données",
        "body": [
          "Nous conservons vos informations pendant la durée de votre engagement et pour une période raisonnable par la suite, à des fins d'archivage, légales et d'assurance qualité. Les fichiers et la correspondance ne sont pas conservés indéfiniment.",
          "Vous pouvez demander la suppression de vos données à tout moment à info@zenithdubaicv.com. Nous traiterons les demandes rapidement, sous réserve d'obligations légales de conservation.",
          "Les données de l'agent restent dans votre navigateur jusqu'à ce que vous les supprimiez. La copie chiffrée pour vos autres appareils est supprimée quand vous supprimez vos données, ou 400 jours après sa dernière modification. La fiche d'usage d'un achat est supprimée 800 jours après sa dernière utilisation. PayPal et Gumroad conservent aussi les traces de paiement selon leurs propres politiques."
        ]
      },
      {
        "id": "09",
        "title": "Transferts internationaux de données",
        "body": [
          "Nous servons des clients du monde entier, et les prestataires cités plus haut peuvent traiter vos informations dans d'autres pays, notamment aux États-Unis.",
          "En soumettant vos informations via notre site, vous reconnaissez et consentez à ce transfert. Nous veillons à ce que des garanties appropriées soient en place pour tout transfert international."
        ]
      },
      {
        "id": "10",
        "title": "Modifications de cette politique",
        "body": [
          "Nous pouvons mettre à jour cette politique périodiquement pour refléter les évolutions de nos pratiques ou de la législation. La date de la dernière révision est indiquée en haut de cette page.",
          "L'utilisation continue de notre site ou de nos services après toute mise à jour vaut acceptation de la politique révisée. Nous vous encourageons à consulter cette page régulièrement."
        ]
      },
      {
        "id": "11",
        "title": "Coordonnées",
        "body": [
          "Pour toute question concernant cette politique ou la manière dont nous traitons vos données, contactez-nous à info@zenithdubaicv.com ou via WhatsApp au +971 50 287 9462."
        ]
      }
    ]
  },
  "ar": {
    "title": "سياسة الخصوصية",
    "updated": "آخر تحديث: 24 ديسمبر 2026",
    "intro": "توضح هذه السياسة ما تجمعه Zenith Dubai CV («Zenith» أو «نحن») عند استخدامك zenithdubaicv.com وخدماتنا ووكيل الوظائف Zenith AI، ولماذا، ومن يعالجه نيابةً عنا، وكيف تطلب تصحيحه أو حذفه.",
    "sections": [
      {
        "id": "01",
        "title": "المعلومات التي نجمعها",
        "body": [
          "الاستفسارات والطلبات: عند استخدامك أحد نماذج الموقع أو مراسلتنا، نستلم اسمك وبريدك الإلكتروني ورسالتك ورقم هاتفك إن قدّمته وأي ملفات ترفقها، مثل سيرة ذاتية أو صورة.",
          "الطلبات: عند الدفع عبر PayPal، يزوّدنا PayPal باسمك وبريدك الإلكتروني وما اشتريته وما إذا اكتملت الدفعة. وعند الدفع عبر Gumroad، يزوّدنا Gumroad ببريدك الإلكتروني وتفاصيل طلبك. لا نستلم بيانات بطاقتك ولا نحتفظ بها أبداً.",
          "معلومات طلبك: بعد الشراء، يرسل إلينا نموذج المعلومات اسمك وبريدك الإلكتروني ورقم واتساب (اختياري) والوظائف والأماكن المستهدفة واللغات وإجاباتك عن الخدمات التي اشتريتها وملف سيرتك وصورة اختيارية، في رسالة بريد إلكتروني إلى صندوق بريدنا.",
          "سجلات الخادم: يحتفظ مزوّد الاستضافة بسجلات طلبات قياسية، مثل عنوان IP والوقت والصفحة المطلوبة، لأغراض الأمان والتشغيل."
        ]
      },
      {
        "id": "02",
        "title": "وكيل الوظائف Zenith AI",
        "body": [
          "يُخزَّن ملفك في الوكيل ونص سيرتك الذاتية وملفها الذي ترفعه والوظائف المحفوظة والطلبات والملاحظات في متصفحك أنت (IndexedDB). تُقرأ سيرتك الذاتية على جهازك: تُعرض عليك البيانات التي يجدها الوكيل فيها (بيانات التواصل والخبرة والتعليم واللغات) لتراجعها، ولا تُضاف إلى ملفك إلا إذا اخترت ذلك. ويمكنك تصدير ذلك كله أو حذفه في أي وقت من قسم «بياناتك» في الوكيل.",
          "عند البحث، لا يرسل متصفحك إلى خادمنا إلا الوظائف والدول ونوع العمل الذي تستهدفه. يستعلم خادمنا من مصادر الوظائف ويعيد الإعلانات، ولا يحتفظ ببحثك.",
          "عندما تطلب من الوكيل كتابة طلب توظيف أو قراءة أفضل الوظائف المناسبة لك، يُرسل عبر خادمنا إلى خدمة ذكاء اصطناعي نص سيرتك الذاتية بعد حذف عناوين البريد وأرقام الهاتف واستبدال اسمك وروابطك برموز، وعنوانك التعريفي والوظائف المستهدفة ولغاتك ومهاراتك والإعلانات المعنية. يذكر الوكيل اسم الخدمة ويطلب موافقتك في المرة الأولى. وهي Claude من Anthropic، مباشرةً أو عبر AI Gateway من Vercel، أو نموذج مفتوح يعمل عبر هذه البوابة أو عبر Cloudflare Workers AI. لا تستخدم هذه الخدمات نصك لتدريب نماذج الذكاء الاصطناعي، وقد تحتفظ به مدة محدودة لأغراض الأمان وفق شروطها. ولا تخزّن Zenith ما يُرسل ولا ما يُكتب: تبقى النتيجة في متصفحك.",
          "عندما تطلب من Zenith إرسال طلب توظيف بالبريد، تصل الرسالة وسيرتك وخطابك إلى صاحب العمل عبر Resend، وهي الخدمة التي ترسل رسائلنا، مع نسخة إليك. ولا تحتفظ Zenith بأي نسخة، وتحتفظ Resend بالرسائل المرسلة مدةً أقصاها 30 يوماً.",
          "إذا أدخلت رقم طلب أو مفتاح ترخيص، فإنه يُحفظ في متصفحك ويُتحقق منه لدى PayPal أو Gumroad عند استخدام ما يتطلب عملية شراء. ولكل عملية شراء يحتفظ خادمنا بسجل صغير تحت رمز أحادي الاتجاه مشتق منها: بداية وصولك ونهايته، وعدد الطلبات والرسائل المستخدمة، وعلامة مرمّزة لكل إعلان كُتب له. ولا يتضمن اسماً ولا سيرة ولا رقم الطلب أو المفتاح نفسه.",
          "وإذا اخترت حفظ عملك على كل أجهزتك، يشفّره متصفحك قبل إرساله بمفتاح مشتق من رقم طلبك أو مفتاح ترخيصك. ولا يخزّن خادمنا سوى هذه النسخة المشفّرة التي لا تُقرأ دون ذلك الرقم أو المفتاح.",
          "يحفظ مدرّب المقابلات (ابتداءً من الميزة المهنية، أو مع وكيل الوظائف لمدة 30 يوماً، أو وحده) تقارير مقابلاتك وتقدّمك في متصفحك. تُرسل كل إجابة نصاً إلى خادمنا، الذي يختار سؤال المحاوِر التالي ويقيّم المقابلة بقواعد ثابتة؛ ولا تُخزَّن الإجابات ولا تتلقاها أي خدمة ذكاء اصطناعي. إذا أجبت بالصوت، يحوّل متصفحك كلامك إلى نص: في معظم المتصفحات تتولى ذلك خدمة الصوت لدى الشركة المطوّرة للمتصفح (مثل Google في Chrome وMicrosoft في Edge وApple في Safari) وفق شروط الخصوصية الخاصة بها، ولا تتلقى Zenith الصوت أبداً. وإذا شغّلت الكاميرا في المدرّب، تظهر الصورة على شاشتك فقط ولا تُسجَّل ولا تُرسَل. يأتي صوت المحاوِر من جهازك؛ والأصوات عبر الإنترنت ترسل عبارات المحاوِر، لا إجاباتك، إلى الشركة المطوّرة للمتصفح."
        ]
      },
      {
        "id": "03",
        "title": "كيفية استخدام معلوماتك",
        "body": [
          "نستخدم معلوماتك فقط للرد على استفساراتك، وتقديم الخدمات التي تشتريها ومتابعتها، وتأكيد المدفوعات، وإرسال مستنداتك، وتشغيل ميزات الوكيل التي تختار استخدامها.",
          "لا نستخدم معلوماتك الشخصية لأغراض تسويقية دون موافقتك الصريحة. ولا نبيع معلوماتك أو نؤجّرها أو نشاركها مع أطراف ثالثة لأغراض تجارية تحت أي ظرف."
        ]
      },
      {
        "id": "04",
        "title": "من يعالجها نيابةً عنا",
        "body": [
          "لا نشارك البيانات الشخصية إلا مع الخدمات التي تشغّل هذا الموقع وطلبك: Vercel (الاستضافة، وAI Gateway عند استخدامها)، وUpstash (تخزين سجلات استخدام الوكيل والنسخ المشفّرة)، وResend (ترسل رسائل الموقع وتحتفظ بها مدةً أقصاها 30 يوماً)، وGoDaddy (صندوق بريدنا)، وPayPal وGumroad (المدفوعات؛ إذ يبيع Gumroad المنتجات الرقمية بصفته البائع الرسمي ويتولى تسليمها)، وAnthropic أو Cloudflare (الكتابة بالذكاء الاصطناعي، عند استخدامك لها فقط).",
          "لا تتلقى مصادر الوظائف (Workable وHimalayas وJobicy وRemotive وArbeitnow، وJooble أو Adzuna إن ربطناها) من خادمنا سوى كلمات البحث، ولا تتلقى أبداً سيرتك الذاتية أو بيانات تواصلك. ولعرض الأسعار بعملات أخرى، يطلب متصفحك أسعار الصرف من open.er-api.com.",
          "قد نُفصح عن معلوماتك إذا اقتضى القانون المعمول به أو إجراء قانوني صحيح ذلك. في مثل هذه الحالات، سنخطرك بالقدر المسموح به قانوناً."
        ]
      },
      {
        "id": "05",
        "title": "أمان البيانات",
        "body": [
          "نطبّق تدابير تقنية وتنظيمية مناسبة لحماية بياناتك الشخصية من الوصول غير المصرّح به أو التعديل أو الإفصاح أو الإتلاف. يقتصر الوصول إلى معلوماتك على أعضاء الفريق المعنيين مباشرةً بتقديم خدمتك.",
          "رغم اتخاذنا كل الاحتياطات المعقولة، لا توجد طريقة نقل عبر الإنترنت آمنة بالكامل. ننصحك بالتواصل معنا عبر نموذجنا الآمن أو واتساب للمراسلات الحساسة."
        ]
      },
      {
        "id": "06",
        "title": "ملفات تعريف الارتباط والتخزين في المتصفح",
        "body": [
          "لا نستخدم ملفات تعريف ارتباط إعلانية أو تحليلية، ولا أي أدوات تتبّع سلوكي تابعة لجهات خارجية.",
          "يحفظ متصفحك اختياراتك للمظهر واللغة والعملة (localStorage)، وبيانات الوكيل إن استخدمته (IndexedDB). وتبقى هذه البيانات على جهازك ما لم تختر حفظ نسخة مشفّرة لأجهزتك الأخرى (القسم 02)."
        ]
      },
      {
        "id": "07",
        "title": "حقوقك",
        "body": [
          "يحق لك الاطلاع على معلوماتك الشخصية التي نحتفظ بها، وطلب تصحيح البيانات غير الدقيقة، وطلب حذف بياناتك، وسحب موافقتك على أي معالجة، وتقديم شكوى إلى سلطة حماية البيانات المختصة.",
          "لممارسة أي من هذه الحقوق، يُرجى التواصل معنا على info@zenithdubaicv.com. سنردّ على جميع الطلبات المشروعة خلال 30 يوماً."
        ]
      },
      {
        "id": "08",
        "title": "الاحتفاظ بالبيانات",
        "body": [
          "نحتفظ بمعلوماتك طوال فترة تعاملك معنا، ولفترة معقولة بعد ذلك لأغراض حفظ السجلات والمتطلبات القانونية وضمان الجودة. لا تُحتفظ بالملفات والمراسلات إلى أجل غير مسمى.",
          "يمكنك طلب حذف بياناتك الشخصية في أي وقت بالتواصل معنا على info@zenithdubaicv.com. سنعالج طلبات الحذف بسرعة، مع مراعاة أي التزامات قانونية.",
          "تبقى بيانات الوكيل في متصفحك حتى تحذفها. وتُحذف النسخة المشفّرة لأجهزتك الأخرى عندما تحذف بياناتك، أو بعد 400 يوم من آخر تغيير فيها. ويُحذف سجل استخدام عملية الشراء بعد 800 يوم من آخر استخدام. كما يحتفظ PayPal وGumroad بسجلات الدفع وفق سياساتهما."
        ]
      },
      {
        "id": "09",
        "title": "نقل البيانات الدولي",
        "body": [
          "نخدم عملاء حول العالم، وقد يعالج مزوّدو الخدمات المذكورون أعلاه معلوماتك في دول أخرى، منها الولايات المتحدة.",
          "بإرسالك معلوماتك عبر موقعنا، فإنك تُقرّ بهذا النقل وتوافق عليه. نحرص على وضع ضمانات مناسبة لأي نقل دولي للبيانات الشخصية."
        ]
      },
      {
        "id": "10",
        "title": "التعديلات على هذه السياسة",
        "body": [
          "قد نُحدّث سياسة الخصوصية هذه من وقت لآخر لتعكس التغييرات في ممارساتنا أو القانون المعمول به. يُشار إلى تاريخ آخر مراجعة في أعلى هذه الصفحة.",
          "يُعدّ استمرارك في استخدام موقعنا أو خدماتنا بعد أي تحديث بمثابة قبول للسياسة المُعدَّلة. ننصحك بمراجعة هذه الصفحة بصفة دورية."
        ]
      },
      {
        "id": "11",
        "title": "معلومات التواصل",
        "body": [
          "إذا كانت لديك أي أسئلة حول سياسة الخصوصية هذه أو كيفية تعاملنا مع بياناتك الشخصية، يُرجى التواصل معنا على info@zenithdubaicv.com أو عبر واتساب على 9462 287 50 971+."
        ]
      }
    ]
  }
};

export const TERMS: Record<Lang, LegalDoc> = {
  "en": {
    "title": "Terms of Service",
    "updated": "Last updated: 24 December 2026",
    "intro": "These Terms of Service govern your use of the Zenith Dubai CV website and the professional career services we provide. By engaging our services or submitting an enquiry, you agree to be bound by these terms. Please read them carefully before proceeding.",
    "sections": [
      {
        "id": "01",
        "title": "Introduction & Agreement",
        "body": [
          "By accessing this website or engaging Zenith Dubai CV for any service, you confirm that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.",
          "These terms constitute a legally binding agreement between you (“the client”) and Zenith Dubai CV (“we”, “us”, “our”)."
        ]
      },
      {
        "id": "02",
        "title": "Services",
        "body": [
          "Zenith Dubai CV provides professional services: four career packages, individual services such as CV writing, cover letters and LinkedIn optimisation, personal portfolio websites, websites for businesses, and the Zenith AI job agent. What each package includes, with its number of AI applications and its duration, is listed on the website at the time of purchase; custom work, including business websites, is agreed in writing before it starts.",
          "All services are delivered digitally. Documents are delivered by email in the formats agreed. The Global Horizon ebook included with some packages is a PDF. No physical materials are produced or shipped."
        ]
      },
      {
        "id": "03",
        "title": "User Responsibilities",
        "body": [
          "You are responsible for providing accurate, complete, and truthful information about your career history, qualifications, and objectives. Zenith Dubai CV relies entirely on the information you provide to create your documents. We are not responsible for inaccuracies in final documents that result from inaccurate or incomplete information supplied by you.",
          "You confirm that all information you provide is your own and does not infringe the intellectual property or confidentiality obligations of any third party. You agree not to use our services for any unlawful purpose."
        ]
      },
      {
        "id": "04",
        "title": "Payments and refunds",
        "body": [
          "All prices are stated in UAE Dirhams (AED). PayPal payments are charged in US dollars (USD) at the official rate of 1 USD = 3.6725 AED. Where a Gumroad checkout is offered, Gumroad processes the payment in US dollars as merchant of record and may add sales tax or VAT where it applies.",
          "An order is confirmed only when the payment provider confirms the payment. Payment is due in full before work starts. We may change prices at any time; changes do not affect orders already paid.",
          "Refunds are governed by our Refund Policy: a full refund on any purchase when you ask within 7 days of the purchase date. Where anything on this site differs, the Refund Policy applies."
        ]
      },
      {
        "id": "05",
        "title": "Delivery",
        "body": [
          "The first draft of a CV or cover letter is delivered within 48 hours of your complete brief: the time begins once we have received everything the brief asks for. LinkedIn work, one-to-one sessions and websites follow on dates we agree with you. The AI job agent opens as soon as your payment is confirmed.",
          "Delivery timelines are estimates and may be extended in exceptional circumstances. We will notify you promptly if a delay is anticipated. Delays attributable to late submission of client intake information do not affect our delivery obligation timeline."
        ]
      },
      {
        "id": "06",
        "title": "Revisions",
        "body": [
          "You may ask for as many changes as you need to what we made for you, within your original brief, for 30 days after it is delivered. Requests made after that may be charged.",
          "Revisions are scoped to the content and structure of the original deliverables. Requests that constitute a fundamental change in direction — such as targeting an entirely new industry or career level — may be treated as a new engagement at our sole discretion."
        ]
      },
      {
        "id": "07",
        "title": "Job applications and the Zenith AI job agent",
        "body": [
          "Each package, and the 30-day AI job agent, includes a number of AI applications and a number of days, shown on the website and in the agent. One AI application is a CV and a cover letter written for one job listing from your own CV, in up to 3 versions. Your days start when you first open the agent with your order. Up to 10 applications can be written, and up to 10 emailed, in one day.",
          "An application is given back to you when the writing fails, and when you report that a listing was already closed, for up to one in five of your applications. Applications left when your days end expire; they are not carried over or refunded separately.",
          "An application the agent has written has not been submitted. You read and approve each one. Zenith can email it to the employer for you when the listing gives an email address for applications; everything else you send yourself, with the files and answers the agent prepares. The agent marks an application as sent only when the employer's mail server has accepted it, or when you confirm that you sent it.",
          "The Zenith AI job agent is a self-service tool. Listings come from third-party job sources, and we do not guarantee that a listing is accurate, current or still open. Texts, whether built from templates or written with AI, may contain mistakes: you are responsible for reviewing and approving everything before you use or send it.",
          "Access to the agent may be suspended if it is used for spam or for anything other than applying to listings that invite applications.",
          "The agent never submits applications on job boards or employer portals for you, and never bypasses CAPTCHAs, sign-ins or other access controls.",
          "The interview coach, included from Career Advantage, with the 30-day AI job agent, or on its own, is a practice tool. Its interviewer is an animation, not a person. Its scores measure the words of your answers with fixed rules: they do not assess your personality, voice or appearance, and they do not predict an employer's decision or guarantee a job offer."
        ]
      },
      {
        "id": "08",
        "title": "Intellectual Property",
        "body": [
          "Upon full payment and delivery, you are granted full ownership of all documents created for you by Zenith Dubai CV. You may use, modify, and distribute these documents freely for your personal career purposes.",
          "Zenith Dubai CV retains the right to use anonymised or aggregated insights derived from client engagements for internal quality improvement and training purposes only. We will never publish, attribute, or share identifiable client content without explicit written consent."
        ]
      },
      {
        "id": "09",
        "title": "Confidentiality",
        "body": [
          "All information shared with us in the course of an engagement is treated as strictly confidential. We do not share your personal career information, documents, or correspondence with any third party without your explicit consent, except as required by applicable law.",
          "We expect clients to treat any proprietary methodologies, templates, or strategic frameworks shared during an engagement as confidential and not to reproduce or distribute them."
        ]
      },
      {
        "id": "10",
        "title": "Limitation of Liability",
        "body": [
          "Zenith Dubai CV provides career document services and professional guidance. We do not guarantee any specific outcome, including but not limited to employment, interview invitations, salary increases, or career advancement. The effectiveness of career documents depends on many factors outside our control.",
          "Our total liability to any client in connection with any engagement shall not exceed the total amount paid by the client for that engagement. We are not liable for any indirect, consequential, or incidental damages arising from the use of our services."
        ]
      },
      {
        "id": "11",
        "title": "Disclaimer",
        "body": [
          "Our services are provided 'as is' and 'as available'. To the fullest extent permitted by law, we disclaim all warranties, express or implied, regarding our services, including warranties of merchantability, fitness for a particular purpose, and non-infringement.",
          "We reserve the right to modify, suspend, or discontinue any aspect of our services at any time. We do not warrant that our website will be uninterrupted or error-free."
        ]
      },
      {
        "id": "12",
        "title": "Termination",
        "body": [
          "We reserve the right to refuse service to, or terminate an engagement with, any client who provides false information, engages in abusive or inappropriate conduct, or violates any of these Terms of Service.",
          "In the event of termination for cause attributable to the client, no refund will be issued for work already commenced. In the event of termination at our discretion without cause, a proportionate refund will be provided."
        ]
      },
      {
        "id": "13",
        "title": "Governing Law",
        "body": [
          "These Terms of Service are governed by and construed in accordance with the laws of the United Arab Emirates. Any disputes arising from or related to these terms or our services shall be subject to the exclusive jurisdiction of the courts of Dubai, UAE.",
          "If any provision of these terms is found to be unenforceable, the remaining provisions shall continue in full force and effect. These terms constitute the entire agreement between you and Zenith Dubai CV regarding your use of our services."
        ]
      },
      {
        "id": "14",
        "title": "Contact Information",
        "body": [
          "If you have any questions about these Terms of Service, or wish to clarify anything before engaging our services, please contact us at info@zenithdubaicv.com or via WhatsApp at +971 50 287 9462."
        ]
      }
    ]
  },
  "fr": {
    "title": "Conditions d'utilisation",
    "updated": "Dernière mise à jour : 24 décembre 2026",
    "intro": "Ces Conditions d'utilisation régissent votre utilisation du site Zenith Dubai CV et des services professionnels que nous proposons. En faisant appel à nos services ou en soumettant une demande, vous acceptez d'être lié par ces conditions.",
    "sections": [
      {
        "id": "01",
        "title": "Introduction et accord",
        "body": [
          "En accédant à ce site ou en faisant appel à Zenith Dubai CV pour tout service, vous confirmez avoir lu, compris et accepté d'être lié par ces Conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre site ou nos services.",
          "Ces conditions constituent un accord juridiquement contraignant entre vous (« le client ») et Zenith Dubai CV (« nous »)."
        ]
      },
      {
        "id": "02",
        "title": "Services",
        "body": [
          "Zenith Dubai CV fournit des services professionnels : quatre formules carrière, des services à l'unité comme la rédaction de CV, la lettre de motivation et l'optimisation LinkedIn, des sites portfolio personnels, des sites d'entreprise et l'agent emploi Zenith AI. Le contenu de chaque formule, avec son nombre de candidatures IA et sa durée, est indiqué sur le site au moment de l'achat ; tout travail sur mesure, dont les sites d'entreprise, est convenu par écrit avant de commencer.",
          "Tous les services sont fournis sous forme numérique. Les documents sont livrés par e-mail dans les formats convenus. L'ebook The Global Horizon inclus dans certaines formules est un PDF. Aucun support physique n'est produit ni expédié."
        ]
      },
      {
        "id": "03",
        "title": "Responsabilités de l'utilisateur",
        "body": [
          "Vous êtes responsable de fournir des informations exactes, complètes et véridiques sur votre parcours professionnel, vos qualifications et vos objectifs. Zenith Dubai CV se base entièrement sur les informations que vous fournissez pour créer vos documents. Nous ne sommes pas responsables des inexactitudes dans les documents finaux résultant d'informations incorrectes ou incomplètes.",
          "Vous confirmez que toutes les informations fournies vous appartiennent et ne portent pas atteinte aux droits de propriété intellectuelle ou aux obligations de confidentialité de tiers. Vous vous engagez à ne pas utiliser nos services à des fins illégales."
        ]
      },
      {
        "id": "04",
        "title": "Paiements et remboursements",
        "body": [
          "Tous les prix sont indiqués en dirhams des Émirats (AED). Les paiements PayPal sont débités en dollars US (USD) au taux officiel de 1 USD = 3,6725 AED. Lorsqu'un paiement Gumroad est proposé, Gumroad traite le paiement en dollars US en tant que vendeur officiel et peut ajouter la TVA ou la taxe de vente lorsqu'elle s'applique.",
          "Une commande n'est confirmée que lorsque le prestataire de paiement confirme le paiement. Le paiement intégral est dû avant le début du travail. Nous pouvons modifier nos prix à tout moment ; les modifications ne s'appliquent pas aux commandes déjà payées.",
          "Les remboursements relèvent de notre Politique de remboursement : remboursement intégral de tout achat sur demande dans les 7 jours suivant la date d'achat. En cas de différence avec une autre mention du site, la Politique de remboursement s'applique."
        ]
      },
      {
        "id": "05",
        "title": "Livraison",
        "body": [
          "La première version d'un CV ou d'une lettre est livrée sous 48 heures après votre brief complet : le délai commence dès réception de tout ce que le brief demande. Le travail sur LinkedIn, les séances individuelles et les sites suivent à des dates fixées avec vous. L'agent emploi IA s'ouvre dès que votre paiement est confirmé.",
          "Les délais de livraison sont indicatifs et peuvent être prolongés dans des circonstances exceptionnelles. Nous vous notifierons promptement en cas de retard anticipé. Les retards imputables au client n'affectent pas notre obligation de livraison."
        ]
      },
      {
        "id": "06",
        "title": "Révisions",
        "body": [
          "Vous pouvez demander autant de modifications que nécessaire à ce que nous avons réalisé pour vous, dans le cadre de votre brief initial, pendant 30 jours après la livraison. Les demandes faites ensuite peuvent être facturées.",
          "Les révisions sont limitées au contenu et à la structure des livrables originaux. Les demandes constituant un changement fondamental de direction peuvent être traitées comme un nouvel engagement à notre seule discrétion."
        ]
      },
      {
        "id": "07",
        "title": "Candidatures et agent emploi Zenith AI",
        "body": [
          "Chaque formule, ainsi que l'agent emploi IA de 30 jours, comprend un nombre de candidatures IA et un nombre de jours, indiqués sur le site et dans l'agent. Une candidature IA est un CV et une lettre écrits pour une offre à partir de votre propre CV, en 3 versions au plus. Vos jours commencent quand vous ouvrez l'agent pour la première fois avec votre commande. Jusqu'à 10 candidatures peuvent être écrites, et jusqu'à 10 envoyées par e-mail, en une journée.",
          "Une candidature vous est rendue lorsque la rédaction échoue, et lorsque vous signalez qu'une offre était déjà fermée, dans la limite d'une candidature sur cinq. Les candidatures restantes à la fin de vos jours expirent ; elles ne sont ni reportées ni remboursées séparément.",
          "Une candidature écrite par l'agent n'est pas une candidature envoyée. Vous relisez et validez chacune d'elles. Zenith peut l'envoyer pour vous par e-mail lorsque l'offre donne une adresse pour postuler ; vous envoyez vous-même tout le reste, avec les fichiers et les réponses que l'agent prépare. L'agent n'indique une candidature comme envoyée que lorsque le serveur de messagerie de l'employeur l'a acceptée, ou lorsque vous confirmez l'avoir envoyée.",
          "L'agent emploi Zenith AI est un outil en libre-service. Les offres proviennent de sources tierces, et nous ne garantissons pas qu'une offre soit exacte, à jour ou encore ouverte. Les textes, qu'ils soient bâtis sur des modèles ou rédigés avec l'IA, peuvent contenir des erreurs : il vous appartient de tout relire et valider avant de les utiliser ou de les envoyer.",
          "L'accès à l'agent peut être suspendu en cas d'usage pour du spam ou pour autre chose que répondre à des offres qui invitent à postuler.",
          "L'agent ne dépose jamais de candidature pour vous sur les sites d'emploi ou les portails employeurs, et ne contourne jamais les CAPTCHA, les connexions ou d'autres contrôles d'accès.",
          "Le coach d'entretien, inclus dès Avantage Carrière, avec l'agent emploi IA de 30 jours, ou seul, est un outil d'entraînement. Son recruteur est une animation, pas une personne. Ses notes mesurent les mots de vos réponses selon des règles fixes : elles n'évaluent ni votre personnalité, ni votre voix, ni votre apparence, et ne prédisent pas la décision d'un employeur ni ne garantissent une offre d'emploi."
        ]
      },
      {
        "id": "08",
        "title": "Propriété intellectuelle",
        "body": [
          "Dès le paiement intégral et la livraison, vous obtenez la pleine propriété de tous les documents créés pour vous par Zenith Dubai CV. Vous pouvez les utiliser, les modifier et les distribuer librement à des fins personnelles de carrière.",
          "Zenith Dubai CV se réserve le droit d'utiliser des informations anonymisées tirées des engagements clients uniquement à des fins d'amélioration interne et de formation. Nous ne publierons jamais de contenu client identifiable sans consentement écrit explicite."
        ]
      },
      {
        "id": "09",
        "title": "Confidentialité",
        "body": [
          "Toutes les informations partagées avec nous lors d'un engagement sont traitées comme strictement confidentielles. Nous ne partageons pas vos informations de carrière, documents ou correspondances avec des tiers sans votre consentement explicite, sauf si la loi l'exige.",
          "Nous attendons des clients qu'ils traitent toute méthodologie propriétaire, modèle ou cadre stratégique partagé lors d'un engagement comme confidentiel et qu'ils ne les reproduisent ni ne les distribuent."
        ]
      },
      {
        "id": "10",
        "title": "Limitation de responsabilité",
        "body": [
          "Zenith Dubai CV fournit des services de documents de carrière et des conseils professionnels. Nous ne garantissons aucun résultat spécifique, notamment l'emploi, les invitations à des entretiens, les augmentations de salaire ou l'avancement de carrière.",
          "Notre responsabilité totale envers tout client ne saurait dépasser le montant total payé pour l'engagement concerné. Nous ne sommes pas responsables des dommages indirects, consécutifs ou accessoires découlant de l'utilisation de nos services."
        ]
      },
      {
        "id": "11",
        "title": "Avis de non-responsabilité",
        "body": [
          "Nos services sont fournis 'en l'état' et 'selon disponibilité'. Dans toute la mesure permise par la loi, nous déclinons toute garantie, expresse ou implicite, concernant nos services.",
          "Nous nous réservons le droit de modifier, suspendre ou interrompre tout aspect de nos services à tout moment. Nous ne garantissons pas que notre site fonctionnera sans interruption ni erreur."
        ]
      },
      {
        "id": "12",
        "title": "Résiliation",
        "body": [
          "Nous nous réservons le droit de refuser nos services ou de mettre fin à un engagement avec tout client qui fournit de fausses informations, adopte un comportement abusif ou enfreint ces Conditions.",
          "En cas de résiliation pour cause imputable au client, aucun remboursement ne sera accordé pour les travaux déjà commencés. En cas de résiliation sans cause à notre discrétion, un remboursement proportionnel sera fourni."
        ]
      },
      {
        "id": "13",
        "title": "Droit applicable",
        "body": [
          "Ces Conditions d'utilisation sont régies et interprétées conformément aux lois des Émirats arabes unis. Tout litige sera soumis à la juridiction exclusive des tribunaux de Dubaï, EAU.",
          "Si une disposition est jugée inapplicable, les dispositions restantes continueront à s'appliquer pleinement. Ces conditions constituent l'accord complet entre vous et Zenith Dubai CV."
        ]
      },
      {
        "id": "14",
        "title": "Coordonnées",
        "body": [
          "Pour toute question concernant ces Conditions, contactez-nous à info@zenithdubaicv.com ou via WhatsApp au +971 50 287 9462."
        ]
      }
    ]
  },
  "ar": {
    "title": "شروط الخدمة",
    "updated": "آخر تحديث: 24 ديسمبر 2026",
    "intro": "تحكم شروط الخدمة هذه استخدامك لموقع Zenith Dubai CV والخدمات المهنية التي نقدّمها. بتعاملك مع خدماتنا أو تقديم استفسار، فإنك توافق على الالتزام بهذه الشروط. يُرجى قراءتها بعناية قبل المتابعة.",
    "sections": [
      {
        "id": "01",
        "title": "المقدمة والاتفاقية",
        "body": [
          "بوصولك إلى هذا الموقع أو تعاملك مع Zenith Dubai CV للحصول على أي خدمة، فإنك تُقرّ بأنك قرأت شروط الخدمة هذه وفهمتها وتوافق على الالتزام بها. إذا كنت لا توافق على هذه الشروط، يُرجى عدم استخدام موقعنا أو خدماتنا.",
          "تشكّل هذه الشروط اتفاقية ملزمة قانوناً بينك («العميل») وبين Zenith Dubai CV («نحن»)."
        ]
      },
      {
        "id": "02",
        "title": "الخدمات",
        "body": [
          "تقدّم Zenith Dubai CV خدمات مهنية: أربع باقات مهنية، وخدمات منفردة مثل كتابة السيرة وخطاب التغطية وتحسين لينكدإن، ومواقع تعريفية شخصية، ومواقع للشركات، ووكيل الوظائف Zenith AI. ويُذكر ما تشمله كل باقة، مع عدد الطلبات بالذكاء الاصطناعي ومدتها، على الموقع وقت الشراء، ويُتفق كتابياً على أي عمل مخصّص، ومنه مواقع الشركات، قبل بدئه.",
          "تُقدَّم جميع الخدمات رقمياً، وتُسلَّم المستندات بالبريد الإلكتروني بالصيغ المتفق عليها. وكتاب The Global Horizon المشمول في بعض الباقات ملف PDF. ولا تُنتج أي مواد مادية ولا تُشحن."
        ]
      },
      {
        "id": "03",
        "title": "مسؤوليات العميل",
        "body": [
          "أنت مسؤول عن تقديم معلومات دقيقة وكاملة وصادقة حول تاريخك المهني ومؤهلاتك وأهدافك. تعتمد Zenith Dubai CV كلياً على المعلومات التي تقدّمها لإعداد مستنداتك. لسنا مسؤولين عن أي عدم دقة في المستندات النهائية ناتج عن معلومات غير دقيقة أو ناقصة قدّمتها.",
          "تُقرّ بأن جميع المعلومات التي تقدّمها خاصة بك ولا تنتهك الملكية الفكرية أو التزامات السرية لأي طرف ثالث. كما توافق على عدم استخدام خدماتنا لأي غرض غير مشروع."
        ]
      },
      {
        "id": "04",
        "title": "المدفوعات والاسترداد",
        "body": [
          "تُذكر جميع الأسعار بالدرهم الإماراتي. وتُخصم مدفوعات PayPal بالدولار الأمريكي وفق السعر الرسمي 1 دولار = 3.6725 درهم. وحين يُتاح الدفع عبر Gumroad، يعالج Gumroad الدفعة بالدولار الأمريكي بصفته البائع الرسمي، وقد يضيف ضريبة المبيعات أو القيمة المضافة حيث تنطبق.",
          "لا يُؤكَّد الطلب إلا عندما يؤكد مزوّد الدفع الدفعة. ويُستحق المبلغ كاملاً قبل بدء العمل. ويجوز لنا تغيير الأسعار في أي وقت، ولا تسري التغييرات على الطلبات المدفوعة.",
          "تخضع المبالغ المستردة لسياسة الاسترداد لدينا: استرداد كامل لأي عملية شراء عند طلبه خلال 7 أيام من تاريخ الشراء. وإن اختلف أي شيء في هذا الموقع عنها، تُطبَّق سياسة الاسترداد."
        ]
      },
      {
        "id": "05",
        "title": "التسليم",
        "body": [
          "تُسلَّم المسودة الأولى للسيرة أو خطاب التغطية خلال 48 ساعة من اكتمال معلوماتك: يبدأ الوقت فور استلامنا كل ما يطلبه النموذج. ثم يأتي العمل على لينكدإن والجلسات الفردية والمواقع في مواعيد نتفق عليها معك. ويُفتح وكيل الوظائف فور تأكيد الدفع.",
          "أوقات التسليم تقديرية وقد تمتد في ظروف استثنائية. سنخطرك فوراً في حال توقع أي تأخير. لا تؤثر التأخيرات الناجمة عن تأخر العميل في تقديم معلومات الاستقبال على التزامنا بموعد التسليم."
        ]
      },
      {
        "id": "06",
        "title": "المراجعات",
        "body": [
          "يمكنك طلب ما تحتاجه من تعديلات على ما أنجزناه لك، ضمن معلوماتك الأصلية، لمدة 30 يوماً بعد التسليم. وقد تُحتسب رسوم على الطلبات المقدَّمة بعد ذلك.",
          "تقتصر المراجعات على محتوى وهيكل المخرجات الأصلية. قد تُعامَل الطلبات التي تشكّل تغييراً جوهرياً في الاتجاه باعتبارها تعاقداً جديداً وفق تقديرنا المنفرد."
        ]
      },
      {
        "id": "07",
        "title": "طلبات التوظيف ووكيل الوظائف Zenith AI",
        "body": [
          "تشمل كل باقة، وكذلك وكيل الوظائف لمدة 30 يوماً، عدداً من الطلبات بالذكاء الاصطناعي وعدداً من الأيام، معروضين على الموقع وفي الوكيل. والطلب الواحد هو سيرة وخطاب تغطية يُكتبان لإعلان وظيفة واحد من سيرتك أنت، بما يصل إلى 3 نسخ. وتبدأ أيامك عندما تفتح الوكيل بطلبك لأول مرة. ويمكن كتابة ما يصل إلى 10 طلبات وإرسال ما يصل إلى 10 بالبريد في اليوم الواحد.",
          "يُعاد إليك الطلب إذا تعذّرت الكتابة، وعندما تبلّغ بأن الإعلان كان مغلقاً، بحد أقصى طلب من كل خمسة. وتنتهي صلاحية الطلبات المتبقية بانتهاء أيامك، ولا تُرحَّل ولا تُسترد قيمتها منفصلة.",
          "الطلب الذي كتبه الوكيل ليس طلباً مُقدَّماً. أنت تقرأ كل طلب وتوافق عليه. ويمكن أن ترسله Zenith بالبريد إلى صاحب العمل نيابةً عنك عندما يذكر الإعلان بريداً للتقديم، أما ما عدا ذلك فترسله بنفسك بالملفات والإجابات التي يجهّزها الوكيل. ولا يُعلَّم الطلب مُرسلاً إلا عندما يقبله خادم البريد لدى صاحب العمل أو عندما تؤكد أنك أرسلته.",
          "وكيل الوظائف Zenith AI أداة خدمة ذاتية. تأتي الإعلانات من مصادر وظائف خارجية، ولا نضمن دقة أي إعلان أو حداثته أو استمراره. وقد تحتوي النصوص، سواء بُنيت من قوالب أو كُتبت بالذكاء الاصطناعي، على أخطاء: أنت المسؤول عن مراجعة كل شيء والموافقة عليه قبل استخدامه أو إرساله.",
          "يجوز إيقاف الوصول إلى الوكيل إذا استُخدم لإرسال رسائل مزعجة أو لأي غرض غير التقدّم لإعلانات تدعو إلى التقديم.",
          "لا يقدّم الوكيل أبداً طلبات نيابةً عنك في مواقع التوظيف أو بوابات أصحاب العمل، ولا يتجاوز أبداً اختبارات CAPTCHA أو تسجيل الدخول أو غيرها من ضوابط الوصول.",
          "مدرّب المقابلات، المتاح ابتداءً من الميزة المهنية، أو مع وكيل الوظائف لمدة 30 يوماً، أو وحده، أداة للتدريب. المحاوِر فيه رسم متحرك وليس شخصاً. تقيس درجاته كلمات إجاباتك بقواعد ثابتة: لا تقيّم شخصيتك أو صوتك أو مظهرك، ولا تتنبأ بقرار صاحب العمل ولا تضمن عرض عمل."
        ]
      },
      {
        "id": "08",
        "title": "الملكية الفكرية",
        "body": [
          "عند اكتمال الدفع والتسليم، تُمنح ملكية كاملة لجميع المستندات التي أعدّتها Zenith Dubai CV خصيصاً لك. يحق لك استخدام هذه المستندات وتعديلها وتوزيعها بحرية لأغراض مسارك المهني الشخصي.",
          "تحتفظ Zenith Dubai CV بحق استخدام الرؤى المجهولة الهوية أو الموحّدة المستخلصة من تعاقدات العملاء لأغراض تحسين الجودة الداخلية والتدريب فقط. لن نقوم أبداً بنشر محتوى عملاء قابل للتعريف دون موافقة خطية صريحة."
        ]
      },
      {
        "id": "09",
        "title": "السرية",
        "body": [
          "تُعامَل جميع المعلومات التي تشاركها معنا في سياق التعاقد بسرية تامة. لا نشارك معلوماتك المهنية الشخصية أو مستنداتك أو مراسلاتك مع أي طرف ثالث دون موافقتك الصريحة، إلا إذا اقتضى القانون المعمول به ذلك.",
          "نتوقع من العملاء معاملة أي منهجيات خاصة أو قوالب أو أطر استراتيجية تُشارك خلال التعاقد بسرية وعدم إعادة إنتاجها أو توزيعها."
        ]
      },
      {
        "id": "10",
        "title": "تحديد المسؤولية",
        "body": [
          "تقدّم Zenith Dubai CV خدمات وثائق المسار المهني والإرشاد المهني. لا نضمن أي نتيجة محددة، بما في ذلك على سبيل المثال: الحصول على وظيفة أو دعوات للمقابلات أو زيادات في الراتب أو التقدم الوظيفي. تعتمد فعالية وثائق المسار المهني على عوامل كثيرة خارجة عن سيطرتنا.",
          "لا تتجاوز مسؤوليتنا الإجمالية تجاه أي عميل المبلغ الإجمالي المدفوع من قِبَل العميل لذلك التعاقد. لسنا مسؤولين عن أي أضرار غير مباشرة أو تبعية أو عرضية ناجمة عن استخدام خدماتنا."
        ]
      },
      {
        "id": "11",
        "title": "إخلاء المسؤولية",
        "body": [
          "تُقدَّم خدماتنا 'كما هي' و'حسب التوفر'. بالقدر الأقصى المسموح به قانوناً، نُخلي مسؤوليتنا من جميع الضمانات الصريحة أو الضمنية المتعلقة بخدماتنا، بما في ذلك ضمانات القابلية للتسويق والملاءمة لغرض معين وعدم الانتهاك.",
          "نحتفظ بحق تعديل أي جانب من جوانب خدماتنا أو تعليقها أو إيقافها في أي وقت. لا نضمن أن موقعنا سيعمل دون انقطاع أو أخطاء."
        ]
      },
      {
        "id": "12",
        "title": "الإنهاء",
        "body": [
          "نحتفظ بحق رفض الخدمة لأي عميل أو إنهاء التعاقد معه إذا قدّم معلومات كاذبة أو انخرط في سلوك مسيء أو غير لائق أو انتهك أياً من شروط الخدمة هذه.",
          "في حال إنهاء التعاقد لأسباب تُعزى إلى العميل، لن يُقدَّم أي استرداد للعمل الذي تم الشروع فيه. في حال إنهاء التعاقد بموجب تقديرنا دون مبرر، سيُقدَّم استرداد متناسب."
        ]
      },
      {
        "id": "13",
        "title": "القانون الحاكم",
        "body": [
          "تخضع شروط الخدمة هذه وتُفسَّر وفقاً لقوانين الإمارات العربية المتحدة. تخضع أي نزاعات ناشئة عن هذه الشروط أو خدماتنا للاختصاص الحصري لمحاكم دبي بالإمارات.",
          "إذا وجدت محكمة مختصة أن أي بند من هذه الشروط غير قابل للتنفيذ، يظل سريان الأحكام المتبقية بكامل قوته. تُشكّل هذه الشروط الاتفاقية الكاملة بينك وبين Zenith Dubai CV."
        ]
      },
      {
        "id": "14",
        "title": "معلومات التواصل",
        "body": [
          "إذا كانت لديك أي أسئلة حول شروط الخدمة هذه، أو ترغب في توضيح أي شيء قبل التعامل مع خدماتنا، يُرجى التواصل معنا على info@zenithdubaicv.com أو عبر واتساب على 9462 287 50 971+."
        ]
      }
    ]
  }
};

export const REFUND: Record<Lang, LegalDoc> = {
  "en": {
    "title": "Refund Policy",
    "updated": "Last updated: 24 December 2026",
    "intro": "We believe in complete transparency and your total confidence when investing in your career. Our refund policy is simple, unconditional, and designed to give you peace of mind.",
    "highlight": "Full refund within 7 days of purchase — no conditions, no exceptions.",
    "sections": [
      {
        "id": "01",
        "title": "7-Day Refund Window",
        "body": [
          "We offer a full, unconditional refund on all purchases made within 7 days. If for any reason you are not satisfied, simply contact us within 7 days of your purchase date and we will process a complete refund — no questions asked."
        ]
      },
      {
        "id": "02",
        "title": "How to Request a Refund",
        "body": [
          "To request a refund, please contact us at info@zenithdubaicv.com with your purchase details. We will acknowledge your request promptly and begin processing immediately."
        ]
      },
      {
        "id": "03",
        "title": "Where your refund is made",
        "body": [
          "Bought through PayPal on this site: email us your order reference and we refund it through PayPal. Bought through Gumroad: email us or reply to your Gumroad receipt, and we refund it through Gumroad.",
          "Either way, the money goes back to your original payment method, and access to the AI job agent and the interview coach that came with the order ends."
        ]
      },
      {
        "id": "04",
        "title": "Processing Time",
        "body": [
          "All approved refunds are processed within 5–10 business days. The refund will be returned to your original payment method. Processing times may vary slightly depending on your bank or card issuer."
        ]
      },
      {
        "id": "05",
        "title": "Contact",
        "body": [
          "For any refund requests or questions regarding this policy, please reach us at info@zenithdubaicv.com. We are committed to resolving all matters promptly and professionally."
        ]
      }
    ]
  },
  "fr": {
    "title": "Politique de remboursement",
    "updated": "Dernière mise à jour : 24 décembre 2026",
    "intro": "Nous croyons en une transparence totale et en votre pleine confiance lorsque vous investissez dans votre carrière. Notre politique de remboursement est simple, inconditionnelle et conçue pour vous offrir une tranquillité d'esprit absolue.",
    "highlight": "Remboursement intégral dans les 7 jours suivant l'achat — sans conditions, sans exceptions.",
    "sections": [
      {
        "id": "01",
        "title": "Délai de remboursement de 7 jours",
        "body": [
          "Nous offrons un remboursement complet et inconditionnel sur tous les achats effectués dans les 7 jours. Si pour quelque raison que ce soit vous n'êtes pas satisfait, contactez-nous simplement dans les 7 jours suivant votre achat et nous traiterons un remboursement intégral — sans aucune question."
        ]
      },
      {
        "id": "02",
        "title": "Comment demander un remboursement",
        "body": [
          "Pour demander un remboursement, veuillez nous contacter à info@zenithdubaicv.com en indiquant les détails de votre achat. Nous accuserons réception de votre demande rapidement et commencerons le traitement immédiatement."
        ]
      },
      {
        "id": "03",
        "title": "Où se fait votre remboursement",
        "body": [
          "Achat via PayPal sur ce site : envoyez-nous votre référence de commande par e-mail et nous vous remboursons via PayPal. Achat via Gumroad : écrivez-nous ou répondez à votre reçu Gumroad, et nous vous remboursons via Gumroad.",
          "Dans les deux cas, l'argent revient sur votre moyen de paiement d'origine, et l'accès à l'agent emploi IA et au coach d'entretien liés à la commande prend fin."
        ]
      },
      {
        "id": "04",
        "title": "Délai de traitement",
        "body": [
          "Tous les remboursements approuvés sont traités dans un délai de 5 à 10 jours ouvrables. Le remboursement sera restitué sur votre moyen de paiement d'origine. Les délais de traitement peuvent légèrement varier selon votre banque ou l'émetteur de votre carte."
        ]
      },
      {
        "id": "05",
        "title": "Contact",
        "body": [
          "Pour toute demande de remboursement ou question concernant cette politique, contactez-nous à info@zenithdubaicv.com. Nous nous engageons à résoudre toutes les questions rapidement et professionnellement."
        ]
      }
    ]
  },
  "ar": {
    "title": "سياسة الاسترداد",
    "updated": "آخر تحديث: 24 ديسمبر 2026",
    "intro": "نؤمن بالشفافية الكاملة وثقتك التامة عند الاستثمار في مسيرتك المهنية. سياسة الاسترداد لدينا بسيطة وغير مشروطة، وصُمِّمت لمنحك راحة البال الكاملة.",
    "highlight": "استرداد كامل خلال 7 أيام من الشراء — بلا شروط ولا استثناءات.",
    "sections": [
      {
        "id": "01",
        "title": "نافذة استرداد 7 أيام",
        "body": [
          "نقدّم استرداداً كاملاً وغير مشروط على جميع المشتريات خلال 7 أيام. إذا لم تكن راضياً لأي سبب كان، ما عليك سوى التواصل معنا خلال 7 أيام من تاريخ الشراء وسنُعالج استردادك الكامل فوراً — دون أي أسئلة."
        ]
      },
      {
        "id": "02",
        "title": "كيفية طلب الاسترداد",
        "body": [
          "لطلب الاسترداد، يُرجى التواصل معنا على info@zenithdubaicv.com مع تفاصيل مشترياتك. سنُقرّ بطلبك فوراً ونبدأ المعالجة على الفور."
        ]
      },
      {
        "id": "03",
        "title": "أين يتم استرداد المبلغ",
        "body": [
          "إن اشتريت عبر PayPal في هذا الموقع: أرسل إلينا رقم طلبك بالبريد وسنرد المبلغ عبر PayPal. وإن اشتريت عبر Gumroad: راسلنا أو أجب على إيصال Gumroad، وسنرد المبلغ عبر Gumroad.",
          "وفي الحالتين، يعود المبلغ إلى وسيلة الدفع الأصلية، وينتهي الوصول إلى وكيل الوظائف ومدرّب المقابلات المرتبطين بالطلب."
        ]
      },
      {
        "id": "04",
        "title": "مدة المعالجة",
        "body": [
          "تُعالَج جميع المبالغ المستردة المعتمدة خلال 5 إلى 10 أيام عمل. ستُعاد إلى طريقة الدفع الأصلية. قد تختلف أوقات المعالجة قليلاً بحسب بنكك أو جهة إصدار بطاقتك."
        ]
      },
      {
        "id": "05",
        "title": "التواصل",
        "body": [
          "لأي طلبات استرداد أو أسئلة حول هذه السياسة، يُرجى التواصل معنا على info@zenithdubaicv.com. نلتزم بحل جميع المسائل بسرعة واحترافية."
        ]
      }
    ]
  }
};
