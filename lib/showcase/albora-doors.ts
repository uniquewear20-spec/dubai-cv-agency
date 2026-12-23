// ALBORA's front doors and the hill they stand on. Every home has its own door (colour, arch, studs), drawn from its
// place in the village, and the section of the hill gives the height you look from. The village is invented; the
// distance to the horizon is worked out from the height.
import { HOMES, type Home, type L } from "./albora";

const l = (en: string, ar: string): L => ({ en, ar });
export type Door = { paint: string; dark: string; arch: "round" | "horseshoe" | "pointed"; studs: number; tile: number };
const PAINT: [string, string][] = [["#2f5fa8", "#1f4484"], ["#3f7fb5", "#2a5f90"], ["#274b86", "#183364"], ["#5a93bd", "#3f7299"], ["#2c6f7d", "#1c4f5b"], ["#4a69a6", "#334e86"]];
export function door(h: Home): Door {
  const i = HOMES.indexOf(h);
  return { paint: PAINT[(i * 5 + h.row) % PAINT.length][0], dark: PAINT[(i * 5 + h.row) % PAINT.length][1], arch: (["horseshoe", "round", "pointed"] as const)[(i + h.row) % 3], studs: (i * 7 + h.row) % 4, tile: (i * 3 + h.row) % 4 };
}

/* the hill in section, in metres: floor level above the sea, height of the house, distance from the top lane */
export const HILL = [
  { level: 31, high: 6.8, at: 0 },
  { level: 24, high: 3.8, at: 34 },
  { level: 17, high: 3.8, at: 68 },
  { level: 10, high: 3.8, at: 102 },
];
export const TREES = { at: 132, top: 9.2 };
/** Eye height above the sea, from the roof terrace in the top row and the terrace in the others. */
export const eye = (row: number) => HILL[row].level + (row === 0 ? HILL[0].high : 0) + 1.6;
export const clear = (row: number) => Math.round((eye(row) - (row < 3 ? HILL[row + 1].level + HILL[row + 1].high : TREES.top)) * 10) / 10;
export const horizonKm = (row: number) => Math.round(3.57 * Math.sqrt(eye(row)));

export const STORY: Record<Home["kind"], L> = {
  roof: l("Two floors at the top of the village. The stairs go on past the bedrooms and come out on the roof, which is really the best room in the house.", "طابقان في أعلى القرية. يستمر الدرج بعد غرف النوم ليصل إلى السطح، وهو في الحقيقة أجمل غرف البيت."),
  terrace: l("One floor, one long room, and a terrace as deep as the room behind it. From April the pergola gives shade; by June you can no longer see the wood.", "طابق واحد وغرفة طويلة وشرفة بعمق الغرفة خلفها. من أبريل تمنح العريشة ظلاً، وفي يونيو لا يعود الخشب ظاهراً."),
  garden: l("A gate, a path of six steps, a lemon tree, and then the door. The garden wall is high enough for breakfast in a dressing gown.", "بوابة وممر من ست خطوات وشجرة ليمون ثم الباب. وسور الحديقة عالٍ بما يكفي لفطور بثوب البيت."),
};
export const TX = {
  en: { knock: "Open the door", steps: "Keep scrolling and walk in", plan: "The plan", hill: "What you look over", over: (km: number, m: number, what: string) => `From your ${what} you clear the next roofs by ${m} metres, and the sea begins behind them. The horizon is ${km} km out.`, overTrees: (km: number, m: number) => `From your garden terrace you look over the olive trees by ${m} metres to the pool, and past it the sea. The horizon is ${km} km out.`, roofT: "roof terrace", terr: "terrace", you: "You", pool: "Pool garden", sea: "The Alboran Sea", lane: (r: string) => `Row ${r}, door by door`, wait: "Ask about the waiting list", number: "Door" },
  ar: { knock: "افتح الباب", steps: "واصل التمرير وادخل", plan: "المخطط", hill: "ما الذي تطل عليه", over: (km: number, m: number, what: string) => `من ${what} ترتفع عن الأسطح التالية بـ${m} متر، والبحر يبدأ خلفها. ويبعد الأفق ${km} كم.`, overTrees: (km: number, m: number) => `من شرفة حديقتك تطل فوق أشجار الزيتون بـ${m} متر على المسبح، وبعده البحر. ويبعد الأفق ${km} كم.`, roofT: "سطحك", terr: "شرفتك", you: "أنت", pool: "حديقة المسبح", sea: "بحر البوران", lane: (r: string) => `الصف ${r}، باباً باباً`, wait: "اسأل عن قائمة الانتظار", number: "الباب" },
};
