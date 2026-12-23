// The walk through SHORELINE NO. 9: one line from the gate to the water, in metres, and the places you pass. Invented.
import { GRID, IMG, type L } from "./shoreline";

const l = (en: string, ar: string): L => ({ en, ar });
export const LENGTH = 92, STEP = 0.76;
export type Stop = { from: number; name: L; text: L; img?: string };
export const STOPS: Stop[] = [
  { from: 0, name: l("The gate", "البوابة"), text: l("From the street you see a wall, a door and the tops of four palms. That is all anyone sees.", "من الشارع ترى جداراً وباباً وقمم أربع نخلات. وهذا كل ما يراه أحد.") },
  { from: 9, name: l("The garden", "الحديقة"), text: l("Shade, gravel and the sound of a small channel of water that runs beside the path to the house.", "ظل وحصى وصوت قناة ماء صغيرة ترافق الممر حتى البيت.") },
  { from: 23, name: l("The arrival hall", "بهو الوصول"), text: l("Seven metres high. The front door lines up with the sea, so you see it before you are inside.", "بارتفاع سبعة أمتار. الباب على استقامة البحر، فتراه قبل أن تدخل."), img: GRID.amenities[2] },
  { from: 33, name: l("The living room", "غرفة المعيشة"), text: l("Glass that slides away completely. The principal suite is above you, the cinema and gym below.", "زجاج ينزلق بالكامل. الجناح الرئيسي فوقك، والسينما والنادي تحتك."), img: GRID.interiors[0] },
  { from: 43, name: l("The terrace", "الشرفة"), text: l("A table for twenty in the shade of the floor above.", "طاولة لعشرين في ظل الطابق الأعلى."), img: IMG.living },
  { from: 50, name: l("The pool", "المسبح"), text: l("Level with the terrace on one side and with the horizon on the other.", "على مستوى الشرفة من جهة، ومستوى الأفق من الأخرى."), img: IMG.hero },
  { from: 61, name: l("Down to the sand", "نزولاً إلى الرمل"), text: l("Twenty steps down. The rooms under the terrace open here: the cinema, the gym, the hammam.", "عشرون درجة إلى الأسفل. وهنا تنفتح الغرف تحت الشرفة: السينما والنادي والحمام."), img: GRID.amenities[1] },
  { from: 68, name: l("The beach", "الشاطئ"), text: l("Forty-six metres of it, side to side, and no path along the front.", "ستة وأربعون متراً من طرف إلى طرف، ولا ممر أمامه."), img: IMG.aerial },
  { from: 82, name: l("The sea", "البحر"), text: l("You can stop here.", "يمكنك التوقف هنا."), img: IMG.view },
];
/** Height of the ground under your feet, in metres from the terrace. */
export function ground(x: number) {
  if (x < 60) return 0;
  if (x < 66) return -Math.floor(((x - 60) / 6) * 20) * 0.17;
  if (x < 84) return -3.4 - ((x - 66) / 18) * 1.1;
  return -4.5 - (x - 84) * 0.09;
}
export const TX = {
  en: { title: "From the gate to the sea", hint: "Scroll to walk", step: (n: number) => `Step ${n}`, rooms: "Every room, level by level", total: "Inside", view: "Walk it for real", again: "Back to the gate", roof: "Roof garden", suite: "Principal suite", cinema: "Cinema", gym: "Gym", spa: "Hammam", staff: "Service" },
  ar: { title: "من البوابة إلى البحر", hint: "مرّر لتمشي", step: (n: number) => `الخطوة ${n}`, rooms: "كل الغرف، مستوى بعد مستوى", total: "في الداخل", view: "امشها في الواقع", again: "عودة إلى البوابة", roof: "حديقة السطح", suite: "الجناح الرئيسي", cinema: "السينما", gym: "النادي", spa: "الحمام", staff: "الخدمة" },
};
