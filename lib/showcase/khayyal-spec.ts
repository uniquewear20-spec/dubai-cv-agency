// KHAYYAL: the specification, as road signs on a night drive and as a sheet. Every figure belongs to an invented car.

import type { L } from "./khayyal";

export type Sign = { v: string; unit: L; name: L; say: L; wide?: boolean };
export const SIGNS: Sign[] = [
  { v: "V8", unit: { en: "4.4 litres", ar: "4.4 لتر" }, name: { en: "Engine", ar: "المحرك" }, say: { en: "It starts quietly on purpose. Your neighbours are asleep.", ar: "يعمل بهدوء عن قصد. الجيران نائمون." } },
  { v: "620", unit: { en: "horsepower", ar: "حصاناً" }, name: { en: "Power", ar: "القوة" }, say: { en: "More than you need for this road. That is the point of a long bonnet.", ar: "أكثر مما يحتاجه هذا الطريق. ولهذا كان غطاء المحرك طويلاً." } },
  { v: "800", unit: { en: "Nm at 1,900 rpm", ar: "نيوتن متر عند 1,900 دورة" }, name: { en: "Torque", ar: "عزم الدوران" }, say: { en: "Low down, where you use it. A lorry takes one breath to pass.", ar: "من السرعات المنخفضة حيث تحتاجه. تتجاوز الشاحنة في نفَس واحد." } },
  { v: "3.7", unit: { en: "seconds", ar: "ثانية" }, name: { en: "0 to 100 km/h", ar: "من 0 إلى 100 كم/س" }, say: { en: "You will do it once, for a friend. Then you will drive the way the car wants to.", ar: "ستفعلها مرة واحدة من أجل صديق. ثم تقود كما تريد السيارة." } },
  { v: "8", unit: { en: "speeds, rear drive", ar: "سرعات، دفع خلفي" }, name: { en: "Gearbox", ar: "ناقل الحركة" }, say: { en: "At 120 it sits in eighth, just above idle, and goes quiet.", ar: "عند 120 يستقر على السرعة الثامنة بدوران منخفض، ويهدأ." } },
  { v: "1,860", unit: { en: "kg, 52 front, 48 rear", ar: "كغ، 52 أمام و48 خلف" }, name: { en: "Weight", ar: "الوزن" }, say: { en: "Aluminium body, one steel hoop over your head. Heavy enough for a crosswind.", ar: "هيكل من الألمنيوم وقوس فولاذي فوق رأسك. ثقيلة بما يكفي للرياح الجانبية." } },
  { v: "38", unit: { en: "metres, from 100 km/h", ar: "متراً من سرعة 100 كم/س" }, name: { en: "To a stop", ar: "حتى التوقف" }, say: { en: "For the camel you didn't see. Look left as well: they walk in lines.", ar: "من أجل الجمل الذي لم تره. انظر يساراً أيضاً: فالجمال تمشي في صف." } },
  { v: "62", unit: { en: "decibels at 120 km/h", ar: "ديسيبل عند 120 كم/س" }, name: { en: "In the cabin", ar: "داخل المقصورة" }, say: { en: "Two people can talk without turning their heads. Or not talk.", ar: "يمكن لشخصين أن يتحدثا دون أن يلتفتا. أو ألا يتحدثا." } },
  { v: "880", unit: { en: "km on one tank", ar: "كم بخزان واحد" }, name: { en: "Range", ar: "المدى" }, say: { en: "Ninety-two litres. To the edge of the Empty Quarter and home, without stopping for anything but the view.", ar: "اثنان وتسعون لتراً. إلى حافة الربع الخالي والعودة، دون توقف إلا من أجل المنظر." }, wide: true },
];

export const SHEET: { name: L; rows: [L, L][] }[] = [
  { name: { en: "Engine", ar: "المحرك" }, rows: [
    [{ en: "Layout", ar: "التكوين" }, { en: "V8, front, two turbochargers", ar: "V8 أمامي، بشاحنين توربينيين" }], [{ en: "Size", ar: "السعة" }, { en: "4.4 litres", ar: "4.4 لتر" }], [{ en: "Power", ar: "القوة" }, { en: "620 hp at 6,000 rpm", ar: "620 حصاناً عند 6,000 دورة" }], [{ en: "Torque", ar: "العزم" }, { en: "800 Nm from 1,900 rpm", ar: "800 نيوتن متر من 1,900 دورة" }], [{ en: "Gearbox", ar: "ناقل الحركة" }, { en: "Eight-speed automatic, rear-wheel drive", ar: "أوتوماتيكي بثماني سرعات، دفع خلفي" }]] },
  { name: { en: "On the road", ar: "على الطريق" }, rows: [
    [{ en: "0 to 100 km/h", ar: "0 إلى 100 كم/س" }, { en: "3.7 seconds", ar: "3.7 ثانية" }], [{ en: "Top speed", ar: "السرعة القصوى" }, { en: "305 km/h, on a track", ar: "305 كم/س، على الحلبة" }], [{ en: "Braking from 100", ar: "التوقف من سرعة 100" }, { en: "38 metres", ar: "38 متراً" }], [{ en: "Fuel at a cruise", ar: "الاستهلاك بسرعة ثابتة" }, { en: "10.5 litres per 100 km", ar: "10.5 لتر لكل 100 كم" }], [{ en: "Tank", ar: "الخزان" }, { en: "92 litres", ar: "92 لتراً" }]] },
  { name: { en: "Size", ar: "الأبعاد" }, rows: [
    [{ en: "Length", ar: "الطول" }, { en: "4,860 mm", ar: "4,860 مم" }], [{ en: "Width without mirrors", ar: "العرض دون المرايا" }, { en: "1,985 mm", ar: "1,985 مم" }], [{ en: "Height", ar: "الارتفاع" }, { en: "1,335 mm", ar: "1,335 مم" }], [{ en: "Between the axles", ar: "بين المحورين" }, { en: "2,950 mm", ar: "2,950 مم" }], [{ en: "Under the car", ar: "الارتفاع عن الأرض" }, { en: "128 mm, 158 raised", ar: "128 مم، و158 عند الرفع" }]] },
  { name: { en: "Inside", ar: "من الداخل" }, rows: [
    [{ en: "Seats", ar: "المقاعد" }, { en: "Four, two of them for adults", ar: "أربعة، اثنان منها للبالغين" }], [{ en: "Luggage", ar: "الأمتعة" }, { en: "640 litres, seats folded", ar: "640 لتراً مع طي المقاعد" }], [{ en: "Noise at 120 km/h", ar: "الضجيج عند 120 كم/س" }, { en: "62 decibels", ar: "62 ديسيبل" }], [{ en: "Weight", ar: "الوزن" }, { en: "1,860 kg", ar: "1,860 كغ" }]] },
];

/** Metres. A door needs this much beside the car to open far enough to get out. */
export const CAR = { long: 4.86, wide: 1.985, door: 0.62, swing: 1.08 };
export function fits(len: number, wid: number) {
  const ends = len - CAR.long, sides = wid - CAR.wide;
  if (ends < 0.25 || sides < 0.3) return "no" as const;
  if (sides < CAR.door + 0.12) return "tight" as const;
  if (sides < CAR.door * 2) return "one" as const;
  return ends < 0.9 ? ("snug" as const) : ("yes" as const);
}
export const VERDICT: Record<ReturnType<typeof fits>, [L, L]> = {
  no: [{ en: "It doesn't fit", ar: "لا تتسع" }, { en: "Better to know now. We can store it for you in Al Quoz.", ar: "الأفضل أن تعرف الآن. يمكننا حفظها لك في القوز." }],
  tight: [{ en: "It goes in, but you don't get out", ar: "تدخل، لكنك لن تخرج منها" }, { en: "There is no room to open a door. Park it from outside, with the key.", ar: "لا مساحة لفتح الباب. أوقفها من الخارج بالمفتاح." }],
  one: [{ en: "It fits, on one side", ar: "تتسع من جهة واحدة" }, { en: "Put it against one wall and get out on the other. Your passenger steps out first, in the drive.", ar: "قرّبها من جدار واخرج من الجهة الأخرى. وينزل من معك أولاً في الممر." }],
  snug: [{ en: "It fits, nose to the wall", ar: "تتسع، ومقدمتها إلى الجدار" }, { en: "Both doors open. To load the boot, roll it out a metre.", ar: "يُفتح البابان. ولتحميل الصندوق، أخرجها متراً." }],
  yes: [{ en: "It fits, with both doors open", ar: "تتسع مع فتح البابين" }, { en: "And there is room to walk round it, which you will.", ar: "ومع مساحة للدوران حولها، وهذا ما ستفعله." }],
};
