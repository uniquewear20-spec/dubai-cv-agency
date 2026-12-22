// MABSAM: what happens in the chair, minute by minute, for each treatment, and the days after it. General information for
// a fictional clinic: a real plan always comes from a dentist after an exam.

import type { L } from "./mabsam";

/** What the room sounds like during a step. Every sound is made in the browser, and only when you press play. */
export type Sound = "garden" | "click" | "hiss" | "hum" | "puff" | "lamp" | "water" | "whine" | "turn";
export type Step = { m: number; s: Sound; t: L; d: L };
export type Visit = { id: string; steps: Step[]; after: [L, L, L]; tell: L };

export const SOUND: Record<Sound, L> = {
  garden: { en: "Quiet. The window is open onto the olive trees.", ar: "هدوء. النافذة مفتوحة على أشجار الزيتون." },
  click: { en: "A soft click, now and then.", ar: "نقرة خفيفة بين حين وآخر." },
  hiss: { en: "Water and a light buzz. The loudest part, and it isn't loud.", ar: "ماء وطنين خفيف. أعلى صوت في الزيارة، وليس عالياً." },
  hum: { en: "A low hum, like an electric toothbrush.", ar: "همهمة منخفضة كفرشاة أسنان كهربائية." },
  puff: { en: "A short puff of air.", ar: "نفخة هواء قصيرة." },
  lamp: { en: "A small beep each time the light has done its work.", ar: "صفير قصير كلما أنهى الضوء عمله." },
  water: { en: "Running water.", ar: "ماء جارٍ." },
  whine: { en: "A thin, high note with water. Headphones are ready if you want them.", ar: "نغمة رفيعة عالية مع الماء. السماعات جاهزة إن أردتها." },
  turn: { en: "A slow, low turning. You feel it more than you hear it.", ar: "دوران بطيء منخفض. تشعر به أكثر مما تسمعه." },
};

const talk = (en: string, ar: string, m = 10): Step => ({ m, s: "garden", t: { en: "We talk", ar: "نتحدث" }, d: { en, ar } });
const numb: Step = { m: 10, s: "garden", t: { en: "Numbing", ar: "التخدير" }, d: { en: "A gel first, so you hardly notice the small pinch. Then we wait until you can't feel it, not until the clock says so.", ar: "جل أولاً، فلا تكاد تشعر بالوخزة الصغيرة. ثم ننتظر حتى لا تشعر بشيء، لا حتى تقول الساعة." } };

export const VISITS: Visit[] = [
  { id: "checkup", steps: [
      talk("What bothers you, what you'd like, and what you'd rather we didn't do. The chair stays upright.", "ما يزعجك وما تريده وما تفضّل ألا نفعله. يبقى الكرسي مستقيماً."),
      { m: 10, s: "click", t: { en: "Photos and a scan", ar: "صور ومسح ضوئي" }, d: { en: "A camera the size of a thumb passes along your teeth. No trays, nothing to bite.", ar: "كاميرا بحجم الإبهام تمرّ على أسنانك. بلا قوالب ولا شيء تعضّ عليه." } },
      { m: 10, s: "garden", t: { en: "A careful look", ar: "نظرة متأنية" }, d: { en: "A mirror, a light and a gentle measure along the gums. You feel light pressure.", ar: "مرآة وضوء وقياس لطيف على طول اللثة. تشعر بضغط خفيف." } },
      { m: 20, s: "hiss", t: { en: "The clean", ar: "التنظيف" }, d: { en: "Cool water and a tip that shakes the tartar loose. A sensitive tooth may tingle; tell us and we change it.", ar: "ماء بارد ورأس صغير يهزّ الجير حتى ينفصل. قد يوخز سن حساس، فأخبرنا ونغيّر الطريقة." } },
      { m: 10, s: "hum", t: { en: "The polish", ar: "التلميع" }, d: { en: "A soft cup and a gritty paste that tastes of mint. Then you are done.", ar: "كوب مطاطي ناعم ومعجون بطعم النعناع. ثم تنتهي الزيارة." } } ],
    after: [{ en: "Eat and drink as usual.", ar: "كُل واشرب كالمعتاد." }, { en: "Gums can feel tender for a day or two.", ar: "قد تكون اللثة حساسة ليوم أو يومين." }, { en: "We tell you when to come back. For many people it is six to twelve months.", ar: "نخبرك متى تعود. لكثير من الناس بعد ستة إلى اثني عشر شهراً." }],
    tell: { en: "You have a heart condition, a joint replacement or you are pregnant.", ar: "إن كان لديك مرض في القلب أو مفصل صناعي أو كنتِ حاملاً." } },
  { id: "sensitivity", steps: [
      talk("Hot, cold, sweet or only when you bite: the answer narrows it down.", "ساخن أم بارد أم حلو أم عند العض فقط: الجواب يضيّق الاحتمالات.", 8),
      { m: 10, s: "puff", t: { en: "Finding the tooth", ar: "تحديد السن" }, d: { en: "One puff of air at a time, tooth by tooth. It can be sharp for a second, and then it is gone.", ar: "نفخة هواء واحدة لكل سن. قد تكون حادة لثانية ثم تزول." } },
      { m: 5, s: "click", t: { en: "One picture", ar: "صورة واحدة" }, d: { en: "A small X-ray, only if the tooth needs it.", ar: "أشعة صغيرة، فقط إن احتاجها السن." } },
      { m: 12, s: "garden", t: { en: "Covering it", ar: "تغطيته" }, d: { en: "A varnish goes on with a tiny brush. No needle, no noise.", ar: "نضع طبقة واقية بفرشاة صغيرة. بلا إبرة وبلا صوت." } },
      { m: 5, s: "garden", t: { en: "What next", ar: "ما التالي" }, d: { en: "Which toothpaste, how to brush there, and when to worry.", ar: "أي معجون، وكيف تنظف هناك، ومتى تقلق." } } ],
    after: [{ en: "Nothing hot or hard until this evening.", ar: "لا شيء ساخناً أو قاسياً حتى المساء." }, { en: "A sensitive toothpaste, twice a day. Give it two weeks.", ar: "معجون للأسنان الحساسة مرتين يومياً. امنحه أسبوعين." }, { en: "If it hasn't settled in a month, come back.", ar: "إن لم تهدأ خلال شهر فعُد إلينا." }],
    tell: { en: "The pain wakes you at night or lingers after something hot. That needs a different visit.", ar: "إن كان الألم يوقظك ليلاً أو يستمر بعد شيء ساخن، فذلك يحتاج زيارة مختلفة." } },
  { id: "whitening", steps: [
      { m: 10, s: "garden", t: { en: "Your shade today", ar: "لونك اليوم" }, d: { en: "Matched by the window, in daylight, and written down.", ar: "نطابقه قرب النافذة في ضوء النهار ونكتبه." } },
      { m: 14, s: "lamp", t: { en: "Covering the gums", ar: "حماية اللثة" }, d: { en: "A soft guard for your lips, and a gel along the gums that sets under a light.", ar: "واقٍ ناعم للشفاه وجل على طول اللثة يتصلب تحت ضوء." } },
      { m: 36, s: "garden", t: { en: "The gel, three times", ar: "الجل ثلاث مرات" }, d: { en: "Twelve minutes each. You may feel a short zing in a tooth; we can stop after any round.", ar: "اثنتا عشرة دقيقة لكل مرة. قد تشعر بوخزة قصيرة في سن، ويمكننا التوقف بعد أي جولة." } },
      { m: 7, s: "water", t: { en: "A rinse", ar: "شطف" }, d: { en: "Everything off, a warm towel, a glass of water.", ar: "نزيل كل شيء، ثم منشفة دافئة وكوب ماء." } },
      { m: 8, s: "garden", t: { en: "Back to the window", ar: "العودة إلى النافذة" }, d: { en: "The same light, the same shade card, side by side.", ar: "الضوء نفسه ودليل الألوان نفسه، جنباً إلى جنب." } } ],
    after: [{ en: "Skip anything that would stain a white shirt: coffee, tea, turmeric.", ar: "تجنّب كل ما يصبغ قميصاً أبيض: القهوة والشاي والكركم." }, { en: "Short zings are common for a day or two.", ar: "الوخزات القصيرة شائعة ليوم أو يومين." }, { en: "Fillings and crowns don't change colour, so we match those last.", ar: "الحشوات والتيجان لا يتغير لونها، لذا نطابقها في النهاية." }],
    tell: { en: "You are pregnant or breastfeeding. We would wait.", ar: "إن كنتِ حاملاً أو مرضعة. نفضّل الانتظار." } },
  { id: "bonding", steps: [
      { m: 8, s: "garden", t: { en: "Colour first", ar: "اللون أولاً" }, d: { en: "Before the tooth dries out, because a dry tooth looks whiter than it is.", ar: "قبل أن يجف السن، لأن السن الجاف يبدو أكثر بياضاً." } },
      { m: 7, s: "water", t: { en: "Preparing the edge", ar: "تحضير الحافة" }, d: { en: "A gel for half a minute, then a rinse. Usually no needle.", ar: "جل لنصف دقيقة ثم شطف. غالباً بلا إبرة." } },
      { m: 25, s: "lamp", t: { en: "Building it up", ar: "البناء طبقة طبقة" }, d: { en: "Thin layers of resin, shaped by hand. A blue light sets each one.", ar: "طبقات رقيقة من الراتنج تُشكّل باليد، ويثبّت كل طبقة ضوء أزرق." } },
      { m: 15, s: "hum", t: { en: "Shaping and shine", ar: "التشكيل واللمعان" }, d: { en: "Small discs, from rough to smooth, until your tongue can't find it.", ar: "أقراص صغيرة من الخشن إلى الناعم حتى لا يجده لسانك." } },
      { m: 5, s: "click", t: { en: "Tap, tap", ar: "نقرتان" }, d: { en: "You bite on coloured paper and we take off anything that touches too early.", ar: "تعضّ على ورقة ملونة ونزيل ما يلامس قبل أوانه." } } ],
    after: [{ en: "Eat whenever you like. Leave coffee until tomorrow.", ar: "كُل متى شئت. واترك القهوة إلى الغد." }, { en: "If one spot feels high when you bite, ring us. It takes five minutes.", ar: "إن شعرت بنقطة مرتفعة عند العض فاتصل بنا. تحتاج خمس دقائق." }, { en: "A polish once a year keeps stains off.", ar: "تلميع مرة في السنة يبعد التصبغات." }],
    tell: { en: "You grind your teeth at night. We would make a guard as well.", ar: "إن كنت تصرّ أسنانك ليلاً. سنصنع لك واقياً أيضاً." } },
  { id: "veneers", steps: [
      { m: 15, s: "garden", t: { en: "Trying the shapes", ar: "تجربة الأشكال" }, d: { en: "The new shapes go over your own teeth first. Smile, talk, say no if it's a no.", ar: "نضع الأشكال الجديدة فوق أسنانك أولاً. ابتسم وتحدث وقل لا إن لم تعجبك." } },
      numb,
      { m: 35, s: "whine", t: { en: "Preparing the teeth", ar: "تحضير الأسنان" }, d: { en: "A layer about as thin as a fingernail comes off. It doesn't grow back, which is why we tried the shapes first.", ar: "نزيل طبقة برقة الظفر تقريباً. وهي لا تعود، ولهذا جرّبنا الأشكال أولاً." } },
      { m: 10, s: "click", t: { en: "The scan", ar: "المسح الضوئي" }, d: { en: "The camera again. The porcelain is made from this.", ar: "الكاميرا مرة أخرى. ومنها يُصنع البورسلين." } },
      { m: 20, s: "lamp", t: { en: "Temporary ones", ar: "القشور المؤقتة" }, d: { en: "You leave with teeth you can smile with. The final ones follow in two to three weeks.", ar: "تخرج بأسنان تبتسم بها. وتأتي النهائية خلال أسبوعين إلى ثلاثة." } } ],
    after: [{ en: "Wait for the numbness to go before you eat.", ar: "انتظر حتى يزول التخدير قبل الأكل." }, { en: "No nuts or toffee on the temporary ones.", ar: "لا مكسرات ولا حلوى لاصقة على المؤقتة." }, { en: "At the next visit you see the porcelain in daylight before it is fixed.", ar: "في الزيارة التالية ترى البورسلين في ضوء النهار قبل تثبيته." }],
    tell: { en: "Your teeth are healthy and you only want them whiter. There is a gentler way.", ar: "إن كانت أسنانك سليمة وتريدها أكثر بياضاً فقط. هناك طريقة ألطف." } },
  { id: "aligners", steps: [
      { m: 8, s: "click", t: { en: "The first tray", ar: "القالب الأول" }, d: { en: "It clicks on. Tight, then ordinary within minutes.", ar: "يثبت بنقرة. مشدود، ثم عادي خلال دقائق." } },
      { m: 15, s: "lamp", t: { en: "Small grips", ar: "نقاط تثبيت صغيرة" }, d: { en: "Dots of tooth-coloured resin that give the tray something to hold.", ar: "نقاط من الراتنج بلون السن تمنح القالب ما يمسك به." } },
      { m: 10, s: "garden", t: { en: "In and out", ar: "الوضع والنزع" }, d: { en: "You practise at the mirror until it takes you five seconds.", ar: "تتدرب أمام المرآة حتى يستغرق الأمر خمس ثوان." } },
      { m: 7, s: "garden", t: { en: "The film", ar: "العرض" }, d: { en: "Every move your teeth will make, on screen, with dates.", ar: "كل حركة ستقوم بها أسنانك على الشاشة مع التواريخ." } } ],
    after: [{ en: "Pressure is normal for two or three days with each new tray.", ar: "الضغط طبيعي ليومين أو ثلاثة مع كل قالب جديد." }, { en: "Twenty-two hours a day. Out for meals and for coffee.", ar: "اثنتان وعشرون ساعة في اليوم. تنزعه للأكل والقهوة." }, { en: "When it's finished, a retainer at night keeps it that way.", ar: "وعند الانتهاء، مثبّت ليلي يحافظ على النتيجة." }],
    tell: { en: "You have crowns, implants or gums that bleed. The plan changes.", ar: "إن كانت لديك تيجان أو زرعات أو لثة تنزف. تتغير الخطة." } },
  { id: "implant", steps: [
      numb,
      { m: 8, s: "garden", t: { en: "Getting comfortable", ar: "الاستعداد براحة" }, d: { en: "A blanket, sunglasses, your own music. Only the one place is uncovered.", ar: "بطانية ونظارة شمسية وموسيقاك. ولا يُكشف إلا المكان المطلوب." } },
      { m: 27, s: "turn", t: { en: "Placing it", ar: "وضع الزرعة" }, d: { en: "Pressure and a slow vibration. If anything is sharp, your hand goes up and we numb again.", ar: "ضغط واهتزاز بطيء. وإن شعرت بحدة، ارفع يدك فنعيد التخدير." } },
      { m: 15, s: "garden", t: { en: "Closing", ar: "الإغلاق" }, d: { en: "A few small stitches. We talk about something else.", ar: "بضع غرز صغيرة. ونتحدث عن شيء آخر." } },
      { m: 15, s: "garden", t: { en: "The quiet room", ar: "الغرفة الهادئة" }, d: { en: "A cold pack, written instructions and the dentist's own number.", ar: "كمادة باردة وتعليمات مكتوبة ورقم الطبيب نفسه." } } ],
    after: [{ en: "Rest, cold packs, soft food. No rinsing until tomorrow, and no smoking.", ar: "راحة وكمادات باردة وطعام طري. لا مضمضة حتى الغد، ولا تدخين." }, { en: "Swelling is usually at its worst on day two or three, then goes down.", ar: "يبلغ التورم ذروته عادة في اليوم الثاني أو الثالث ثم يخف." }, { en: "The bone needs three to six months to hold it. Then comes the crown.", ar: "يحتاج العظم من ثلاثة إلى ستة أشهر ليثبّتها. ثم يأتي التاج." }],
    tell: { en: "You take blood thinners or medicine for your bones, have diabetes, or smoke.", ar: "إن كنت تتناول مميعات الدم أو أدوية للعظام، أو لديك سكري، أو تدخن." } },
  { id: "gums", steps: [
      { m: 10, s: "garden", t: { en: "Measuring", ar: "القياس" }, d: { en: "Six small numbers for every tooth. You hear them, and we explain what they mean.", ar: "ستة أرقام صغيرة لكل سن. تسمعها ونشرح لك معناها." } },
      { ...numb, m: 8 },
      { m: 30, s: "hiss", t: { en: "Below the gum", ar: "تحت اللثة" }, d: { en: "The same clean as a check-up, a little deeper, one side at a time.", ar: "التنظيف نفسه كما في الفحص، أعمق قليلاً، جهة بعد جهة." } },
      { m: 4, s: "water", t: { en: "A rinse", ar: "شطف" }, d: { en: "Warm water, and a towel.", ar: "ماء دافئ ومنشفة." } },
      { m: 8, s: "garden", t: { en: "Your part", ar: "دورك" }, d: { en: "Two brushes, two minutes, shown on a model and then on you.", ar: "فرشاتان ودقيقتان، على نموذج ثم على أسنانك." } } ],
    after: [{ en: "Soft food until the numbness has gone.", ar: "طعام طري حتى يزول التخدير." }, { en: "Tender gums and sensitive teeth are common, and they ease.", ar: "حساسية اللثة والأسنان شائعة، ثم تخف." }, { en: "We measure again in eight to twelve weeks.", ar: "نعيد القياس بعد ثمانية إلى اثني عشر أسبوعاً." }],
    tell: { en: "You have diabetes, smoke or take blood thinners. Gums heal differently.", ar: "إن كان لديك سكري أو كنت تدخن أو تتناول مميعات الدم. فاللثة تلتئم بشكل مختلف." } },
];
