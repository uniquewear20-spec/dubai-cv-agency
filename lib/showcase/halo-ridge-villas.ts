// Halo Ridge's three villas in three dimensions, and the crescent they stand on. The Lake Villa uses the plan already on
// the site; the other two are drawn the same way, in metres. Everything here is invented for the concept.
import { AVAILABILITY, FLOORS, type L } from "./halo-ridge";

const l = (en: string, ar: string): L => ({ en, ar });
export type VillaId = "courtyard" | "lake" | "ridge";
export type Kind = "court" | "hall" | "living" | "kitchen" | "bed" | "study" | "pool" | "void" | "roof" | "plant" | "majlis" | "gym";
export type Room = { id: string; name: L; kind: Kind; x: number; y: number; w: number; h: number; scene?: string };
export type Floor = { id: string; name: L; rooms: Room[] };
const G = l("Ground floor", "الطابق الأرضي"), F = l("First floor", "الطابق الأول"), T = l("Roof", "السطح");
const r = (id: string, name: L, kind: Kind, x: number, y: number, w: number, h: number, scene?: string): Room => ({ id, name, kind, x, y, w, h, scene });
const kindOf = (id: string): Kind => (id === "court" ? "court" : id === "hall" ? "hall" : id === "living" ? "living" : id === "kitchen" ? "kitchen" : id === "study" || id === "family" ? "study" : id === "pool" ? "pool" : id === "void" ? "void" : id === "roofdeck" ? "roof" : id === "plant" ? "plant" : "bed");

export const HOUSES: Record<VillaId, { size: [number, number]; floors: Floor[]; story: L; hero: string }> = {
  lake: {
    size: [24, 16], hero: "villa",
    story: l("The one the flight walks through. Everything you do together happens in one long room beside the water.", "هي الفيلا التي تمر بها الرحلة. كل ما تفعلونه معاً يحدث في غرفة واحدة طويلة بجانب الماء."),
    floors: FLOORS.map((f) => ({ id: f.id, name: f.name, rooms: f.rooms.map((x) => r(x.id, x.name, kindOf(x.id), x.x, x.y, x.w, x.h, x.scene ?? undefined)) })),
  },
  courtyard: {
    size: [22, 16], hero: "entrance",
    story: l("The oldest plan in the Gulf: turn your back on the street and build around shade. The tree in the middle is planted before the walls go up.", "أقدم مخطط في الخليج: أدر ظهرك للشارع وابنِ حول الظل. وتُزرع الشجرة في الوسط قبل أن ترتفع الجدران."),
    floors: [
      { id: "ground", name: G, rooms: [r("majlis", l("Majlis", "المجلس"), "majlis", 0, 0, 8, 5), r("hall", l("Hall", "القاعة"), "hall", 8, 0, 5, 5, "hall"), r("kitchen", l("Kitchen", "المطبخ"), "kitchen", 13, 0, 9, 5), r("living", l("Living and dining", "المعيشة والطعام"), "living", 0, 5, 8, 11, "living"), r("court", l("Inner court", "الفناء الداخلي"), "court", 8, 5, 8, 7, "entrance"), r("guest", l("Guest suite", "جناح الضيوف"), "bed", 16, 5, 6, 7), r("pool", l("Terrace and pool", "التراس والمسبح"), "pool", 8, 12, 14, 4, "terrace")] },
      { id: "first", name: F, rooms: [r("primary", l("Principal suite", "الجناح الرئيسي"), "bed", 0, 5, 8, 11), r("bed2", l("Bedroom 2", "غرفة النوم 2"), "bed", 0, 0, 8, 5), r("bed3", l("Bedroom 3", "غرفة النوم 3"), "bed", 13, 0, 9, 5), r("family", l("Family room", "غرفة العائلة"), "study", 8, 0, 5, 5), r("void", l("Open to the court", "مفتوح على الفناء"), "void", 8, 5, 8, 7, "entrance"), r("study", l("Study", "المكتب"), "study", 16, 5, 6, 7)] },
    ],
  },
  ridge: {
    size: [28, 18], hero: "rise",
    story: l("Built for a family that arrives in several cars. The roof is as large as most houses, and it is where everyone ends up.", "بُنيت لعائلة تصل في عدة سيارات. والسطح بمساحة بيت كامل، وهناك ينتهي الجميع."),
    floors: [
      { id: "ground", name: G, rooms: [r("court", l("Arrival court", "فناء الوصول"), "court", 0, 0, 8, 18, "entrance"), r("majlis", l("Majlis", "المجلس"), "majlis", 8, 0, 8, 6), r("hall", l("Hall", "القاعة"), "hall", 8, 6, 6, 7, "hall"), r("guest", l("Guest suite", "جناح الضيوف"), "bed", 8, 13, 6, 5), r("living", l("Living and dining", "المعيشة والطعام"), "living", 16, 0, 12, 9, "living"), r("kitchen", l("Kitchen", "المطبخ"), "kitchen", 14, 9, 7, 9), r("pool", l("Terrace and pool", "التراس والمسبح"), "pool", 21, 9, 7, 9, "terrace")] },
      { id: "first", name: F, rooms: [r("bed2", l("Bedroom 2", "غرفة النوم 2"), "bed", 0, 0, 8, 9), r("bed3", l("Bedroom 3", "غرفة النوم 3"), "bed", 0, 9, 8, 9), r("family", l("Family room", "غرفة العائلة"), "study", 8, 0, 8, 6), r("void", l("Open to the hall", "مفتوح على القاعة"), "void", 8, 6, 6, 7, "hall"), r("primary", l("Principal suite", "الجناح الرئيسي"), "bed", 16, 0, 12, 9), r("bed4", l("Bedroom 4", "غرفة النوم 4"), "bed", 14, 9, 7, 9), r("bed5", l("Bedroom 5", "غرفة النوم 5"), "bed", 21, 9, 7, 9)] },
      { id: "roof", name: T, rooms: [r("roofdeck", l("Roof terrace", "تراس السطح"), "roof", 8, 0, 20, 11, "rise"), r("gym", l("Gym", "الصالة الرياضية"), "gym", 0, 0, 8, 9), r("bed6", l("Staff suite", "جناح العاملين"), "bed", 0, 9, 8, 9)] },
    ],
  },
};
export const NOTES: Record<Kind, L> = {
  court: l("Shade, water and a tree before you reach the door.", "ظل وماء وشجرة قبل أن تصل إلى الباب."),
  hall: l("Seven metres high, lit from the roof.", "بارتفاع سبعة أمتار وضوؤها من السقف."),
  living: l("Glass that slides away completely.", "زجاج ينزلق بالكامل."),
  kitchen: l("An island long enough for homework and dinner at once, and a second kitchen behind.", "جزيرة تتسع للواجبات والعشاء معاً، وخلفها مطبخ ثانٍ."),
  bed: l("With its own bathroom and a wall of cupboards.", "بحمامها الخاص وجدار من الخزائن."),
  study: l("The quiet one. The door is thicker than it needs to be.", "الغرفة الهادئة، وبابها أسمك مما يلزم."),
  pool: l("Fourteen metres of water, warm from March to November.", "أربعة عشر متراً من الماء، دافئة من مارس إلى نوفمبر."),
  void: l("No floor here on purpose. The light needs the room.", "لا أرضية هنا عن قصد. الضوء يحتاج المساحة."),
  roof: l("Sofas, a grill and the whole crescent below you.", "أرائك وشواية والهلال كله تحتك."),
  plant: l("Tanks and air handling, out of sight and out of hearing.", "الخزانات والتكييف، بعيداً عن العين والأذن."),
  majlis: l("Its own door, its own bathroom, and coffee within reach.", "بابه وحمامه الخاصان، والقهوة في متناول اليد."),
  gym: l("Faces east, for people who train before work.", "تواجه الشرق لمن يتمرن قبل العمل."),
};

/* the crescent: four streets around the lake, sixteen plots on each */
export type Plot = { code: string; type: VillaId; x: number; y: number; a: number; status: "available" | "reserved" | "sold" | "later"; aed: number; phase: number };
export const PLOTS: Plot[] = (() => {
  const n: Record<VillaId, number> = { courtyard: 0, lake: 0, ridge: 0 };
  const out: Plot[] = [];
  for (let s = 0; s < 4; s++)
    for (let i = 0; i < 16; i++) {
      const type: VillaId = s === 0 || (s === 1 && i >= 4 && i < 12) ? "lake" : s === 3 && i >= 2 && i < 14 ? "ridge" : "courtyard";
      n[type]++;
      const code = `${type === "lake" ? "L" : type === "ridge" ? "R" : "C"}-${String(n[type]).padStart(2, "0")}`;
      const t = Math.PI * (1.02 + (0.96 * (i + 0.5)) / 16), R = 168 + s * 62;
      const av = AVAILABILITY.find((a) => a.plot === code);
      out.push({ code, type, x: +(500 + Math.cos(t) * R * 1.12).toFixed(1), y: +(430 + Math.sin(t) * R).toFixed(1), a: +((t * 180) / Math.PI + 90).toFixed(1), status: av ? av.status : "later", aed: av?.aed ?? 0, phase: av?.phase ?? 3 });
    }
  return out;
})();
export const TX = {
  en: { lift: "Lift the roof off", hint: "Scroll to open the house. Tap a room to look inside.", tree: "Where it stands", lake: "The lake", later: "Later phase", pick: "Lit plots are for sale. Tap one for its price.", pay: "How you pay for it", ask: "Ask about this plot", none: "Nothing in this style is free right now.", ask2: "Ask to be told first", others: "The other two", from: "From", m2: "m²", all: "The community" },
  ar: { lift: "ارفع السقف", hint: "مرّر لتفتح البيت، واضغط على غرفة لترى داخلها.", tree: "أين تقف", lake: "البحيرة", later: "مرحلة لاحقة", pick: "القطع المضاءة معروضة للبيع. اضغط على واحدة لمعرفة سعرها.", pay: "كيف تدفع", ask: "استفسر عن هذه القطعة", none: "لا يوجد متاح من هذا الطراز الآن.", ask2: "أخبروني أولاً", others: "الفيلتان الأخريان", from: "ابتداءً من", m2: "م²", all: "المجتمع" },
};
