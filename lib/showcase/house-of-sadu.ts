// HOUSE OF SADU: a fictional modern abaya house. A concept website by Zenith Dubai. The brand,
// products, prices, boutique and offers are invented; the bag works in the browser and checkout stops
// at a notice before any payment step.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261127_001548_c6f2078f-2200-487f-a494-522cd21b6f98"),
  plinth: hf("hf_20261127_002445_89acdd44-2692-4957-b49f-5fb038d5f75c"),
  dunes: hf("hf_20261127_004014_e4fbca44-dade-4e6f-b856-81409e8425f8"),
  boutique: hf("hf_20261127_004726_a555f9bb-00e4-497d-aaf8-f303ba3ceeb0"),
  packaging: hf("hf_20261127_004747_743b56f1-82bc-49eb-a6e2-2f75208bfef0"),
};
const ABAYAS = crop("hf_20261127_002514_dd9b4f58-fb6f-44dd-9ea1-242bad97ceb5", 2048, 2048, [[29, 29, 978, 978], [1041, 29, 978, 978], [29, 1040, 978, 978], [1042, 1040, 977, 978]]);
const ACCESSORIES = crop("hf_20261127_003155_7bd38155-c3df-4d46-891d-24904e9c11ca", 2048, 2048, [[28, 29, 981, 981], [1039, 29, 980, 981], [28, 1038, 981, 981], [1038, 1038, 981, 981]]);
export const DETAILS = crop("hf_20261127_003221_80120105-4416-4b45-89b3-2254076da648", 2048, 2048, [[13, 14, 1002, 1001], [1033, 14, 1001, 1001], [13, 1033, 1002, 1001], [1033, 1033, 1001, 1001]]);
export const ATELIER = crop("hf_20261127_003952_bca5eea5-b7ae-476c-8029-a95049c9970b", 1760, 2352, [[0, 0, 872, 1167], [889, 0, 871, 1167], [0, 1186, 872, 1166], [889, 1186, 871, 1166]]);

export type Kind = "abaya" | "accessory";
export type Product = {
  id: string;
  name: string;
  kind: Kind;
  colour: string;
  price: number;
  img: string;
  alt: string;
  gallery: { src: string; alt: string }[];
  line: string;
  fabric: string;
  isNew?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: "sadu-trim",
    name: "The Sadu Trim abaya",
    kind: "abaya",
    colour: "Black with a rust and cream trim",
    price: 1450,
    img: IMG.plinth,
    alt: "A flowing black abaya with a woven Sadu trim on a sculpted plinth",
    gallery: [
      { src: IMG.dunes, alt: "The black Sadu Trim abaya worn walking through the dunes" },
      { src: DETAILS[0], alt: "Close-up of the woven Sadu band" },
      { src: DETAILS[3], alt: "Embroidery along the trim" },
    ],
    line: "Our signature: a weightless crepe abaya edged with a band of Sadu woven on a hand loom.",
    fabric: "Japanese crepe, 100% polyester; trim of wool and cotton Sadu weave",
    isNew: true,
  },
  { id: "dune-kimono", name: "Dune kimono abaya", kind: "abaya", colour: "Sand", price: 1280, img: ABAYAS[0], alt: "A sand-coloured kimono abaya with wide sleeves and a tie belt", gallery: [{ src: DETAILS[1], alt: "The drape of the fabric" }], line: "Wide kimono sleeves and a soft tie belt, in the colour of the dunes at noon.", fabric: "Linen and viscose" },
  { id: "ivory-kimono", name: "Ivory kimono abaya", kind: "abaya", colour: "Ivory, rust lining", price: 1350, img: ABAYAS[1], alt: "An ivory kimono abaya with a rust-red lining and belt", gallery: [{ src: DETAILS[1], alt: "Ivory silk drape" }], line: "Ivory satin outside, rust inside: the lining shows when you walk.", fabric: "Silk satin, cupro lining" },
  { id: "night-embroidered", name: "Night embroidered abaya", kind: "abaya", colour: "Black, gold thread", price: 1690, img: ABAYAS[2], alt: "A black kimono abaya with embroidered bands", gallery: [{ src: DETAILS[3], alt: "Hand embroidery close-up" }], line: "Hand-embroidered bands at the cuffs and the front, eleven hours of work each.", fabric: "Nida crepe, cotton embroidery" },
  { id: "rust-linen", name: "Rust linen abaya", kind: "abaya", colour: "Rust", price: 1150, img: ABAYAS[3], alt: "A rust-red linen kimono abaya with a tie belt", gallery: [{ src: DETAILS[2], alt: "A carved button on the woven trim" }], line: "Washed linen for the summer, cool and a little creased on purpose.", fabric: "Washed linen" },
  { id: "silk-scarf", name: "Sadu silk scarf", kind: "accessory", colour: "Cream and rust", price: 420, img: ACCESSORIES[0], alt: "A square silk scarf printed with Sadu motifs and camels", gallery: [], line: "Ninety centimetres of silk twill, printed with the motifs of our weave.", fabric: "Silk twill" },
  { id: "sadu-clutch", name: "Sadu panel clutch", kind: "accessory", colour: "Black leather", price: 980, img: ACCESSORIES[1], alt: "A black leather clutch with a woven Sadu panel and wrist strap", gallery: [], line: "Black calf leather with a woven Sadu panel and a detachable wrist strap.", fabric: "Calf leather, wool weave" },
  { id: "woven-belt", name: "Woven Sadu belt", kind: "accessory", colour: "Rust and cream", price: 360, img: ACCESSORIES[2], alt: "A woven Sadu belt with a gold buckle", gallery: [], line: "A narrow woven belt with a brushed gold buckle, for any abaya.", fabric: "Wool and cotton, brass buckle" },
  { id: "printed-shayla", name: "Printed shayla", kind: "accessory", colour: "Cream", price: 290, img: ACCESSORIES[3], alt: "A long printed shayla with red Sadu motifs", gallery: [], line: "A long chiffon shayla printed with a running Sadu border.", fabric: "Silk chiffon" },
];

export const SIZES = ["S", "M", "L", "XL"] as const;
export const LENGTHS = [52, 54, 56, 58, 60, 62] as const;

/** Shoulder-to-floor in centimetres to abaya length in inches (rounded down to the nearest size). */
export function lengthFor(cm: number) {
  const inches = cm / 2.54;
  let best: number = LENGTHS[0];
  for (const l of LENGTHS) if (inches >= l - 0.5) best = l;
  return best;
}

export const DELIVERY = [
  { id: "standard", name: "UAE, 2 to 3 days", price: 25, freeOver: 500 },
  { id: "express", name: "Dubai, same day if ordered by 14:00", price: 45, freeOver: Infinity },
  { id: "gcc", name: "GCC, 3 to 5 days", price: 60, freeOver: 1500 },
] as const;
export type DeliveryId = (typeof DELIVERY)[number]["id"];
export const GIFT_WRAP = 25;
export const CODES: Record<string, number> = { WELCOME10: 0.1 };

export const CRAFT = [
  { t: "The loom", d: "The Sadu band is woven on a ground loom, the way Bedouin women have woven tents and saddle bags for centuries. One metre takes a day.", img: ATELIER[0], alt: "A weaver at a Sadu loom" },
  { t: "The cut", d: "Every abaya is cut by hand from a paper pattern, one at a time, so the band lines up at the seams.", img: ATELIER[1], alt: "Cutting patterns on fabric at a work table" },
  { t: "The needle", d: "The embroidery is done in the atelier with a hoop and a single thread, never by machine.", img: ATELIER[2], alt: "Hand embroidery in a wooden hoop" },
  { t: "The fitting", d: "In the boutique the length is pinned on you and hemmed in three days, at no charge.", img: ATELIER[3], alt: "A final fitting in the atelier" },
];

export const DETAIL_TEXT = ["The Sadu weave", "Silk that moves", "Carved buttons", "Hand embroidery"];

export const FAQ = [
  { q: "Is House of Sadu a real brand?", a: "No. House of Sadu is a concept website designed and built by Zenith Dubai. The brand, products, prices and boutique are invented, and the photographs are AI-generated. The bag works on this page, but nothing can be bought." },
  { q: "How do I choose my length?", a: "Measure from the top of your shoulder to the floor, in the shoes you usually wear. Use the size guide on this page to turn that into an abaya length." },
  { q: "Can I return an abaya?", a: "Within fourteen days, unworn and with its tags. Abayas hemmed to your length in the boutique can be exchanged, not refunded." },
  { q: "Do you deliver outside the UAE?", a: "Yes, to every GCC country in three to five days. Duties are included in the price." },
  { q: "How do I care for the Sadu trim?", a: "Dry clean only. Store folded rather than hung, so the weight of the band does not pull the fabric." },
];

export const aed = (n: number) => `AED ${Math.round(n).toLocaleString("en-US")}`;
