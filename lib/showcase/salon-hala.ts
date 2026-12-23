// SALON HALA: a fictional hair salon in Jumeirah. A concept website by Zenith Dubai. The stylists,
// prices, diary and products are invented. The booking diary is generated from the date, so it looks
// lived in without a server: the same day always shows the same free times. Nothing is booked.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  portrait: hf("hf_20261129_193442_1b07420d-05b7-4b4b-9eff-e4fba871e51f"),
  still: hf("hf_20261129_182630_2ee23e13-6507-4568-b45a-bf422ab1f6d0"),
  oil: hf("hf_20261129_183425_a4b2dc49-60b6-47b3-b489-e6d6cce3f481"),
  ingredients: hf("hf_20261129_184131_4b8d12d0-b39b-47b0-be36-537149a72322"),
  floor: hf("hf_20261129_184145_721a6ad2-bc15-4875-a170-fae8a5c6056c"),
  room: hf("hf_20261129_200710_d3894e6d-fe85-4d61-a462-b89cf907e0f5"),
  gift: hf("hf_20261129_200531_79eeaad7-df2f-4abd-8041-8d0fd506ca3b"),
};
const PACK = crop("hf_20261129_183439_9925f607-0e71-4b25-a72f-a11c0f20231b", 2048, 2048, [[0, 0, 1005, 1004], [1044, 0, 1004, 1004], [0, 1043, 1005, 1005], [1044, 1043, 1004, 1005]]);
export const TEXTURES = crop("hf_20261129_193425_0dbeb8a1-9682-466f-bf79-f3fbb610feb6", 2048, 2048, [[25, 25, 984, 982], [1039, 26, 984, 981], [25, 1038, 984, 983], [1038, 1038, 985, 983]]);
const HANDS = crop("hf_20261129_194317_18f9a63c-c4eb-4ed3-8c97-0475ab3c8e15", 1760, 2352, [[0, 0, 871, 1166], [893, 0, 867, 1166], [0, 1189, 871, 1163], [893, 1189, 867, 1163]]);

export const LENGTHS = [
  { id: 0, name: "Short", note: "Above the chin" },
  { id: 1, name: "To the shoulder", note: "Chin to shoulder" },
  { id: 2, name: "Below the shoulder", note: "To the shoulder blades" },
  { id: 3, name: "Very long", note: "Mid-back and longer" },
] as const;

export type ServiceId = "cut" | "blow" | "colour" | "braid" | "scalp" | "gloss";
export type Service = { id: ServiceId; name: string; line: string; img: string; alt: string; mins: number[]; aed: number[] };
/** Minutes and prices by length (short, shoulder, below the shoulder, very long), for a stylist. */
export const SERVICES: Service[] = [
  { id: "cut", name: "Cut and blow-dry", line: "A consultation, a wash with a scalp massage, the cut, and a blow-dry that shows you how to do it at home.", img: TEXTURES[0], alt: "Close-up of glossy dark hair", mins: [60, 75, 90, 105], aed: [280, 320, 380, 440] },
  { id: "blow", name: "Blow-dry", line: "Smooth, bouncy or loose waves, with a heat shield first. It lasts three days if you sleep on silk.", img: HANDS[0], alt: "Hands blow-drying long blonde hair with a round brush", mins: [45, 45, 60, 75], aed: [160, 180, 220, 260] },
  { id: "colour", name: "Colour", line: "Roots, all-over colour or balayage painted by hand. A strand test 48 hours before your first visit.", img: HANDS[1], alt: "Hands painting colour onto hair in foils", mins: [90, 105, 120, 150], aed: [380, 440, 520, 640] },
  { id: "braid", name: "Braids", line: "From one French braid to a full head of cornrows, with oil worked through to the ends.", img: HANDS[2], alt: "Hands braiding long hair into a French braid", mins: [45, 60, 90, 120], aed: [180, 220, 300, 380] },
  { id: "scalp", name: "Scalp ritual", line: "Exfoliation, a steam mask and a twenty-minute massage. The same price at any length.", img: HANDS[3], alt: "A dropper of oil applied along a parting in dark hair", mins: [60, 60, 60, 60], aed: [320, 320, 320, 320] },
  { id: "gloss", name: "Gloss and treatment", line: "A clear or tinted gloss sealed over a bond treatment, for shine that lasts six weeks.", img: TEXTURES[2], alt: "Drops of golden oil on glass", mins: [45, 60, 60, 75], aed: [240, 280, 320, 360] },
];

export const LEVELS = { stylist: { name: "Stylist", x: 1 }, senior: { name: "Senior stylist", x: 1.2 }, director: { name: "Creative director", x: 1.5 } } as const;
export type Level = keyof typeof LEVELS;
export type Stylist = { id: string; name: string; level: Level; does: ServiceId[]; days: number[]; line: string };
/** Days are 0 for Sunday to 6 for Saturday. */
export const STYLISTS: Stylist[] = [
  { id: "hala", name: "Hala", level: "director", does: ["cut", "colour", "gloss"], days: [1, 2, 3, 4], line: "Opened the salon. Precision cuts, and colour that grows out softly." },
  { id: "rim", name: "Rim", level: "senior", does: ["cut", "blow", "gloss"], days: [1, 2, 3, 4, 5], line: "Bobs, fringes and the blow-dry clients book a week ahead." },
  { id: "noura", name: "Noura", level: "senior", does: ["colour", "gloss", "scalp"], days: [2, 3, 4, 5, 6], line: "Colourist. Balayage on dark hair, and grey blending." },
  { id: "ines", name: "Inès", level: "stylist", does: ["braid", "blow", "cut"], days: [0, 3, 4, 5, 6], line: "Braids, curls and long hair that should stay long." },
  { id: "mei", name: "Mei", level: "stylist", does: ["blow", "scalp", "braid"], days: [0, 1, 2, 5, 6], line: "Scalp rituals and the smoothest blow-dry in the room." },
];

export const OPEN = 10 * 60;
export const CLOSE = 21 * 60;
export const STEP = 30;

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Half-hour slots already taken in a stylist's diary on a day ("2026-12-11"), from a seed. */
export function taken(stylist: string, day: string) {
  const r = rng(hash(`${stylist}|${day}`));
  const slots = (CLOSE - OPEN) / STEP;
  const busy = new Set<number>();
  const n = 3 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) {
    const start = Math.floor(r() * slots);
    const len = 2 + Math.floor(r() * 4);
    for (let k = start; k < Math.min(slots, start + len); k++) busy.add(k);
  }
  return busy;
}

/** Start times (minutes from midnight) when a stylist can fit a service of `mins` on a day. */
export function freeStarts(stylist: Stylist, day: string, weekday: number, mins: number, after = 0) {
  if (!stylist.days.includes(weekday)) return [];
  const busy = taken(stylist.id, day);
  const out: number[] = [];
  for (let t = OPEN; t + mins <= CLOSE; t += STEP) {
    if (t < after) continue;
    let ok = true;
    for (let m = t; m < t + mins; m += STEP) if (busy.has((m - OPEN) / STEP)) ok = false;
    if (ok) out.push(t);
  }
  return out;
}

export const priceFor = (s: Service, len: number, level: Level) => Math.round((s.aed[len] * LEVELS[level].x) / 5) * 5;
export const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export type Product = { id: string; name: string; line: string; img: string; alt: string; sizes: { label: string; aed: number }[] };
export const PRODUCTS: Product[] = [
  { id: "shampoo", name: "Camellia shampoo", line: "A low-lather wash with camellia oil, gentle enough for every day.", img: PACK[0], alt: "A white shampoo bottle with a bronze band", sizes: [{ label: "250 ml", aed: 145 }, { label: "1 litre", aed: 390 }] },
  { id: "conditioner", name: "Camellia conditioner", line: "Detangles without weighing fine hair down.", img: PACK[1], alt: "A black conditioner bottle with a bronze band", sizes: [{ label: "250 ml", aed: 155 }, { label: "1 litre", aed: 410 }] },
  { id: "mask", name: "Argan mask", line: "Ten minutes once a week, on lengths and ends only.", img: PACK[2], alt: "A white jar of hair mask with a black lid", sizes: [{ label: "200 ml", aed: 210 }] },
  { id: "shield", name: "Heat shield", line: "Mist before the dryer or the tongs. Protects up to 230°C.", img: PACK[3], alt: "A black spray bottle with a bronze band", sizes: [{ label: "150 ml", aed: 135 }] },
  { id: "oil", name: "Argan and camellia oil", line: "Two drops warmed in your palms, through the ends.", img: IMG.oil, alt: "A pump bottle of golden hair oil standing in shallow water with camellia flowers", sizes: [{ label: "50 ml", aed: 240 }, { label: "100 ml", aed: 420 }] },
];

export const FAQ = [
  { q: "Is SALON HALA a real salon?", a: "No. SALON HALA is a concept website designed by Zenith Dubai to show what a salon's site can do. The stylists, prices, diary and products are invented, and the photographs are AI-generated. Requests sent from this page go to Zenith Dubai, not to a salon." },
  { q: "Do I pay a deposit?", a: "Colour and appointments over two hours would hold your chair with a 20 percent deposit, taken off the bill on the day. In this concept nothing is charged." },
  { q: "What if I need to cancel?", a: "Change or cancel up to 24 hours before at no cost. Inside 24 hours, half the deposit is kept." },
  { q: "Why a strand test before colour?", a: "Hair dye can cause allergic reactions, so a small amount is tested on the skin and on a strand of hair 48 hours before your first colour appointment." },
  { q: "Can I bring my children?", a: "Children from six are welcome for cuts and braids with Inès or Mei, with a parent in the room." },
];
