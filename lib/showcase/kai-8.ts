// KAI 8: a fictional eight-seat omakase counter in a side lane of DIFC. A concept website by Zenith
// Dubai. The restaurant, its menu, prices, sittings and address are invented. Seat availability is
// made up from the date, and holding seats stops at a notice before anything is sent.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261127_100649_149a1211-b56a-45c7-81fe-e097f7d2b011"),
  heroTall: hf("hf_20261127_100709_4336a922-ee42-42c9-9358-1f204d79660e"),
  otoro: hf("hf_20261127_101307_5c0d816c-80e8-4ccb-858e-1bd792a37c8f"),
  hands: hf("hf_20261127_101943_e9795f21-3f6e-42b4-bfef-06e75b7fae71"),
  corner: hf("hf_20261127_101324_a574b6f2-91c8-43f5-ab9e-e946d24cdb63"),
  door: hf("hf_20261127_134542_cbc1608b-c999-4da1-84b7-b306dedc88b3"),
  after: hf("hf_20261127_140038_31a4f22c-c949-4160-bf52-597e8c830967"),
  seat: hf("hf_20261126_215816_fbee530a-abe7-4c91-ba65-064faf03b6bf"),
};

const SEQ_A = crop("hf_20261127_102025_4c762475-43e4-41dc-9692-e09693edfc38", 2048, 2048, [[18, 18, 997, 996], [1034, 18, 996, 996], [18, 1034, 997, 995], [1034, 1033, 996, 997]]);
const SEQ_B = crop("hf_20261127_102755_3a931f99-7a2a-4143-8ad7-d8ca1ff9874e", 2048, 2048, [[19, 18, 995, 996], [1034, 19, 996, 995], [19, 1034, 995, 995], [1034, 1034, 996, 995]]);
const TEAS = crop("hf_20261127_102853_9024f9ee-db1c-41d1-9a0e-6a27e5879799", 1760, 2352, [[0, 0, 874, 1173], [889, 0, 871, 1173], [0, 1189, 874, 1163], [889, 1189, 871, 1163]]);
const TOOLS = crop("hf_20261127_134523_d6d6a834-cd12-492c-9859-6b84ba7166fc", 2048, 2048, [[0, 0, 1015, 1015], [1034, 0, 1014, 1014], [0, 1034, 1015, 1014], [1034, 1034, 1014, 1014]]);

export type Course = { name: string; word: string; line: string; img: string; alt: string; pause?: boolean };

/** A typical winter evening. The order is the point: lean to rich, then the broth resets the palate. */
export const SEQUENCE: Course[] = [
  { name: "Three cuts on ice", word: "Sashimi", line: "Lean tuna, yellowtail and sea bream, cut the moment you sit down.", img: SEQ_A[0], alt: "Three slices of sashimi on crushed ice in a dark bowl" },
  { name: "Sea urchin on warm rice", word: "Uni", line: "A single spoon, served while the rice still steams.", img: SEQ_A[1], alt: "A spoon of orange sea urchin on rice" },
  { name: "Hand roll", word: "Temaki", line: "The nori is toasted over coals at the counter, so it reaches you crisp.", img: SEQ_A[2], alt: "A hand roll in toasted seaweed standing in a bamboo holder" },
  { name: "Seared with a flame", word: "Aburi", line: "A few seconds of torch on the skin, a few flakes of salt.", img: SEQ_A[3], alt: "A piece of lightly seared fish with flakes of salt" },
  { name: "The belly of the tuna", word: "Otoro", line: "The middle of the evening and the reason most people come. One piece, no soy needed: the chef has brushed it already.", img: IMG.otoro, alt: "A piece of otoro nigiri on a black ceramic plate", pause: true },
  { name: "Clear broth", word: "Suimono", line: "Dashi with one shiitake and a curl of yuzu peel, to reset the palate.", img: SEQ_B[0], alt: "A clear golden broth in a black lacquer bowl" },
  { name: "Layered omelette", word: "Tamago", line: "Made each morning in a square copper pan, sweet and almost custard.", img: SEQ_B[1], alt: "A thick slice of layered sweet omelette" },
  { name: "Black cod", word: "Gindara", line: "Marinated for three days in white miso, then glazed over charcoal.", img: SEQ_B[2], alt: "A glazed fillet of grilled black cod on a green leaf" },
  { name: "Yuzu", word: "Shime", line: "A small sorbet in a frosted cup to close the meal.", img: SEQ_B[3], alt: "A scoop of pale yuzu sorbet in a frosted glass" },
];

export const TOOLSET = [
  { name: "The knife", line: "A single-bevel blade, sharpened every afternoon before the first sitting.", img: TOOLS[0], alt: "A long single-edged knife resting on a folded white cloth" },
  { name: "Fresh wasabi", line: "The root is grated to order. After ten minutes it loses its heat, so it never waits.", img: TOOLS[1], alt: "A fresh wasabi root being grated into a green paste" },
  { name: "The rice tub", line: "Rice seasoned with red vinegar and kept at the warmth of a hand.", img: TOOLS[2], alt: "A wooden rice tub with a damp paddle and steam" },
  { name: "Your chopsticks", line: "Or none at all: nigiri is just as correct eaten with the fingers.", img: TOOLS[3], alt: "Black lacquer chopsticks on a small hinoki rest" },
];

export const TEA = [
  { name: "Sencha", when: "with the first cuts", line: "Poured from a cast-iron kettle, grassy and bright.", img: TEAS[0], alt: "Green tea poured from a black cast-iron kettle into a ceramic cup" },
  { name: "Yuzu soda", when: "with the seared and the rich", line: "Sparkling, sharp, made in the kitchen that afternoon.", img: TEAS[1], alt: "A tall glass of sparkling yuzu soda with a twist of peel" },
  { name: "Mugicha", when: "with the broth and the cod", line: "Roasted barley, served cold, nutty and quiet.", img: TEAS[2], alt: "Cold roasted barley tea in a small glass" },
  { name: "Matcha", when: "to close", line: "Whisked at the counter in a wide hand-thrown bowl.", img: TEAS[3], alt: "Bright green whisked matcha in a hand-thrown bowl beside a bamboo whisk" },
];

export const PRICE = { omakase: 980, pairing: 180, privateFrom: 8800 };
export const SITTINGS = ["18:00", "20:45"] as const;
export type Sitting = (typeof SITTINGS)[number];

/** The counter is an L: five seats along the long side, three on the short side. */
export const SEATS = [
  { n: 1, note: "End of the long side, the quietest seat" },
  { n: 2, note: "Long side" },
  { n: 3, note: "Long side, facing the rice tub" },
  { n: 4, note: "Long side, across from the chef's board" },
  { n: 5, note: "The corner, closest to the chef" },
  { n: 6, note: "Short side, by the corner" },
  { n: 7, note: "Short side" },
  { n: 8, note: "Short side, nearest the curtain" },
];

/** Closed on Mondays. Every other evening has two sittings of eight seats. */
export const isOpen = (d: Date) => d.getDay() !== 1;

/** Seats already held on a given sitting: made up from the date so it stays the same on every visit. */
export function taken(dayKey: string, sitting: Sitting): number[] {
  let h = 2166136261;
  for (const c of dayKey + sitting) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const out: number[] = [];
  const count = h % 6; // nought to five seats gone
  for (let i = 0; i < 8 && out.length < count; i++) {
    h = Math.imul(h ^ (h >>> 13), 2654435761) >>> 0;
    const s = (h % 8) + 1;
    if (!out.includes(s)) out.push(s);
  }
  return out.sort((a, b) => a - b);
}

export const DIET = ["Shellfish", "Gluten", "Pregnant", "No raw fish"] as const;

export const NOTES = [
  { t: "Arrive ten minutes early", d: "Both sittings start together for all eight guests. The door closes when the first piece is served." },
  { t: "Leave the perfume at home", d: "Fragrance carries along a counter this small and covers the fish for everyone." },
  { t: "Tell us about allergies when you book", d: "Shellfish, gluten and pregnancy are easy to plan for. We need 48 hours' notice." },
  { t: "Guests from twelve years old", d: "The evening is long and quiet. Younger guests are welcome at a private counter." },
  { t: "Photographs without flash", d: "Take the piece in front of you, not the guest beside you." },
  { t: "Smart casual", d: "No dress code beyond comfort. Bags go in the cabinet by the door." },
];

export const FAQ = [
  { q: "Is KAI 8 a real restaurant?", a: "No. KAI 8 is a concept website designed and built by Zenith Dubai. The counter, menu, prices and address are invented, and the photographs are AI-generated. Nothing you choose here is booked or charged." },
  { q: "How long is the evening?", a: "About two hours. The 18:00 sitting ends around 20:00 and the 20:45 sitting around 22:45." },
  { q: "Can I book more than four seats?", a: "Online bookings are for one to four guests. For five to eight, book the whole counter as a private evening." },
  { q: "What if I don't eat raw fish?", a: "Tell us when you book. The chef cooks a separate sequence of grilled and simmered courses, at the same price." },
  { q: "What is the cancellation policy?", a: "Free until 48 hours before your sitting. After that the full price is charged, because the fish is bought for you that morning." },
  { q: "Do you serve alcohol?", a: "The counter serves a tea pairing instead: sencha, yuzu soda, cold barley tea and matcha." },
];

export const NAV = [
  { id: "counter", label: "The counter" },
  { id: "sequence", label: "The sequence" },
  { id: "craft", label: "Craft" },
  { id: "pairing", label: "Tea pairing" },
  { id: "seats", label: "Choose a seat" },
  { id: "private", label: "Private counter" },
  { id: "visit", label: "Find the door" },
  { id: "faq", label: "Questions" },
] as const;

export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;
