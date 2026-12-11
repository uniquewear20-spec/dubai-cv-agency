// LANTERN CAPITAL: a fictional family office and wealth manager in the DIFC. A concept website by Zenith
// Dubai. The firm, its people, fees and the profiles are invented. The risk profile is a demonstration:
// its allocations are illustrations, not advice, and a real firm would assess suitability properly.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261129_160802_0481758e-1b54-4e02-87ce-9978bd721697"),
  heroTall: hf("hf_20261129_160824_ffa935fa-8d42-4ac5-99de-2a7422731e8e"),
  office: hf("hf_20261129_162007_302221d5-bb8a-47ff-86d6-38d65fb1bfe7"),
  meeting: hf("hf_20261129_162022_4f2323c3-7afa-47bb-9b91-bb3b41953804"),
  slats: hf("hf_20261129_163405_0c7c4df9-faee-4dab-b20e-95f3a2196789"),
  dawn: hf("hf_20261129_163429_578c871d-5b84-4f81-a258-fb585669cc2d"),
};
export const FIRM = crop("hf_20261129_162736_85cafa46-728f-4906-a6b4-381be5135da8", 2720, 1536, [[0, 0, 1350, 759], [1370, 0, 1350, 759], [0, 779, 1350, 757], [1370, 779, 1350, 757]]);
export const DESK = crop("hf_20261129_162807_c49dafa1-b0ef-4568-b212-f7ac740869d3", 2048, 2048, [[0, 0, 1007, 1007], [1042, 0, 1006, 1007], [0, 1043, 1007, 1005], [1042, 1043, 1006, 1005]]);

export const SERVICES = [
  { name: "Family governance", line: "A family charter written with every generation in the room, and a council that meets twice a year.", img: DESK[0], alt: "A fountain pen resting on cream paper" },
  { name: "Investment management", line: "One portfolio across banks and custodians, managed to the plan the family agreed, with no products of our own to sell.", img: DESK[1], alt: "A green-shaded brass desk lamp" },
  { name: "Reporting", line: "Every account, property and private holding on one page each quarter, explained in a meeting, not just sent.", img: DESK[2], alt: "A leather folio open on a desk" },
  { name: "Succession and estates", line: "Wills, trusts and foundations prepared with your lawyers, so the next handover is planned rather than inherited.", img: DESK[3], alt: "An hourglass on a walnut desk" },
];

export const STEPS = [
  { t: "Listen", d: "Two long conversations with the family, separately and together, before any numbers." },
  { t: "Map", d: "Everything the family owns, where it is held and who decides, drawn on one sheet." },
  { t: "Build", d: "An investment plan, a governance plan and a timetable, agreed in writing." },
  { t: "Review", d: "Quarterly with the principals, yearly with the whole family, and whenever life changes." },
];

/** The risk profile: five questions, each answer worth 1 to 4 points. */
export const QUESTIONS = [
  { q: "When will the family need most of this money?", a: ["Within three years", "In three to seven years", "In seven to fifteen years", "Not in this generation"] },
  { q: "If the portfolio fell by a fifth in a year, you would most likely…", a: ["Sell to stop the loss", "Sell some of it", "Hold and wait", "Buy more"] },
  { q: "Which matters most?", a: ["Keeping what we have", "A steady income", "A balance of the two", "Growth over the long run"] },
  { q: "How much of the family's wealth is this?", a: ["Nearly all of it", "More than half", "About a third", "Less than a quarter"] },
  { q: "What have you invested in before?", a: ["Deposits only", "Deposits and property", "Funds and shares", "Private companies and funds too"] },
];

export const ASSETS = [
  { id: "cash", name: "Cash and deposits", color: "#d9cfb8" },
  { id: "bonds", name: "Bonds", color: "#b08d4a" },
  { id: "equity", name: "Listed shares", color: "#2c5a46" },
  { id: "real", name: "Property and real assets", color: "#6b4a30" },
  { id: "private", name: "Private markets", color: "#0f241c" },
] as const;

export const PROFILES = [
  { min: 5, name: "Preservation", line: "Keeping the family's capital whole matters more than growing it. Most of the portfolio sits in high-quality bonds and deposits.", mix: [20, 55, 15, 10, 0] },
  { min: 9, name: "Income", line: "A dependable income first, with some growth so it keeps pace with costs. Bonds lead, with dividend-paying shares and property.", mix: [10, 45, 30, 15, 0] },
  { min: 13, name: "Balanced growth", line: "Growth over a decade or more, with enough in bonds to sleep through a bad year.", mix: [5, 30, 45, 12, 8] },
  { min: 17, name: "Long-horizon growth", line: "Money meant for the next generation can ride out falls. Mostly shares and private markets, held patiently.", mix: [3, 12, 55, 12, 18] },
];
export const profileFor = (score: number) => [...PROFILES].reverse().find((p) => score >= p.min)!;

export const MEETINGS = ["At our office in the DIFC", "At your home or office", "By video call"];

export const FAQ = [
  { q: "Is LANTERN CAPITAL a real firm?", a: "No. LANTERN CAPITAL is a concept website designed by Zenith Dubai to show what a family office's site can do. The firm, its services and fees are invented, and the photographs are AI-generated. It is not regulated and gives no advice. A real firm in the DIFC would be regulated by the Dubai Financial Services Authority." },
  { q: "Is the risk profile advice?", a: "No. It is a demonstration of how a firm might start the conversation. The allocations shown are illustrations; real advice needs a full review of your circumstances by a regulated adviser." },
  { q: "How would the firm be paid?", a: "In this concept, by a flat annual fee agreed in advance, with no commissions from banks or fund managers." },
  { q: "Who would it work with?", a: "Families with businesses, property and investments across more than one country, who want one adviser to see the whole picture." },
];
