// LUMA GOLD: a fictional fine-jewellery house working in 22k gold and Gulf pearls. A concept website by
// Zenith Dubai. Products, prices, gold rates and the boutique are invented. The ring builder prices a
// ring the way the gold souk does: weight times the day's rate, plus making and the stone. The rates
// here are fixed examples, not live prices. Checkout stops at a notice.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261129_171621_d7c0851a-82a4-4c95-bf98-6b7d94b9012a"),
  plinth: hf("hf_20261129_172027_9fda94bd-2ef6-4200-9b26-f56bcce38180"),
  worn: hf("hf_20261129_173706_1d244cb1-1063-4eb4-a0be-dc18d1ad9b89"),
  salon: hf("hf_20261129_174955_dadfb7bf-ef17-4450-9d19-3e2cf2b94077"),
  box: hf("hf_20261129_175011_b6f4f6c6-36c8-45b3-a51e-75b155e40de7"),
};
const P1 = crop("hf_20261129_172249_3c6e8412-c5ac-40fb-9ff9-d9bb762cf578", 2048, 2048, [[0, 0, 1014, 1015], [1033, 0, 1015, 1015], [0, 1033, 1014, 1015], [1033, 1033, 1015, 1015]]);
const P2 = crop("hf_20261129_172709_576dedf9-d096-4f05-88eb-66b766ee8d5f", 2048, 2048, [[20, 23, 989, 985], [1039, 23, 986, 985], [20, 1037, 989, 986], [1039, 1037, 986, 986]]);
export const DETAILS = crop("hf_20261129_172923_4e49a19f-a7ec-4f03-ad42-5fe0dc676d01", 2048, 2048, [[32, 31, 975, 977], [1041, 31, 975, 977], [32, 1040, 975, 976], [1041, 1040, 975, 976]]);
export const ATELIER = crop("hf_20261129_173649_07e4cc98-22c7-4b14-8618-9c9d40413991", 1760, 2352, [[0, 0, 871, 1166], [894, 0, 866, 1166], [0, 1189, 871, 1163], [894, 1189, 866, 1163]]);

export type Cat = "rings" | "ears" | "necks" | "wrists" | "brooches";
export const CATS: { id: Cat | "all"; name: string }[] = [
  { id: "all", name: "Everything" },
  { id: "rings", name: "Rings" },
  { id: "ears", name: "Earrings" },
  { id: "necks", name: "Necklaces" },
  { id: "wrists", name: "Bracelets and cuffs" },
  { id: "brooches", name: "Brooches" },
];
export type Piece = { id: string; name: string; cat: Cat; karat: string; grams: number; price: number; img: string; alt: string; line: string; detail?: string };
export const PIECES: Piece[] = [
  { id: "pearl-crown", name: "Pearl Crown ring", cat: "rings", karat: "22k", grams: 6.1, price: 4850, img: IMG.plinth, alt: "A sculptural 22k gold ring holding a pearl in petals, on a plinth", line: "A Gulf pearl held in four hand-raised petals of 22k gold.", detail: DETAILS[1] },
  { id: "leaf-cuff", name: "Leaf cuff", cat: "wrists", karat: "22k", grams: 24.5, price: 9800, img: P1[0], alt: "A gold cuff with leaf-shaped ends on black velvet", line: "An open cuff that ends in two chased leaves.", detail: DETAILS[0] },
  { id: "pearl-drops", name: "Pearl drops", cat: "ears", karat: "18k", grams: 4.2, price: 3400, img: P1[1], alt: "Pearl drop earrings on gold hooks", line: "Two round pearls on fine hooks, light enough for every day." },
  { id: "souk-chain", name: "Souk chain", cat: "necks", karat: "22k", grams: 16.8, price: 6200, img: P1[2], alt: "A heavy gold curb chain coiled on black velvet", line: "A heavy curb chain, each link closed by hand.", detail: DETAILS[2] },
  { id: "signet", name: "Signet ring", cat: "rings", karat: "22k", grams: 9.4, price: 3900, img: P1[3], alt: "A gold signet ring with a smooth oval face", line: "A smooth oval face, waiting for an initial or a date.", detail: DETAILS[3] },
  { id: "stacking", name: "Three stacking rings", cat: "rings", karat: "22k", grams: 8.6, price: 4600, img: P2[0], alt: "Three stacking rings in gold, one set with small pearls", line: "Plain, twisted and seeded with pearls, sold as a set of three." },
  { id: "pearl-bracelet", name: "Pearl bracelet", cat: "wrists", karat: "18k", grams: 5.3, price: 5200, img: P2[1], alt: "A bracelet of round pearls with a gold clasp", line: "Twenty-two pearls knotted on silk with a gold box clasp.", detail: DETAILS[2] },
  { id: "filigree", name: "Filigree pendant", cat: "necks", karat: "22k", grams: 7.9, price: 4100, img: P2[2], alt: "A gold filigree pendant with a pearl on a fine chain", line: "Gold wire twisted into lace around a single pearl." },
  { id: "jasmine", name: "Jasmine brooch", cat: "brooches", karat: "22k", grams: 11.2, price: 5600, img: P2[3], alt: "A gold flower brooch set with pearls", line: "A jasmine flower in gold with a heart of seed pearls." },
];

/** Example rates per gram, the way a Dubai jeweller posts them each morning. Not live prices. */
export const RATES = [
  { k: "24k", v: 362 },
  { k: "22k", v: 332 },
  { k: "21k", v: 317 },
  { k: "18k", v: 272 },
];

export const FORMS = [
  { id: "dune", name: "Dune", note: "A wave of gold, thick at the top and thin at the back", grams: 7.4, making: 650 },
  { id: "crown", name: "Crown", note: "Petals raised around the stone", grams: 6.0, making: 820 },
  { id: "signet", name: "Signet", note: "A flat oval face for an engraving", grams: 9.0, making: 520 },
] as const;
export const GOLDS = [
  { id: "y22", name: "Yellow, 22k", rate: 332, fill: ["#f6d98a", "#c99a33", "#8a6417"] },
  { id: "y18", name: "Yellow, 18k", rate: 272, fill: ["#f2dca0", "#c8a24e", "#8d6c27"] },
  { id: "r18", name: "Rose, 18k", rate: 272, fill: ["#f4c7b0", "#c9866a", "#8c4f3b"] },
  { id: "w18", name: "White, 18k", rate: 272, fill: ["#f4f4f1", "#c4c5c2", "#85878a"] },
] as const;
export const STONES = [
  { id: "pearl", name: "Gulf pearl", price: 1200 },
  { id: "diamond", name: "Diamond, 0.3 ct", price: 3900 },
  { id: "none", name: "No stone", price: 0 },
] as const;
export const SIZES = [48, 50, 52, 54, 56, 58, 60] as const;

export type Build = { form: (typeof FORMS)[number]["id"]; gold: (typeof GOLDS)[number]["id"]; stone: (typeof STONES)[number]["id"]; size: number; engraving: string };
export function priceRing(b: Build) {
  const f = FORMS.find((x) => x.id === b.form)!;
  const g = GOLDS.find((x) => x.id === b.gold)!;
  const s = STONES.find((x) => x.id === b.stone)!;
  const grams = Math.round(f.grams * (1 + (b.size - 54) * 0.018) * 10) / 10;
  const gold = Math.round(grams * g.rate);
  return { grams, gold, making: f.making, stone: s.price, total: gold + f.making + s.price, f, g, s };
}

export const CRAFT = [
  { t: "At the bench", d: "Every piece starts as a drawing pinned above the bench and a block of wax carved to it.", img: ATELIER[0], alt: "A goldsmith's hands working at the bench among tools" },
  { t: "Casting", d: "Gold is melted in a crucible and poured into the mould the wax leaves behind.", img: ATELIER[1], alt: "Molten gold being poured during casting" },
  { t: "Polishing", d: "Three wheels and three compounds, until the surface holds a reflection.", img: ATELIER[2], alt: "Polishing a piece of gold at a spinning wheel" },
  { t: "Setting", d: "Pearls are drilled and glued; diamonds are held with claws raised by hand.", img: ATELIER[3], alt: "Setting a stone into a ring with a fine tool" },
];

export const FAQ = [
  { q: "Is LUMA GOLD a real jeweller?", a: "No. LUMA GOLD is a concept website designed and built by Zenith Dubai. The pieces, prices and boutique are invented and the photographs are AI-generated. The gold rates shown are examples, not live prices, and nothing can be bought here." },
  { q: "How is a price worked out?", a: "Like at the souk: the weight of gold times the day's rate for its karat, plus a making charge for the work, plus any stone. The ring builder shows each part." },
  { q: "Is the gold hallmarked?", a: "Every piece is stamped with its karat and comes with a certificate stating its weight and the stones it holds." },
  { q: "Can I change the size later?", a: "Rings can be resized once within a year, free of charge, up to two sizes either way." },
  { q: "Do you buy back gold?", a: "Yes. Old gold is weighed in the boutique and credited at the day's rate against a new piece." },
];

export const aed = (n: number) => `AED ${Math.round(n).toLocaleString("en-US")}`;
