// TERRAZZO & TEAK: a fictional interior design studio in Dubai. A concept website by Zenith Dubai. The
// studio, its projects, the quiz results and the fit-out rates are invented: the rates are rough
// illustrations, not quotes.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261127_005717_9447f5ee-aa30-48c0-87a1-ed24d702f45b"),
  heroTall: hf("hf_20261127_005739_fe27eb66-03eb-434a-bbac-9dd99943eb81"),
  living: hf("hf_20261127_010459_702f6b56-9f2d-4d78-a10d-c0dcfe952f5a"),
  studio: hf("hf_20261127_013737_4989f310-3dc6-485a-a4a9-9b2beea4bcff"),
};
export const MARINA = crop("hf_20261127_012313_8a3beae1-7f9f-4495-b2fb-2e57acb353ed", 1760, 2352, [[0, 0, 865, 1162], [896, 0, 864, 1162], [0, 1193, 865, 1159], [896, 1193, 864, 1159]]);
export const OTHERS = crop("hf_20261127_011320_78969a4c-3460-4b8c-91d5-df9a46e879a8", 2720, 1536, [[0, 0, 1351, 757], [1373, 0, 1347, 757], [0, 780, 1351, 756], [1373, 780, 1347, 756]]);
export const MATERIALS = crop("hf_20261127_011342_21b72c13-c405-4fd4-8306-52814c092cb5", 2048, 2048, [[0, 0, 1015, 1015], [1033, 0, 1015, 1015], [0, 1033, 1015, 1015], [1033, 1033, 1015, 1015]]);
export const PROCESS = crop("hf_20261127_012339_65830939-717d-4504-8364-20516af51fb5", 2048, 2048, [[0, 0, 1009, 1010], [1040, 0, 1008, 1010], [0, 1037, 1009, 1011], [1040, 1037, 1008, 1011]]);
export const DETAILS = crop("hf_20261127_013356_fbaf6d9b-dbe8-4f8b-82e9-277689c1ee47", 2720, 1536, [[0, 0, 1351, 758], [1369, 0, 1351, 758], [0, 777, 1351, 759], [1369, 777, 1351, 759]]);

export const PROJECTS = [
  { id: "marina", name: "Marina apartment", where: "Dubai Marina", year: 2026, img: IMG.living, alt: "A living room with terrazzo floors, teak shelving and an olive velvet sofa", line: "A 210 m² apartment opened up around one long wall of teak." },
  { id: "villa", name: "Villa dining room", where: "Jumeirah", year: 2025, img: OTHERS[0], alt: "A villa dining room with a teak table and garden doors", line: "A dining room that opens onto the garden on three sides." },
  { id: "hotel", name: "Hotel lobby", where: "Al Seef", year: 2025, img: OTHERS[1], alt: "A boutique hotel lobby with arches, timber beams and low seating", line: "Eighteen rooms, one long lobby under old timber beams." },
  { id: "cafe", name: "Café counter", where: "Al Quoz", year: 2024, img: OTHERS[2], alt: "A café with a curved terrazzo counter and brass pendants", line: "A curved terrazzo counter that seats twelve along its bend." },
  { id: "penthouse", name: "Penthouse bedroom", where: "Downtown", year: 2024, img: OTHERS[3], alt: "A penthouse bedroom with a low bed, timber ceiling and city views", line: "A bedroom in linen and oak above the city." },
];

/** The style quiz: three picks, each scoring the three directions the studio works in. */
export type Dir = "warm" | "gulf" | "soft";
export const DIRS: Record<Dir, { name: string; line: string; mats: number[]; palette: string[] }> = {
  warm: { name: "Warm minimal", line: "Few things, all of them good: pale terrazzo, teak in long planes and nothing on the surfaces you didn't choose.", mats: [0, 1, 3], palette: ["#efe8dc", "#c9b79a", "#9a5a2b", "#b89552"] },
  gulf: { name: "Gulf modern", line: "Arches, shade and courtyards from the region's houses, in stone, teak and plaster the colour of the desert.", mats: [0, 1, 2], palette: ["#e9dcc6", "#b08257", "#6f5a3a", "#5b6236"] },
  soft: { name: "Soft modernist", line: "Mid-century shapes made comfortable: curved joinery, deep velvet, brass you can touch.", mats: [2, 3, 1], palette: ["#ece3d3", "#5b6236", "#8e4d26", "#c9a35a"] },
};
export const QUIZ: { q: string; options: { img: string; alt: string; label: string; dir: Dir }[] }[] = [
  {
    q: "Which room would you rather walk into?",
    options: [
      { img: MARINA[0], alt: "A bright living room in terrazzo and teak", label: "Light and open", dir: "warm" },
      { img: OTHERS[1], alt: "A lobby under arches and timber beams", label: "Arches and beams", dir: "gulf" },
      { img: OTHERS[3], alt: "A bedroom of linen and oak", label: "Soft and low", dir: "soft" },
    ],
  },
  {
    q: "Which would you touch first?",
    options: [
      { img: MATERIALS[1], alt: "Teak veneer in raking light", label: "Teak", dir: "warm" },
      { img: MATERIALS[0], alt: "A slab of terrazzo", label: "Terrazzo", dir: "gulf" },
      { img: MATERIALS[2], alt: "Folds of olive velvet", label: "Velvet", dir: "soft" },
    ],
  },
  {
    q: "And the detail you would notice?",
    options: [
      { img: DETAILS[2], alt: "A terrazzo step", label: "A clean step", dir: "warm" },
      { img: DETAILS[1], alt: "A curved teak corner", label: "A curved corner", dir: "gulf" },
      { img: DETAILS[0], alt: "A brass handle on teak", label: "A brass handle", dir: "soft" },
    ],
  },
];

export const MAT_NAMES = ["Terrazzo, cast in Dubai", "Teak, quarter-sawn", "Olive velvet", "Brushed brass"];

/** Fit-out, AED per square metre, low to high. Illustrative only. */
export const SCOPES = [
  { id: "style", name: "Styling", line: "Furniture, lighting, textiles and art; no building work.", rate: [450, 900], weeks: [6, 10] },
  { id: "refresh", name: "Refresh", line: "New joinery, finishes and lighting in the rooms you have.", rate: [1400, 2400], weeks: [12, 18] },
  { id: "full", name: "Full redesign", line: "Walls moved, kitchens and bathrooms rebuilt, everything designed.", rate: [3200, 5200], weeks: [24, 36] },
] as const;

export const STEPS = [
  { t: "Listening", d: "Two visits to your home before we draw anything: how you live, what you keep, what has to go.", alt: "A mood board of fabric swatches and photographs" },
  { t: "Drawing", d: "Plans, elevations and a sample board you can hold, presented in the studio over a morning.", alt: "A designer sketching at a desk" },
  { t: "Building", d: "We choose the contractor with you and are on site every week until the last snag is closed.", alt: "Two people reviewing drawings on a building site" },
  { t: "Finishing", d: "Lights hung, art placed, beds made. We hand you the keys to a finished home.", alt: "A pendant light being installed from a ladder" },
];

export const FAQ = [
  { q: "Is TERRAZZO & TEAK a real studio?", a: "No. TERRAZZO & TEAK is a concept website designed by Zenith Dubai to show what an interior studio's site can do. The studio, projects and rates are invented, and the photographs are AI-generated. Enquiries go to Zenith Dubai." },
  { q: "How do you charge?", a: "A design fee for the drawings and the sample board, agreed before we start, then a fixed fee for managing the work on site. We do not take commissions from suppliers." },
  { q: "Do you work outside Dubai?", a: "Across the UAE, and in Muscat and Riyadh for larger projects." },
  { q: "Can you work with furniture I already own?", a: "Almost always. Most homes we design keep a third of what was there, reupholstered or moved." },
];

export const aed = (n: number) => `AED ${Math.round(n).toLocaleString("en-US")}`;
