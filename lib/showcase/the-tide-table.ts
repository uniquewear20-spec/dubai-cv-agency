// THE TIDE TABLE: a fictional seafood restaurant at the end of a pier in Umm Suqeim fishing harbour.
// A concept website by Zenith Dubai. The restaurant, menu, prices and catch are invented. The sunset
// times are real: they are calculated for Dubai from the date. Booking stops at a notice.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261129_175650_15e55e59-2f1c-4ef9-83f2-6746e89100d5"),
  fish: hf("hf_20261129_175704_548721e6-7ff1-4996-a4e5-dbb1ec497ee8"),
  kitchen: hf("hf_20261129_180354_20d0ee2b-2150-47f6-8c6b-caba8183466e"),
  pier: hf("hf_20261129_181747_ee3e7930-894b-42a0-859a-e05ba1038ac4"),
  table: hf("hf_20261129_182452_6225490f-0c5c-4ad3-b1ba-bfdb04db75e4"),
};
const COLD = crop("hf_20261129_180409_b1b2a49a-d5dd-4f90-878c-7ebfc7a8ebcf", 2048, 2048, [[29, 30, 980, 979], [1039, 30, 980, 979], [29, 1039, 980, 978], [1039, 1040, 980, 977]]);
const BIG = crop("hf_20261129_181106_9e74be3e-32fa-48d4-984f-ba67550742a2", 2048, 2048, [[0, 0, 1008, 1009], [1043, 0, 1005, 1009], [0, 1043, 1008, 1005], [1043, 1043, 1005, 1005]]);
const DRINK = crop("hf_20261129_181114_81b2fe18-fe55-4121-8e34-3a69c39f3564", 2048, 2048, [[0, 0, 1010, 1011], [1038, 0, 1010, 1011], [0, 1038, 1010, 1010], [1038, 1038, 1010, 1010]]);
export const DETAILS = crop("hf_20261129_181737_62835435-b6c3-4fdf-b0d6-5e2d412972d7", 1760, 2352, [[0, 0, 873, 1168], [898, 0, 862, 1168], [0, 1193, 873, 1159], [898, 1193, 862, 1159]]);

export type Dish = { name: string; line: string; price: number; img?: string; alt?: string; tag?: string };
export type Course = { id: string; title: string; note: string; dishes: Dish[] };

export const MENU: Course[] = [
  {
    id: "raw",
    title: "Raw and cold",
    note: "Opened and cut to order, on ice from the harbour.",
    dishes: [
      { name: "Oysters", line: "Six on crushed ice, shallot vinegar, lemon.", price: 120, img: COLD[0], alt: "Oysters on ice with lemon" },
      { name: "Hamour ceviche", line: "Lime, red onion, coriander, a little green chilli.", price: 78, img: COLD[3], alt: "A bowl of fish ceviche with red onion and coriander" },
      { name: "Tuna crudo", line: "Sliced thin, olive oil, sea salt, pickled lemon.", price: 82 },
      { name: "Smoked fish dip", line: "Warm flatbread from the oven, sumac.", price: 46 },
    ],
  },
  {
    id: "grill",
    title: "From the grill",
    note: "Over charcoal, brushed with lemon butter and dried lime.",
    dishes: [
      { name: "Gulf prawns", line: "Half a kilo, split and grilled, chilli butter.", price: 145, img: COLD[1], alt: "Grilled prawns on a platter with lemon" },
      { name: "Fried calamari", line: "Salt, pepper and lemon, a dark chilli sauce.", price: 64, img: COLD[2], alt: "A bowl of fried calamari rings with a dip" },
      { name: "Kingfish skewers", line: "Saffron yoghurt, charred tomato.", price: 88 },
      { name: "Grilled octopus", line: "Smoked paprika, potatoes, capers.", price: 96 },
    ],
  },
  {
    id: "big",
    title: "Big plates",
    note: "For the middle of the table.",
    dishes: [
      { name: "Lobster", line: "Grilled whole, corn and new potatoes, lemon butter.", price: 340, img: BIG[0], alt: "A whole grilled lobster with corn and potatoes", tag: "Pre-order" },
      { name: "Whole crab", line: "Baked in its shell with garlic, butter and herbs.", price: 210, img: BIG[1], alt: "A whole crab baked in its shell" },
      { name: "Gulf fish curry", line: "Coconut, tamarind, green beans, steamed rice.", price: 118, img: BIG[2], alt: "A bowl of yellow fish curry with green beans" },
      { name: "Seafood rice", line: "Saffron rice with prawns, clams and peas, for two.", price: 196, img: BIG[3], alt: "A plate of saffron seafood rice with prawns and clams" },
    ],
  },
  {
    id: "drinks",
    title: "To drink",
    note: "No alcohol on the pier. Plenty of ice.",
    dishes: [
      { name: "Pier lemonade", line: "Pressed lemons, a little sugar, mint.", price: 32, img: DRINK[0], alt: "A glass of lemonade with a lemon slice" },
      { name: "Fresh coconut", line: "Opened at the table, with a straw.", price: 36, img: DRINK[1], alt: "A fresh green coconut with a straw" },
      { name: "Mint and lime", line: "Crushed ice, mint, lime, soda.", price: 32, img: DRINK[2], alt: "A tall glass of mint and lime with crushed ice" },
      { name: "Sparkling water", line: "Bottled for the table.", price: 24, img: DRINK[3], alt: "A glass of sparkling water with ice and lemon" },
    ],
  },
];

/** The day's catch, sold by weight and cooked the way you choose. Reserve it with your table. */
export const CATCH = [
  { id: "hamour", name: "Hamour", note: "Firm and white, the Gulf's favourite.", perKg: 260, kg: [0.8, 1.2, 1.6] },
  { id: "kingfish", name: "Kingfish", note: "Rich, meaty, best over the grill.", perKg: 220, kg: [1, 1.5, 2] },
  { id: "bream", name: "Sea bream", note: "Sweet and delicate, one per person.", perKg: 240, kg: [0.5, 0.8, 1] },
  { id: "safi", name: "Safi", note: "Small rabbitfish, crisp skin, very local.", perKg: 180, kg: [0.6, 1, 1.4] },
] as const;
export const COOK = [
  { id: "grill", name: "Grilled with lemon", note: "Charcoal, lemon butter, dried lime" },
  { id: "salt", name: "Baked in salt", note: "Cracked open at the table" },
  { id: "curry", name: "In a Gulf curry", note: "Coconut, tamarind, rice on the side" },
  { id: "fried", name: "Fried whole", note: "Spiced flour, lemon, green chilli sauce" },
] as const;
export const serves = (kg: number) => Math.max(1, Math.round(kg / 0.45));

export const AREAS = [
  { id: "edge", name: "Pier edge", note: "Tables on the rail, over the water. Best for sunset.", max: 4 },
  { id: "awning", name: "Under the awning", note: "Shaded and lit with lamps, for groups up to eight.", max: 8 },
  { id: "inside", name: "Inside", note: "The old net store, cool in summer.", max: 6 },
] as const;
export type AreaId = (typeof AREAS)[number]["id"];

/** Sunset in Dubai (local time, minutes after midnight), from NOAA's solar equations. */
export function sunsetDubai(d: Date): number {
  const lat = (25.14 * Math.PI) / 180;
  const lon = 55.19;
  const start = new Date(d.getFullYear(), 0, 0);
  const n = Math.floor((d.getTime() - start.getTime()) / 86400000);
  const g = ((2 * Math.PI) / 365) * (n - 1);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos((90.833 * Math.PI) / 180) / (Math.cos(lat) * Math.cos(decl)) - Math.tan(lat) * Math.tan(decl));
  const utc = 720 - 4 * (lon - (ha * 180) / Math.PI) - eq;
  return Math.round(utc + 4 * 60);
}
export const hhmm = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(Math.round(m % 60)).padStart(2, "0")}`;

/** Table times: every half hour from noon to 22:30, with the two before sunset marked. */
export function slots(sunset: number) {
  const out: { t: number; golden: boolean }[] = [];
  for (let t = 12 * 60; t <= 22 * 60 + 30; t += 30) out.push({ t, golden: t >= sunset - 75 && t <= sunset - 15 });
  return out;
}

export const FAQ = [
  { q: "Is The Tide Table a real restaurant?", a: "No. The Tide Table is a concept website designed and built by Zenith Dubai. The restaurant, menu, prices and catch are invented and the photographs are AI-generated. The sunset times are real, calculated for Dubai. Nothing you choose here is booked." },
  { q: "Can I choose my fish before I arrive?", a: "Yes. Reserve a whole fish from the day's catch with your table, choose how it is cooked, and it is set aside for you when the boats come in." },
  { q: "Which tables see the sunset?", a: "The pier edge faces west across the harbour mouth. The two booking times marked in gold seat you before the sun goes down." },
  { q: "Is there parking?", a: "Yes, by the harbour gate, two minutes' walk along the quay." },
  { q: "Are children welcome?", a: "Very. High chairs are kept under the awning, and there is a small menu of fried fish, rice and fruit." },
  { q: "Do you cater for allergies?", a: "Tell us when you book. Every dish can be made without nuts, and the kitchen keeps a separate fryer for gluten-free cooking." },
];

export const NAV = [
  { id: "catch", label: "Today's catch" },
  { id: "menu", label: "Menu" },
  { id: "kitchen", label: "Kitchen" },
  { id: "book", label: "Book" },
  { id: "visit", label: "Find us" },
] as const;

export const aed = (n: number) => `AED ${Math.round(n).toLocaleString("en-US")}`;
