// lib/offer/people.ts — what each example portfolio is for and what a website like it could do for the customer.
// Names, roles, ideas and addresses stay in lib/portfolios.ts. Every example must have an entry here.
import { PORTFOLIOS, type Portfolio } from "@/lib/portfolios";
import { L, type L10n } from "./l10n";

export type PurposeId = "booked" | "hired" | "trusted" | "work" | "heard";
export const PURPOSES: { id: PurposeId; name: L10n; text: L10n }[] = [
  { id: "booked", name: L("Get booked", "Décrocher des contrats", "احصل على حجوزات"),
    text: L("For people whose work has to be seen or heard: your look, your sound, your dates, and one clear way to ask for you.", "Pour ceux dont le travail doit se voir ou s'entendre : votre image, votre son, vos dates et une façon simple de vous solliciter.", "لمن يجب أن يُرى عمله أو يُسمع: صورتك وصوتك ومواعيدك وطريقة واضحة لطلبك.") },
  { id: "hired", name: L("Get hired", "Décrocher un poste", "احصل على الوظيفة"),
    text: L("For the link at the top of your CV. It shows how you work, which a page of duties never does.", "Pour le lien en haut de votre CV. Il montre votre façon de travailler, ce qu'une liste de tâches ne fait jamais.", "للرابط في أعلى سيرتك. يُظهر كيف تعمل، وهو ما لا تفعله قائمة مهام.") },
  { id: "trusted", name: L("Earn trust", "Inspirer confiance", "اكسب الثقة"),
    text: L("For doctors, lawyers and advisers. People read about you before they sit across from you.", "Pour médecins, avocats et conseillers. On vous lit avant de s'asseoir en face de vous.", "للأطباء والمحامين والمستشارين. يقرأ الناس عنك قبل أن يجلسوا أمامك.") },
  { id: "work", name: L("Show your work", "Montrer votre travail", "اعرض أعمالك"),
    text: L("For makers. The website itself is the first piece in the portfolio.", "Pour les créateurs. Le site est lui-même la première pièce du portfolio.", "للمبدعين. الموقع نفسه أول عمل في معرضك.") },
  { id: "heard", name: L("Be heard", "Faire entendre votre voix", "أوصل صوتك"),
    text: L("For leaders, founders and scientists with something to explain, in your own words and at your own address.", "Pour dirigeants, fondateurs et scientifiques qui ont quelque chose à expliquer, avec leurs mots et à leur adresse.", "للقادة والمؤسسين والعلماء ممن لديهم ما يشرحونه، بكلماتهم وفي عنوانهم.") },
];

const FOR: Record<string, [PurposeId, L10n]> = {
  "awa-ndiaye": ["booked", L("Send casting directors one link with your look, your digitals and your campaigns.", "Envoyer aux directeurs de casting un seul lien avec votre allure, vos digitals et vos campagnes.", "أرسل لمديري اختيار العارضات رابطاً واحداً فيه إطلالتك وصورك الأساسية وحملاتك.")],
  "ananya-rao": ["booked", L("Show promoters how you move before they see you on stage, and take workshop requests.", "Montrer votre mouvement aux programmateurs avant la scène, et recevoir des demandes d'ateliers.", "أرِ المنظمين كيف تتحرك قبل أن يروك على المسرح، واستقبل طلبات ورش العمل.")],
  "kofi-mensah": ["booked", L("Give clubs and festivals your sound, your releases and your dates in one link.", "Donner aux clubs et festivals votre son, vos sorties et vos dates en un seul lien.", "قدّم للأندية والمهرجانات صوتك وإصداراتك ومواعيدك في رابط واحد.")],
  "mei-lin-zhou": ["booked", L("Let concert halls hear you, read your season and invite you.", "Laisser les salles de concert vous écouter, lire votre saison et vous inviter.", "دع قاعات الحفلات تسمعك وتقرأ موسمك وتدعوك.")],
  "valentina-rios": ["booked", L("Let venues hear your voice and ask for a date.", "Laisser les salles entendre votre voix et demander une date.", "دع أماكن العروض تسمع صوتك وتطلب موعداً.")],
  "sofia-bianchi": ["booked", L("Send brands a media kit they enjoy opening.", "Envoyer aux marques un kit média qu'elles ont plaisir à ouvrir.", "أرسل للعلامات ملفاً إعلامياً تستمتع بفتحه.")],

  "layla-haddad": ["hired", L("Reach owners and boards as the person who runs the hotel, rather than one CV among many.", "Vous présenter aux propriétaires comme la personne qui dirige l'hôtel, plutôt que comme un CV parmi d'autres.", "خاطب المُلّاك ومجالس الإدارة بصفتك من يدير الفندق، لا كسيرة بين سير كثيرة.")],
  "julien-arnaud": ["hired", L("Tell your cooking as a menu, for the next restaurant or a private dinner.", "Raconter votre cuisine comme un menu, pour le prochain restaurant ou un dîner privé.", "احكِ مطبخك كقائمة طعام، للمطعم القادم أو لعشاء خاص.")],
  "ji-woo-han": ["hired", L("Show how you run a service, hour by hour, to the restaurant that needs you.", "Montrer comment vous menez un service, heure par heure, au restaurant qui a besoin de vous.", "أرِ المطعم الذي يحتاجك كيف تدير الخدمة ساعة بساعة.")],
  "lucas-ferreira": ["hired", L("Let a restaurant taste how you think about wine before the interview.", "Laisser un restaurant goûter votre façon de penser le vin avant l'entretien.", "دع المطعم يتذوّق نظرتك إلى النبيذ قبل المقابلة.")],
  "zofia-nowak": ["hired", L("Make invisible work visible: how you lead a dining room.", "Rendre visible un travail invisible : la conduite d'une salle.", "أظهر العمل الذي لا يُرى: كيف تقود صالة الطعام.")],
  "mateo-herrera": ["hired", L("Present your signature drinks and bar programmes to hotels and brands.", "Présenter vos créations et vos cartes de bar aux hôtels et aux marques.", "قدّم مشروباتك المميزة وبرامج البار للفنادق والعلامات.")],
  "marco-bellini": ["hired", L("Turn years of requests fulfilled into proof a grand hotel understands.", "Faire de vos années de demandes exaucées une preuve qu'un grand hôtel comprend.", "حوّل سنوات من الطلبات المُلبّاة إلى دليل يفهمه فندق كبير.")],
  "maria-dela-cruz": ["hired", L("Show airlines and private aviation the care behind the uniform.", "Montrer aux compagnies et à l'aviation privée l'attention derrière l'uniforme.", "أظهري لشركات الطيران والطيران الخاص العناية التي وراء الزي.")],
  "rashid-al-hammadi": ["hired", L("Present your experience, your aircraft and your judgement in one place.", "Présenter votre expérience, vos appareils et votre jugement au même endroit.", "قدّم خبرتك وطائراتك وحسن تقديرك في مكان واحد.")],
  "youssef-haddadin": ["hired", L("Show contractors the structures you delivered and how you think about them.", "Montrer aux entreprises les ouvrages livrés et votre façon de les penser.", "أرِ المقاولين المنشآت التي سلّمتها وكيف تفكّر فيها.")],
  "daniel-okafor": ["hired", L("Explain difficult work clearly to the people who hire for it.", "Expliquer clairement un travail complexe à ceux qui recrutent.", "اشرح العمل الصعب بوضوح لمن يوظّفون فيه.")],

  "amira-soliman": ["trusted", L("Help patients know you before the appointment, and colleagues refer to you.", "Aider les patients à vous connaître avant le rendez-vous, et vos confrères à vous adresser des patients.", "ساعد المرضى على معرفتك قبل الموعد، وزملاءك على الإحالة إليك.")],
  "grace-wanjiku": ["trusted", L("Prepare parents for the day of surgery before you have met.", "Préparer les parents au jour de l'opération avant même la rencontre.", "هيّئ الأهل ليوم الجراحة قبل أن تلتقوا.")],
  "ines-ben-salah": ["trusted", L("Show how you think, so boards call you before they write the brief.", "Montrer votre façon de penser, pour que l'on vous appelle avant d'écrire le cahier des charges.", "أظهر طريقة تفكيرك ليتصل بك مجلس الإدارة قبل كتابة الطلب.")],
  "faisal-al-qahtani": ["trusted", L("Present your practice with the weight it deserves, in English and Arabic.", "Présenter votre cabinet avec le poids qu'il mérite, en anglais et en arabe.", "قدّم ممارستك بما تستحقه من ثقل، بالعربية والإنجليزية.")],
  "arjun-nair": ["trusted", L("Show the deals you led to founders who are choosing an adviser.", "Montrer les opérations que vous avez menées aux fondateurs qui choisissent un conseil.", "اعرض الصفقات التي قدتها على مؤسسين يختارون مستشاراً.")],

  "wasim-akram": ["work", L("Let clients see finished projects, download your CV and book a call.", "Laisser les clients voir vos projets finis, télécharger votre CV et réserver un appel.", "دع العملاء يرون مشاريعك المنجزة وينزّلون سيرتك ويحجزون مكالمة.")],
  "kenji-watanabe": ["work", L("Let editors look closely at your best frames, then ask for a sitting.", "Laisser les rédactions regarder vos meilleures images de près, puis demander une séance.", "دع المحررين يتأملون أفضل لقطاتك ثم يطلبون جلسة تصوير.")],
  "thomas-whitaker": ["work", L("Let clients walk through your drawings and understand your buildings.", "Laisser les clients parcourir vos dessins et comprendre vos bâtiments.", "دع العملاء يتجولون في رسوماتك ويفهمون مبانيك.")],
  "karim-benjelloun": ["work", L("Pitch your films to producers with the storyboards behind them.", "Présenter vos films aux producteurs avec leurs storyboards.", "اعرض أفلامك على المنتجين مع رسومها التحضيرية.")],
  "freja-lindqvist": ["work", L("Let brands see how an idea of yours becomes a campaign.", "Montrer aux marques comment une de vos idées devient une campagne.", "أرِ العلامات كيف تتحول فكرتك إلى حملة.")],

  "hannah-becker": ["heard", L("Explain a decision in your own words to a board, the press or your people.", "Expliquer une décision avec vos mots au conseil, à la presse ou à vos équipes.", "اشرح قراراً بكلماتك لمجلس الإدارة أو الصحافة أو فريقك.")],
  "noura-al-mazrouei": ["heard", L("Show everything you have built on one skyline, in English and Arabic.", "Montrer tout ce que vous avez construit sur une seule ligne d'horizon, en anglais et en arabe.", "اعرض كل ما بنيته في أفق واحد، بالعربية والإنجليزية.")],
  "alexei-morozov": ["heard", L("Let investors try your idea instead of reading about it.", "Laisser les investisseurs essayer votre idée plutôt que la lire.", "دع المستثمرين يجرّبون فكرتك بدلاً من القراءة عنها.")],
  "imogen-hale": ["heard", L("Bring your research to journalists, funders and students.", "Porter vos recherches jusqu'aux journalistes, aux financeurs et aux étudiants.", "أوصل بحثك إلى الصحفيين والممولين والطلاب.")],
};

/** The order people stand in: dark beside light, so that neighbours never blend. */
const LINE_UP = [
  "kofi-mensah", "awa-ndiaye", "mateo-herrera", "hannah-becker", "rashid-al-hammadi", "layla-haddad", "valentina-rios", "freja-lindqvist", "imogen-hale", "daniel-okafor", "marco-bellini",
  "ji-woo-han", "ananya-rao", "thomas-whitaker", "julien-arnaud", "lucas-ferreira", "faisal-al-qahtani", "mei-lin-zhou", "kenji-watanabe", "grace-wanjiku", "arjun-nair", "zofia-nowak",
  "sofia-bianchi", "karim-benjelloun", "alexei-morozov", "amira-soliman", "wasim-akram", "youssef-haddadin", "maria-dela-cruz", "noura-al-mazrouei", "ines-ben-salah",
];

export interface Person extends Portfolio { purpose: PurposeId; could: L10n }
export const PEOPLE: Person[] = [...PORTFOLIOS]
  .sort((a, b) => (LINE_UP.indexOf(a.slug) + 1 || 99) - (LINE_UP.indexOf(b.slug) + 1 || 99))
  .map(p => { const [purpose, could] = FOR[p.slug] ?? ["work", p.line]; return { ...p, purpose, could }; });
export const purposeOf = (id: PurposeId) => PURPOSES.find(p => p.id === id)!;

/** Whether text on this website's own background colour has to be light. */
export function onDark(tone: string): boolean {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(tone.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.24;
}
