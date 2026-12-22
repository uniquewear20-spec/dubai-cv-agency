// What THAHAB's tent pages add: how each tent is laid out, what a night includes, and where the lamps and the open sky
// are in its photograph, so the same picture can be taken from sunset into the night. Invented for the concept.
import type { L } from "./thahab";

const l = (en: string, ar: string): L => ({ en, ar });
type P = [number, number];
export type TentId = "suite" | "family";
export const MORE: Record<TentId, { inside: number; outside: number; about: L; facts: [L, L][]; lamps: [number, number, number][]; sky: P[][]; skip: (x: number, y: number) => boolean }> = {
  suite: {
    inside: 62,
    outside: 30,
    about: l("One room under one roof of canvas. The bed faces the opening, so the first thing you see is the ridge, and the last is whatever the sky is doing.", "غرفة واحدة تحت سقف واحد من القماش. السرير يواجه الفتحة، فأول ما تراه هو الكثيب، وآخر ما تراه هو السماء."),
    facts: [
      [l("Bed", "السرير"), l("Four posts, two metres by two, wool and cotton", "أربعة أعمدة، متران في مترين، صوف وقطن")],
      [l("Bathroom", "الحمام"), l("Behind the bed: stone basin, rain shower, copper bath", "خلف السرير: مغسلة حجرية ودش وحوض نحاسي")],
      [l("Terrace", "الشرفة"), l("On the ridge, with a fire bowl lit at sunset", "على الكثيب، وفيها موقد يُشعل عند الغروب")],
      [l("Cooling", "التبريد"), l("Quiet air by day, open canvas by night", "تبريد هادئ نهاراً، وقماش مفتوح ليلاً")],
    ],
    lamps: [[53.7, 23, 21], [33.7, 66, 9], [89.5, 66, 13], [4, 60, 11], [82.7, 53, 6], [30, 48, 7]],
    sky: [[[10.1, 47], [10.6, 42], [12.2, 38.9], [39.3, 27.4], [58, 41], [59, 47]], [[79.1, 45.2], [87.4, 44.1], [87.5, 49.0], [86.1, 49.2], [84.7, 49.2], [83.5, 49.0], [83.0, 48.8], [82.4, 49.1], [80.9, 49.3], [79.9, 49.5], [79.1, 49.5]]],
    skip: (x, y) => y > 44.5 || (Math.abs(x - 37.8) < 1.3 && y > 36) || (Math.abs(x - 50.6) < 1.5 && y > 29) || Math.abs(y - (39.7 - ((x - 37.8) / 12.8) * 6.2)) < 1.3 || (x > 38 && Math.abs(y - (40 + ((x - 38.5) / 21) * 1.6)) < 1.2),
  },
  family: {
    inside: 110,
    outside: 42,
    about: l("Two bedrooms with a sitting room between them. Close the canvas and it is two tents; open it and everyone wakes up together.", "غرفتا نوم بينهما غرفة جلوس. أغلق القماش فتصبح خيمتين، وافتحه فيستيقظ الجميع معاً."),
    facts: [
      [l("Beds", "الأسرّة"), l("Two four-posters; one becomes two singles", "سريران بأعمدة، ويمكن تحويل أحدهما إلى سريرين")],
      [l("Bathrooms", "الحمامات"), l("One behind each bedroom, so nobody queues", "حمام خلف كل غرفة، فلا أحد ينتظر")],
      [l("Deck", "الشرفة"), l("The full width of the tent, with a day bed and a low rail", "بعرض الخيمة، وفيها سرير نهاري وسياج منخفض")],
      [l("For children", "للأطفال"), l("Small sandboards, a kite and a torch each", "ألواح رمل صغيرة وطائرة ورقية ومصباح لكل طفل")],
    ],
    lamps: [[60.3, 15, 20], [44.4, 35, 13], [15.8, 49, 12], [15.8, 69, 9], [58.6, 60, 10], [92.8, 66, 12]],
    sky: [[[0, 0], [38.6, 0], [8.6, 30], [0, 26]], [[72.2, 43.4], [89.8, 43], [89.8, 50.6], [72.2, 51]], [[52, 44.8], [60.6, 44.4], [59.2, 50.4], [52, 50.4]], [[35.8, 45.6], [48.8, 45.4], [48.8, 50.2], [35.8, 49.6]]],
    skip: (x, y) => y > 49 && x > 30,
  },
};
export const INCLUDED: L[] = [
  l("Every meal, coffee and dates", "كل الوجبات والقهوة والتمر"),
  l("Camels at first light", "الجمال مع أول ضوء"),
  l("Sandboards and the big dune", "ألواح الرمل والكثيب الكبير"),
  l("The telescope, with someone who knows the names", "التلسكوب مع من يعرف الأسماء"),
  l("The 4x4 from Abu Dhabi and back", "الدفع الرباعي من أبوظبي وإليها"),
];
export const TX = {
  en: {
    evening: "Turn the evening",
    phase: ["An hour before sunset", "Sunset", "Lanterns lit", "Stars"],
    tonight: (sun: string, lit: number) => `Tonight over the Empty Quarter the sun sets at ${sun} and the moon is ${lit}% lit.`,
    size: (a: number, b: number) => `${a} m² inside, ${b} m² outside`,
    layout: "From above",
    plan: { bed: "Bed", beds: "Bed", bath: "Bath", sit: "Sitting room", out: "Terrace", deck: "Deck", desk: "Desk" },
    dunes: "The dunes",
    includes: "What a night includes",
    nights: "Nights",
    each: (p: string, n: number) => `${p} each a night, for ${n}`,
    choose: "Choose them by the moon",
    inside: "Inside",
    other: "The other tent",
    fewer: "One night fewer",
    more: "One night more",
  },
  ar: {
    evening: "حرّك المساء",
    phase: ["قبل الغروب بساعة", "الغروب", "الفوانيس مضاءة", "النجوم"],
    tonight: (sun: string, lit: number) => `الليلة فوق الربع الخالي: الغروب ${sun}، والقمر مضاء بنسبة ${lit}٪.`,
    size: (a: number, b: number) => `${a} م² في الداخل و${b} م² في الخارج`,
    layout: "من الأعلى",
    plan: { bed: "السرير", beds: "السرير", bath: "الحمام", sit: "غرفة الجلوس", out: "الشرفة", deck: "الشرفة", desk: "مكتب" },
    dunes: "الكثبان",
    includes: "ما تشمله الليلة",
    nights: "الليالي",
    each: (p: string, n: number) => `${p} للشخص في الليلة، لـ${n}`,
    choose: "اخترها حسب القمر",
    inside: "في الداخل",
    other: "الخيمة الأخرى",
    fewer: "ليلة أقل",
    more: "ليلة إضافية",
  },
};

const inside = (x: number, y: number, p: P[]) => p.reduce((c, [a, b], i) => { const [e, f] = p[(i + p.length - 1) % p.length]; return b > y !== f > y && x < ((e - a) * (y - b)) / (f - b) + a ? !c : c; }, false);
/** Stars for the open part of a photograph: the same ones every time, and none on a tent pole. */
export function stars(id: TentId, want = 170) {
  const m = MORE[id];
  let s = id === "suite" ? 7 : 19;
  const r = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) / 16777216; };
  const out: { x: number; y: number; r: number; o: number }[] = [];
  for (let i = 0; i < 9000 && out.length < want; i++) {
    const x = r() * 100, y = r() * 52, a = r(), b = r();
    if (!m.skip(x, y) && m.sky.some((p) => inside(x, y, p))) out.push({ x: +x.toFixed(2), y: +y.toFixed(2), r: +(0.045 + a ** 7 * 0.075).toFixed(3), o: +(0.35 + b * 0.65).toFixed(2) });
  }
  return out;
}
