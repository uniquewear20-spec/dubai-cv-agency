// What MUSKANA's product pages add to the shop: how a scent changes on the skin (or on the coal), how to use the
// objects, and what to layer each one with. Invented for the concept.
import type { L } from "./muskana";

export type More = {
  about: L;
  /** Four moments; `loud` is how strong it is at each, from 0 to 1. Objects have steps instead. */
  kind: "skin" | "coal" | "steps" | "box";
  moments: L[];
  loud?: number[];
  tip: L;
  pairs: string[];
};
const l = (en: string, ar: string): L => ({ en, ar });

export const MORE: Record<string, More> = {
  "oud-oil": {
    about: l("Agarwood from Assam, distilled slowly and rested until the smoke turns soft. One drop on each wrist lasts past midnight.", "خشب عود من آسام، يُقطَّر ببطء ويُترك ليرتاح حتى يلين دخانه. قطرة على كل معصم تكفي لما بعد منتصف الليل."),
    kind: "skin",
    moments: [l("Leather and smoke, close to the skin", "جلد ودخان قريبان من البشرة"), l("The wood opens: dry, resinous, a little sweet", "ينفتح الخشب: جاف وراتنجي بحلاوة خفيفة"), l("Warm hay and honey", "قشّ دافئ وعسل"), l("Clean wood on the collar", "خشب نظيف على الياقة")],
    loud: [0.8, 1, 0.78, 0.36],
    tip: l("Press, never rub: rubbing breaks the oil.", "اضغط ولا تفرك، فالفرك يكسر الدهن."),
    pairs: ["rose", "amber", "musk"],
  },
  amber: {
    about: l("Labdanum, vanilla and benzoin over cedar: the majlis after the guests have gone, with the lamps still on.", "لاذن وفانيليا وجاوي فوق خشب الأرز: المجلس بعد رحيل الضيوف والمصابيح ما زالت مضاءة."),
    kind: "skin",
    moments: [l("Bergamot and saffron, quick and bright", "برغموت وزعفران، سريعان ومشرقان"), l("Amber, thick as syrup", "عنبر كثيف كالشراب"), l("Vanilla and cedar", "فانيليا وأرز"), l("A sweet trace in wool", "أثر حلو في الصوف")],
    loud: [0.6, 0.92, 0.66, 0.24],
    tip: l("Two sprays on the chest, one on the scarf.", "بختان على الصدر وواحدة على الوشاح."),
    pairs: ["oud-oil", "musk", "bakhoor"],
  },
  rose: {
    about: l("Roses picked before sunrise in the Taif mountains and distilled the same morning over sandalwood.", "ورد يُقطف قبل الشروق في جبال الطائف، ويُقطَّر في الصباح نفسه فوق خشب الصندل."),
    kind: "skin",
    moments: [l("Fresh petals, almost lemon", "بتلات طازجة أقرب إلى الليمون"), l("Full rose, honeyed", "ورد ممتلئ بنفحة عسل"), l("Sandalwood takes over", "يتقدّم خشب الصندل"), l("Soft, powdery skin", "بشرة ناعمة بلمسة بودرة")],
    loud: [0.9, 0.8, 0.5, 0.2],
    tip: l("On the pulse points, and a touch in the hair.", "على نقاط النبض ولمسة في الشعر."),
    pairs: ["oud-oil", "musk", "bakhoor"],
  },
  musk: {
    about: l("Clean cotton, iris and white musk. Light enough for the office, quiet enough for a lift.", "قطن نظيف وسوسن ومسك أبيض. خفيف للمكتب وهادئ في المصعد."),
    kind: "skin",
    moments: [l("Cool air and pear", "هواء بارد وكمثرى"), l("Iris and cotton", "سوسن وقطن"), l("White musk", "مسك أبيض"), l("Your skin, only better", "رائحة بشرتك لكن أجمل")],
    loud: [0.55, 0.42, 0.3, 0.16],
    tip: l("Mist it on before a stronger scent: it helps the other one hold.", "رشّه قبل العطر الأقوى، فهو يثبّته."),
    pairs: ["rose", "amber", "oud-oil"],
  },
  bakhoor: {
    about: l("Oud chips soaked in rose, amber and sugar, then dried in the shade.", "رقائق عود تُنقع في الورد والعنبر والسكر ثم تُجفف في الظل."),
    kind: "coal",
    moments: [l("The sugar catches first", "يشتعل السكر أولاً"), l("Rose and amber fill the room", "يملأ الورد والعنبر الغرفة"), l("The wood burns slow and dark", "يحترق الخشب ببطء وعمق"), l("It stays in curtains and cushions", "يبقى في الستائر والوسائد")],
    loud: [0.5, 1, 0.74, 0.32],
    tip: l("One chip for a room, two for a majlis.", "قطعة للغرفة وقطعتان للمجلس."),
    pairs: ["burner", "oud-oil", "rose"],
  },
  burner: {
    about: l("Carved by hand and lined in brass. The base stays cool enough to pass from guest to guest.", "منحوتة يدوياً ومبطّنة بالنحاس. تبقى قاعدتها باردة بما يكفي لتنتقل من ضيف إلى آخر."),
    kind: "steps",
    moments: [l("Light a coal and wait until it is grey all over", "أشعل الفحم وانتظر حتى يغطيه الرماد"), l("Set it on the brass plate", "ضعه على الصفيحة النحاسية"), l("Lay one chip of bakhoor on top", "ضع قطعة بخور واحدة فوقه"), l("Pass the smoke under your scarf, then through the room", "مرّر الدخان تحت الوشاح ثم في أرجاء الغرفة")],
    tip: l("Empty it only when the coal is cold.", "أفرغها بعد أن يبرد الفحم تماماً."),
    pairs: ["bakhoor", "giftset", "oud-oil"],
  },
  travel: {
    about: l("Eight millilitres in a ribbed gold case: a week away without the big bottle.", "ثمانية ملليلترات في غلاف ذهبي مضلّع: أسبوع سفر من دون الزجاجة الكبيرة."),
    kind: "steps",
    moments: [l("Twist off the base", "أدر القاعدة وافتحها"), l("Press it onto any of our sprays", "ثبّتها على أي من بخاخاتنا"), l("Pump until the window is full", "اضغط حتى تمتلئ النافذة"), l("Twist it shut. It is cabin-bag size", "أغلقها، فحجمها مناسب لحقيبة الطائرة")],
    tip: l("Rinse it when you change scent.", "اشطفها عند تغيير العطر."),
    pairs: ["musk", "amber", "giftset"],
  },
  giftset: {
    about: l("Everything a host needs for one evening, in a lacquered box lined in velvet.", "كل ما يحتاجه المضيف لليلة واحدة، في علبة مطلية مبطّنة بالمخمل."),
    kind: "box",
    moments: [l("A small carved mabkhara", "مبخرة منحوتة صغيرة"), l("House blend bakhoor", "بخور خلطة الدار"), l("Hindi oud oil, 3 ml", "دهن عود هندي، 3 مل"), l("Brass tongs and a box of coals", "ملقط نحاسي وعلبة فحم")],
    tip: l("Ask at checkout and we add a card written by hand.", "اطلب عند إتمام الطلب ونضيف بطاقة مكتوبة بخط اليد."),
    pairs: ["oud-oil", "bakhoor", "travel"],
  },
};

export const TX = {
  en: { add: "Add to bag", back: "The shop", skin: "How it wears", coal: "On the coal", steps: "How to use it", box: "In the box", when: { skin: ["At once", "After an hour", "By evening", "Next morning"], coal: ["First minute", "Five minutes", "Half an hour", "The next day"] }, chart: "How strong it is, from the first minute to the next day", layer: "Layer it with", goes: "Goes with", both: (n: string) => `Add both, ${n}`, free: (n: string) => `Free delivery in the UAE over ${n}.`, next: "Next in the shop" },
  ar: { add: "أضف إلى الحقيبة", back: "المتجر", skin: "كيف يتبدّل على البشرة", coal: "على الفحم", steps: "طريقة الاستخدام", box: "داخل العلبة", when: { skin: ["في البداية", "بعد ساعة", "مع المساء", "في الصباح التالي"], coal: ["الدقيقة الأولى", "بعد خمس دقائق", "بعد نصف ساعة", "في اليوم التالي"] }, chart: "قوة الرائحة من الدقيقة الأولى حتى اليوم التالي", layer: "ضع فوقه أو تحته", goes: "يناسبه", both: (n: string) => `أضف الاثنين، ${n}`, free: (n: string) => `توصيل مجاني داخل الإمارات للطلبات فوق ${n}.`, next: "التالي في المتجر" },
};
