// SEVEN KNOTS: a fictional yacht charter in the islands off Abu Dhabi. A concept website by Zenith
// Dubai. The yachts, rates, stops and chart are invented: the chart is drawn for this page, not for
// navigation, and its distances are illustrative. VAT is the UAE's 5 percent.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261130_002146_e0eeaa81-ae8d-44eb-a708-96c340a1180d"),
  heroTall: hf("hf_20261130_002213_87cb4f26-b471-470a-a2b2-c24bd9547c28"),
  cove: hf("hf_20261130_005606_16735721-b305-423e-ae5c-dbbca9f726c1"),
  salon: hf("hf_20261130_005632_a590f3ab-1aeb-4c22-9456-5920d0197a38"),
  deck: hf("hf_20261130_022336_620e17cb-27f2-4f96-a240-845eb005178b"),
  sandbank: hf("hf_20261130_022400_54af8f54-48a8-4f87-97ac-448f362aa500"),
  night: hf("hf_20261130_135002_3c233450-7ae5-4d78-bad9-5ff1bbc4a98b"),
};
export const DOING = crop("hf_20261130_015219_07106c14-76c4-4a4c-8587-21e8963d0311", 2720, 1536, [[0, 0, 1348, 759], [1375, 0, 1345, 759], [0, 787, 1347, 749], [1375, 787, 1345, 749]]);
export const DETAILS = crop("hf_20261130_015227_3289a2ee-f8b4-4b4a-a296-e2963345eaed", 2048, 2048, [[0, 0, 1010, 1007], [1044, 0, 1004, 1007], [0, 1043, 1010, 1005], [1045, 1043, 1003, 1005]]);

export type YachtId = "lulu" | "dana";
export const YACHTS: { id: YachtId; name: string; meaning: string; m: number; day: number; night: number; cabins: number; crew: number; hour: number; overnight: number; fuel: number; img: string; alt: string; line: string }[] = [
  { id: "lulu", name: "Lulu", meaning: "pearl", m: 40, day: 18, night: 8, cabins: 4, crew: 7, hour: 4800, overnight: 58000, fuel: 45, img: IMG.deck, alt: "Lulu, a navy-hulled motor yacht, with friends on the flybridge", line: "Our flagship: a navy hull, a teak swim platform the width of the stern, and a flybridge that seats eighteen." },
  { id: "dana", name: "Dana", meaning: "a large pearl", m: 24, day: 12, night: 6, cabins: 3, crew: 4, hour: 2600, overnight: 31000, fuel: 25, img: IMG.cove, alt: "Dana, a white motor yacht at anchor in a turquoise cove with her tender alongside", line: "Smaller and quicker to anchor, so she gets into the coves the big boats can't." },
];

export const PACKAGES = [
  { id: "half", name: "Half day", hours: 4, when: "09:00 or 14:00" },
  { id: "day", name: "Full day", hours: 8, when: "09:00 to 17:00" },
  { id: "sunset", name: "Sunset", hours: 3, when: "16:30 to 19:30" },
  { id: "night", name: "Overnight", hours: 24, when: "14:00 to 14:00, dinner and breakfast on board" },
] as const;
export type PackageId = (typeof PACKAGES)[number]["id"];

/** The chart: 1000 x 600 units, one unit is 0.025 nautical miles. */
export const NM_PER_UNIT = 0.025;
export const KNOTS = 7;
export const FREE_NM = 30;
export const BERTH = { x: 300, y: 462, name: "Our berth" };
export const STOPS = [
  { id: "mangrove", name: "Mangrove channel", x: 168, y: 408, stay: 60, what: "Kayak through the mangroves at high tide, with herons and crabs for company." },
  { id: "seagrass", name: "Seagrass bay", x: 330, y: 236, stay: 45, what: "Shallow water over seagrass where turtles and dugongs feed. Sightings are never promised." },
  { id: "sandbank", name: "The sandbank", x: 540, y: 172, stay: 90, what: "A bar of white sand that shows at low tide. Lunch on the sand, swimming off the stern." },
  { id: "reef", name: "The reef", x: 652, y: 330, stay: 60, what: "Snorkels and fins for everyone, in water three to five metres deep." },
  { id: "cove", name: "Swimming cove", x: 808, y: 252, stay: 90, what: "Sheltered water for the swim platform, paddleboards and the jet ski." },
];

export const EXTRAS = [
  { id: "lunch", name: "Seafood lunch", aed: 260, per: "guest" },
  { id: "jet", name: "Jet ski", aed: 700, per: "hour" },
  { id: "photo", name: "A photographer for two hours", aed: 1800, per: "booking" },
] as const;

export const VAT = 0.05;

export const FAQ = [
  { q: "Is SEVEN KNOTS a real charter company?", a: "No. SEVEN KNOTS is a concept website designed by Zenith Dubai to show what a charter site can do. The yachts, rates, stops and chart are invented, and the photographs are AI-generated. The chart is not for navigation. Requests go to Zenith Dubai." },
  { q: "Why seven knots?", a: "It is how fast we cruise between stops: slow enough that lunch stays on the table and you can watch the water change colour. The yachts can go faster when the weather asks for it." },
  { q: "What is included?", a: "The captain and crew, soft drinks and water, towels, snorkels and paddleboards, and fuel for the first 30 nautical miles. Food, the jet ski and a photographer are extras." },
  { q: "What if the weather turns?", a: "The captain decides on the day. If we cannot sail, you can move the date or have your money back in full." },
  { q: "Are children welcome?", a: "Yes, with life jackets in every size on board. The crew will show everyone where they are before we leave the berth." },
];

export const aed = (n: number) => `AED ${Math.round(n).toLocaleString("en-US")}`;
