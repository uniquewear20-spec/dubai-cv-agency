// ORIEL 88's floor plates: how the homes share a floor and how each one is laid out. The tower is invented. The buying
// costs are the usual ones in Dubai in 2026: 4% to the Dubai Land Department, its AED 580 admin fee, the trustee
// office's AED 4,000 and a 2% agent's fee, both plus 5% VAT.
import { COLLECTIONS, unitsOn, type CollectionId, type L, type Unit } from "./oriel";

const l = (en: string, ar: string): L => ({ en, ar });
export const PLATE = 44, CORE = 16;
type R = [number, number, number, number];
export type Kind = "living" | "dining" | "kitchen" | "bed" | "bath" | "study" | "hall" | "pool" | "dress";
export type Room = { kind: Kind; name: L; r: R };
const N: Record<string, L> = {
  living: l("Living room", "غرفة المعيشة"), dining: l("Dining", "الطعام"), kitchen: l("Kitchen", "المطبخ"), bed1: l("Principal bedroom", "غرفة النوم الرئيسية"), bed2: l("Bedroom 2", "غرفة النوم 2"), bed3: l("Bedroom 3", "غرفة النوم 3"), bed4: l("Bedroom 4", "غرفة النوم 4"),
  bath1: l("Bathroom", "الحمام"), bath2: l("Bathroom 2", "الحمام 2"), study: l("Study", "المكتب"), family: l("Family room", "غرفة العائلة"), hall: l("Hall", "الردهة"), pool: l("Pool terrace", "شرفة المسبح"), dress: l("Dressing room", "غرفة الملابس"),
};
const rm = (k: string, kind: Kind, r: R): Room => ({ kind, name: N[k], r });
// drawn from one corner of the plate, then turned into place; the lift core sits in the middle
const QUARTER1 = [rm("living", "living", [0, 0, 13, 10]), rm("kitchen", "kitchen", [0, 10, 8, 6]), rm("bed1", "bed", [13, 0, 9, 10]), rm("bath1", "bath", [16, 10, 6, 6]), rm("study", "study", [0, 16, 8, 6]), rm("hall", "hall", [8, 10, 8, 12])];
const QUARTER2 = [rm("living", "living", [0, 0, 13, 9]), rm("kitchen", "kitchen", [0, 9, 8, 6]), rm("bed1", "bed", [13, 0, 9, 9]), rm("bath1", "bath", [16, 9, 6, 7]), rm("bed2", "bed", [0, 15, 9, 7]), rm("bath2", "bath", [9, 16, 7, 6]), rm("hall", "hall", [8, 9, 8, 7])];
const half = (four: boolean) => [rm("living", "living", [0, 0, 15, 12]), rm("dining", "dining", [15, 0, 8, 10]), rm("kitchen", "kitchen", [15, 10, 8, 6]), rm("bed2", "bed", [23, 0, 10, 9]), rm("bath2", "bath", [23, 9, 10, 7]), rm("bed1", "bed", [33, 0, 11, 11]), rm("bath1", "bath", [33, 11, 11, 5]), rm("bed3", "bed", [34, 16, 10, 6]), rm(four ? "bed4" : "family", four ? "bed" : "study", [0, 12, 9, 10]), rm("hall", "hall", [9, 12, 6, 10])];
const WHOLE = [rm("living", "living", [0, 0, 27, 14]), rm("dining", "dining", [27, 0, 17, 14]), rm("kitchen", "kitchen", [28, 14, 16, 9]), rm("study", "study", [28, 23, 16, 8]), rm("pool", "pool", [0, 14, 16, 16]), rm("bed1", "bed", [0, 30, 16, 14]), rm("bath1", "bath", [16, 28, 8, 7]), rm("dress", "dress", [16, 35, 8, 9]), rm("bed2", "bed", [24, 31, 10, 13]), rm("bed3", "bed", [34, 31, 10, 13])];

const turn = (r: R, flipX: boolean, flipY: boolean): R => [flipX ? PLATE - r[0] - r[2] : r[0], flipY ? PLATE - r[1] - r[3] : r[1], r[2], r[3]];
export type Home = Unit & { rooms: Room[]; two: boolean };
/** The homes of a floor in their places on the plate. */
export function plate(f: number): Home[] {
  const units = unitsOn(f), n = units.length;
  return units.map((u, i) => {
    const two = u.beds >= 4 && n === 1;
    const rooms = n === 1 ? WHOLE : n === 2 ? half(u.beds === 4) : n === 3 && i === 1 ? half(false) : u.beds === 1 ? QUARTER1 : QUARTER2;
    const fx = n === 4 ? i === 1 || i === 2 : n === 3 ? i === 2 : false;
    const fy = n === 4 ? i >= 2 : n === 3 ? i === 1 : n === 2 ? i === 1 : false;
    return { ...u, two, rooms: rooms.map((x) => ({ ...x, r: turn(x.r, fx, fy) })) };
  });
}
/** Each room's share of the home. Homes on two levels have half of theirs upstairs. */
export function sizes(h: Home) {
  const all = h.rooms.reduce((a, x) => a + x.r[2] * x.r[3], 0);
  return h.rooms.map((x) => ({ ...x, sqft: Math.round(((x.r[2] * x.r[3]) / all) * h.sqft * (h.two ? 0.5 : 1) / 5) * 5 }));
}
export function costs(price: number) {
  const dld = price * 0.04, admin = 580, trustee = 4200, agent = price * 0.02 * 1.05;
  return { dld, admin, trustee, agent, all: price + dld + admin + trustee + agent };
}
export const KEEP = 24; // AED a square foot a year, invented for the concept
export const cheapest = (id: CollectionId) => {
  const c = COLLECTIONS.find((x) => x.id === id)!;
  let best: Unit | null = null;
  for (let f = c.from; f <= c.to; f++) for (const u of unitsOn(f)) if (u.status === "available" && (!best || u.price < best.price)) best = u;
  return best;
};
export const free = (id: CollectionId) => {
  const c = COLLECTIONS.find((x) => x.id === id)!;
  const s = new Set<string>();
  for (let f = c.from; f <= c.to; f++) for (const u of unitsOn(f)) if (u.status === "available") s.add(`${u.floor}${u.code}`);
  return s.size;
};
export const STORY: Record<CollectionId, L> = {
  canal: l("You hear the water taxis and the birds before you hear the road. The trees on the boardwalk come up to the lowest balconies.", "تسمع قوارب الأجرة والطيور قبل أن تسمع الطريق. وتصل أشجار الممشى إلى أدنى الشرفات."),
  city: l("You are level with the offices across the canal. At seven in the evening their lights go out and yours come on.", "أنت على مستوى المكاتب عبر القناة. في السابعة مساءً تنطفئ أضواؤها وتضيء أضواؤك."),
  horizon: l("The towers end and the view goes on: the sea on one side, the desert on the other.", "تنتهي الأبراج ويستمر المنظر: البحر من جهة والصحراء من الأخرى."),
  sky: l("One home on each floor and its own pool. The lift opens into your hall.", "منزل واحد في كل طابق ومسبحه الخاص. ويفتح المصعد على ردهتك."),
  crown: l("There is one. It takes the top two floors, and the curve of the roof is its ceiling.", "واحد فقط. يشغل الطابقين الأخيرين، وانحناءة السقف هي سقفه."),
};
export const TX = {
  en: {
    floors: (a: number, b: number) => (a === b ? `Floor ${a}` : `Floors ${a} to ${b}`), from: "From", left: (n: number) => (n === 1 ? "1 home available" : `${n} homes available`), size: "Size",
    lift: "Take the lift", plate: "Tap a home on the floor to open its plan.", up: (m: number, km: number) => `${m} metres up. The horizon is ${km} km away.`, core: "Lifts", north: "N",
    home: (c: string) => (c === "PH" ? "The penthouse" : `Home ${c}`), rooms: "Rooms", upstairs: "Upstairs: the other bedrooms, a family room and a second terrace.", buy: "What it takes to buy it", price: "Price", dld: "Dubai Land Department, 4%", admin: "Title deed and admin", trustee: "Trustee office, with VAT", agent: "Agent, 2% and VAT", day: "On the day you sign", keep: (a: string) => `Then about ${a} a year in service charge.`, note: "The tower and its prices are invented. The fees are the usual ones in Dubai in 2026.",
    ask: "Arrange a viewing", wait: "Join the waiting list", inside: "Inside", others: "Up and down the tower",
  },
  ar: {
    floors: (a: number, b: number) => (a === b ? `الطابق ${a}` : `الطوابق من ${a} إلى ${b}`), from: "ابتداءً من", left: (n: number) => `المنازل المتاحة: ${n}`, size: "المساحة",
    lift: "اصعد بالمصعد", plate: "اضغط على منزل في الطابق لعرض مخططه.", up: (m: number, km: number) => `على ارتفاع ${m} متراً. ويبعد الأفق ${km} كم.`, core: "المصاعد", north: "ش",
    home: (c: string) => (c === "PH" ? "البنتهاوس" : `المنزل ${c}`), rooms: "الغرف", upstairs: "في الطابق العلوي: بقية غرف النوم وغرفة عائلة وشرفة ثانية.", buy: "تكلفة الشراء كاملة", price: "السعر", dld: "دائرة الأراضي والأملاك، 4٪", admin: "سند الملكية والرسوم الإدارية", trustee: "مكتب أمين التسجيل مع الضريبة", agent: "الوسيط، 2٪ مع الضريبة", day: "يوم التوقيع", keep: (a: string) => `ثم نحو ${a} سنوياً رسوم خدمات.`, note: "البرج وأسعاره من الخيال. أما الرسوم فهي المعتادة في دبي عام 2026.",
    ask: "رتّب معاينة", wait: "انضم إلى قائمة الانتظار", inside: "في الداخل", others: "صعوداً ونزولاً في البرج",
  },
};
