// ZILL: each project cut in half and followed through a day. The sun is the real one for the place and the season. The
// inside of the wall is worked out with the textbook formula for heat crossing a solid wall. Typical days, rounded.

import { sun, type L } from "./zill";

export type SectionData = {
  slug: string; start: number; lat: number; axis: number; wall: { m: number; a: number; name: L };
  july: [number, number]; january: [number, number];
  day: Record<"dawn" | "noon" | "dusk" | "night", L>; look: L; made: number[]; like: { kind: string; place: string; size: number; priorities: string[] };
};
/** axis is the compass bearing of the drawing's right-hand side; a is how fast heat moves through the wall (m² per second). */
export const SECTIONS: SectionData[] = [
  { slug: "courtyard-house", start: 12, lat: 25.2, axis: 90, wall: { m: 0.6, a: 6e-7, name: { en: "60 cm of rammed earth", ar: "60 سم من التراب المدكوك" } }, july: [31, 41], january: [14, 24],
    day: { dawn: { en: "The courtyard is still full of night air. The tall east wing keeps the sun off it.", ar: "ما زال الفناء ممتلئاً بهواء الليل، والجناح الشرقي العالي يحجب الشمس عنه." }, noon: { en: "Only around midday does the sun reach the pool. The tree is planted where it lands.", ar: "لا تصل الشمس إلى البركة إلا قرابة الظهر. والشجرة مزروعة حيث تسقط." }, dusk: { en: "The terracotta screen takes the low sun, so the west wall never sees it.", ar: "يستقبل حاجز الطين الشمس المنخفضة، فلا يراها الجدار الغربي." }, night: { en: "The house opens. Warm air climbs out of the courtyard and cool air slides down the tower.", ar: "ينفتح البيت. يصعد الهواء الدافئ من الفناء وينزل الهواء البارد عبر البرج." } },
    look: { en: "Cut from west to east, looking north", ar: "مقطع من الغرب إلى الشرق، باتجاه الشمال" }, made: [0, 1, 2], like: { kind: "house", place: "uae-coast", size: 640, priorities: ["shade", "privacy", "air"] } },
  { slug: "mountain-guesthouse", start: 17.25, lat: 24.8, axis: 135, wall: { m: 0.45, a: 1.1e-6, name: { en: "45 cm of stone from the site", ar: "45 سم من حجر الموقع" } }, july: [28, 39], january: [12, 22],
    day: { dawn: { en: "The mountain holds the sun back. Breakfast is on the terrace.", ar: "يؤخّر الجبل الشمس، والفطور على الشرفة." }, noon: { en: "High sun lands on the roof and the rock, not in the room.", ar: "تقع الشمس العالية على السقف والصخر لا في الغرفة." }, dusk: { en: "The last light comes up the wadi and in through the door. We let it.", ar: "يصعد آخر ضوء من الوادي ويدخل من الباب. وندعه يدخل." }, night: { en: "Cold air rolls down the slope, over the terrace and through the room.", ar: "ينحدر الهواء البارد من السفح فوق الشرفة وعبر الغرفة." } },
    look: { en: "Cut through one room, the riverbed on the left", ar: "مقطع عبر غرفة واحدة، ومجرى الوادي إلى اليسار" }, made: [1, 3], like: { kind: "hospitality", place: "uae-desert", size: 410, priorities: ["air", "local", "shade"] } },
  { slug: "earth-villa", start: 12, lat: 30.4, axis: 180, wall: { m: 0.5, a: 6e-7, name: { en: "50 cm of rammed earth", ar: "50 سم من التراب المدكوك" } }, july: [19, 27], january: [8, 21],
    day: { dawn: { en: "Fog from the ocean. The doors stay open.", ar: "ضباب من المحيط. تبقى الأبواب مفتوحة." }, noon: { en: "In July three metres of roof are enough: the sun stops on the terrace. In January it comes in and warms the floor.", ar: "في يوليو تكفي ثلاثة أمتار من السقف فتتوقف الشمس عند الشرفة. وفي يناير تدخل وتدفئ الأرضية." }, dusk: { en: "The wall begins to give back this morning.", ar: "يبدأ الجدار بإعادة حرارة الصباح." }, night: { en: "Thick walls, small openings to the north. Nobody needs a heater until December.", ar: "جدران سميكة وفتحات صغيرة إلى الشمال. لا يحتاج أحد إلى مدفأة قبل ديسمبر." } },
    look: { en: "Cut from north to south, looking at the ocean", ar: "مقطع من الشمال إلى الجنوب، باتجاه المحيط" }, made: [0, 3], like: { kind: "house", place: "morocco", size: 380, priorities: ["local", "energy", "shade"] } },
  { slug: "arcade-cafe", start: 16.5, lat: 25.2, axis: 270, wall: { m: 0.3, a: 7e-7, name: { en: "30 cm of block and lime", ar: "30 سم من الطوب والجير" } }, july: [31, 41], january: [14, 24],
    day: { dawn: { en: "The street is on the far side of the building from the sun. Every table is free and in shade.", ar: "الشارع في الجهة البعيدة عن الشمس. كل الطاولات فارغة وفي الظل." }, noon: { en: "Four metres deep, so the sun gets as far as the first row and no further.", ar: "بعمق أربعة أمتار، فلا تتجاوز الشمس الصف الأول." }, dusk: { en: "Now it comes in low. The timber screen turns it into stripes, and people move to sit in them.", ar: "الآن تدخل منخفضة. يحوّلها الحاجز الخشبي إلى خطوط، وينتقل الناس للجلوس فيها." }, night: { en: "The shutters fold away and the café and the street are one room.", ar: "تُطوى المصاريع ويصبح المقهى والشارع غرفة واحدة." } },
    look: { en: "Cut across the arcade, the street on the right", ar: "مقطع عبر الرواق، والشارع إلى اليمين" }, made: [1, 3], like: { kind: "interior", place: "uae-coast", size: 220, priorities: ["shade", "air"] } },
  { slug: "desert-pavilion", start: 10.5, lat: 24.8, axis: 180, wall: { m: 0.35, a: 9e-7, name: { en: "35 cm of sand concrete", ar: "35 سم من خرسانة الرمل" } }, july: [29, 43], january: [11, 24],
    day: { dawn: { en: "The ring is empty and cold enough for a coat.", ar: "الحلقة فارغة وباردة بما يكفي لمعطف." }, noon: { en: "One disc of light crosses the floor. Sit anywhere else.", ar: "قرص واحد من الضوء يعبر الأرضية. اجلس في أي مكان آخر." }, dusk: { en: "The disc climbs the wall and goes out.", ar: "يصعد القرص الجدار ثم ينطفئ." }, night: { en: "Lie back on the bench. The opening shows a piece of the sky and nothing else.", ar: "استلقِ على المقعد. تُريك الفتحة قطعة من السماء، ولا شيء غيرها." } },
    look: { en: "Cut through the middle, looking west", ar: "مقطع عبر المنتصف، باتجاه الغرب" }, made: [1, 2], like: { kind: "pavilion", place: "uae-desert", size: 90, priorities: ["shade", "local"] } },
];

export const DOY = { july: 196, january: 15 } as const;
export type Season = keyof typeof DOY;

/** The air outside, and the inside face of the wall, at an hour of a typical day. */
export function heat(s: SectionData, season: Season, h: number) {
  const [lo, hi] = s[season], mean = (lo + hi) / 2, amp = (hi - lo) / 2, P = 86400, k = Math.sqrt(Math.PI / (s.wall.a * P));
  const keep = Math.exp(-s.wall.m * k), late = ((s.wall.m / 2) * Math.sqrt(P / (Math.PI * s.wall.a))) / 3600;
  return { out: mean + amp * Math.cos(((h - 15) / 24) * 2 * Math.PI), wall: mean + amp * keep * Math.cos(((h - 15 - late) / 24) * 2 * Math.PI), late, lo, hi };
}
/** The sun in the plane of the drawing: how far light moves sideways for each metre it falls. */
export function ray(s: SectionData, season: Season, h: number) {
  const p = sun(DOY[season], h, s.lat); if (p.alt <= 0.6) return { up: false as const, alt: p.alt, az: p.az, dx: 0, prof: 0, side: 0 };
  const a = (p.alt * Math.PI) / 180, side = Math.cos(((p.az - s.axis) * Math.PI) / 180), dx = -(Math.cos(a) * side) / Math.sin(a);
  return { up: true as const, alt: p.alt, az: p.az, dx, prof: Math.atan2(1, Math.abs(dx)) * (180 / Math.PI), side };
}
