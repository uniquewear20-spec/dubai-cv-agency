// MEWS 22: a fictional cream mews house for sale on a cobbled lane in Mayfair, London. A concept
// website by Zenith Dubai. The house, rooms, price and particulars are invented. The stamp duty
// calculator uses the real rates for England in force from 1 April 2025.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261129_151832_ceeec9db-15b3-4806-8c45-4ac5285a6089"),
  door: hf("hf_20261129_151953_9dd22015-76d0-4c0e-bdb5-7bdde3de61d5"),
  drawing: hf("hf_20261129_152622_1c53d05c-f429-47a3-8f70-bb5cae264fd4"),
  kitchen: hf("hf_20261129_153841_71fdf187-67e0-4bb6-8d91-48c2f9317d81"),
  lane: hf("hf_20261129_153303_c5b87782-4f15-43ba-a85c-fc0d3ba43351"),
  walk: hf("hf_20261129_153930_dc2acac2-61b1-451b-b8e7-e77e2ea43d5e"),
  rain: hf("hf_20261129_155416_207640fa-6c47-4cd9-bcd1-11329b831862"),
};
const ROOMS_GRID = crop("hf_20261129_153223_d5ef9baf-ba76-40a4-afbf-1075385bcdcc", 2720, 1536, [[0, 0, 1350, 758], [1370, 0, 1350, 758], [0, 778, 1350, 758], [1370, 778, 1350, 758]]);
export const MATERIALS = crop("hf_20261129_154546_0469b713-0ba2-4960-8e8e-985c383a1744", 2048, 2048, [[0, 0, 1014, 1014], [1034, 0, 1014, 1014], [0, 1035, 1014, 1013], [1034, 1034, 1014, 1014]]);
export const NEARBY_IMG = crop("hf_20261129_154607_4feec3e8-a612-4c4e-adc9-0612a4b42516", 1760, 2352, [[0, 0, 874, 1170], [887, 0, 873, 1170], [0, 1183, 874, 1169], [887, 1183, 873, 1169]]);

export type Room = { id: string; name: string; floor: "Ground floor" | "First floor" | "Outside"; size: string; line: string; img: string; alt: string };
export const ROOMS: Room[] = [
  { id: "drawing", name: "Drawing room", floor: "Ground floor", size: "5.8 × 4.2 m (19′0″ × 13′9″)", line: "Where the carriages were kept. The old doors fold back, so on a dry evening the room opens straight onto the cobbles.", img: IMG.drawing, alt: "The drawing room seen through the open carriage doors from the cobbled lane" },
  { id: "kitchen", name: "Kitchen", floor: "Ground floor", size: "4.1 × 3.6 m (13′5″ × 11′10″)", line: "Green painted cabinets, a marble island and a glass door to the courtyard; the front door is in view, so you see who knocks.", img: IMG.kitchen, alt: "A kitchen with green cabinets and a marble island, the black front door open to the lane" },
  { id: "courtyard", name: "Courtyard", floor: "Outside", size: "4.0 × 3.2 m (13′1″ × 10′6″)", line: "Ferns, climbing roses and room for a bistro table, walled on three sides.", img: ROOMS_GRID[3], alt: "A small courtyard garden with ferns, a bistro table and climbing roses" },
  { id: "bedroom", name: "Principal bedroom", floor: "First floor", size: "4.6 × 4.0 m (15′1″ × 13′1″)", line: "A linen headboard and the wisteria at the window in May.", img: ROOMS_GRID[0], alt: "A bedroom with a linen headboard and wisteria at the window" },
  { id: "bath", name: "Bathroom", floor: "First floor", size: "3.2 × 2.6 m (10′6″ × 8′6″)", line: "Marble on every surface and a freestanding bath under the skylight.", img: ROOMS_GRID[1], alt: "A marble bathroom with a freestanding bath" },
  { id: "study", name: "Study or second bedroom", floor: "First floor", size: "3.4 × 2.9 m (11′2″ × 9′6″)", line: "Built-in bookshelves on two walls and a desk under the window onto the lane.", img: ROOMS_GRID[2], alt: "A small study with built-in bookshelves and a desk" },
];

export const FACTS = [
  { k: "Guide price", v: "£4,250,000" },
  { k: "Bedrooms", v: "2" },
  { k: "Bathrooms", v: "1, plus cloakroom" },
  { k: "Size", v: "1,262 sq ft (117 m²)" },
  { k: "Tenure", v: "Freehold" },
];

export const PARTICULARS = [
  { k: "Tenure", v: "Freehold, with a share of the mews management company" },
  { k: "Mews charge", v: "£1,400 a year for the cobbles, lighting and planting" },
  { k: "Council tax", v: "Band H, City of Westminster" },
  { k: "Energy rating", v: "D, with secondary glazing throughout" },
  { k: "Parking", v: "Residents' permit, Westminster zone" },
  { k: "Heating", v: "Gas boiler, underfloor heating in the kitchen and bathroom" },
  { k: "Listed", v: "No. In a conservation area" },
];

export const NEARBY = [
  { t: "Hyde Park", d: "Six minutes on foot, through the gate at the end of the street.", img: NEARBY_IMG[0], alt: "A path through a royal park under old trees" },
  { t: "The florist", d: "On the corner, open from seven.", img: NEARBY_IMG[1], alt: "A florist's shopfront overflowing with flowers" },
  { t: "The galleries", d: "Eight minutes to the gallery streets of Mayfair.", img: NEARBY_IMG[2], alt: "An art gallery window with paintings on display" },
  { t: "Breakfast", d: "A corner café under a striped awning, two doors down.", img: NEARBY_IMG[3], alt: "A corner café with a striped awning and outdoor tables" },
];
export const STATIONS = [
  { t: "Bond Street (Elizabeth line)", m: 7 },
  { t: "Green Park", m: 9 },
  { t: "Marble Arch", m: 10 },
];

export const MATERIAL_TEXT = [
  { t: "Gloss black and brass", d: "The front door, repainted every spring." },
  { t: "Granite setts", d: "The original cobbles, relaid in 2019." },
  { t: "Wisteria", d: "Planted in the 1950s, in flower from late April." },
  { t: "Plaster", d: "The ceiling cornice, restored by hand." },
];

/** Stamp Duty Land Tax for residential property in England, rates in force from 1 April 2025. */
export const SDLT_BANDS: [number, number][] = [
  [125000, 0],
  [250000, 0.02],
  [925000, 0.05],
  [1500000, 0.1],
  [Infinity, 0.12],
];
export function stampDuty(price: number, additional: boolean, nonResident: boolean) {
  const extra = (additional ? 0.05 : 0) + (nonResident ? 0.02 : 0);
  let last = 0;
  const rows: { from: number; to: number; rate: number; tax: number }[] = [];
  for (const [top, rate] of SDLT_BANDS) {
    if (price <= last) break;
    const slice = Math.min(price, top) - last;
    const r = rate + extra;
    rows.push({ from: last, to: Math.min(price, top), rate: r, tax: slice * r });
    last = top;
  }
  const total = rows.reduce((a, b) => a + b.tax, 0);
  return { rows, total, effective: price > 0 ? total / price : 0 };
}

export const FAQ = [
  { q: "Is Mews 22 a real house for sale?", a: "No. Mews 22 is a concept website designed and built by Zenith Dubai. The house, its rooms, price and particulars are invented and the photographs are AI-generated. The stamp duty calculator uses the real rates for England, but it is only a guide." },
  { q: "What is a mews house?", a: "A small house built behind the grand terraces of London for horses, carriages and the grooms who looked after them. Most were turned into homes in the last century." },
  { q: "Can the carriage doors really open?", a: "Yes. They fold back on new hinges with draught seals, and lock with the same key as the front door." },
  { q: "Is there anywhere to park?", a: "Residents can apply for a Westminster permit. Cars can stop on the cobbles to load, not to park." },
  { q: "Can I see it at the weekend?", a: "Viewings are on weekdays from 10:00 to 18:00, and on Saturday mornings by arrangement." },
];

export const NAV = [
  { id: "inside", label: "Step inside" },
  { id: "plans", label: "Plans" },
  { id: "mayfair", label: "Mayfair" },
  { id: "costs", label: "Costs" },
  { id: "viewing", label: "Viewing" },
] as const;

export const gbp = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;
