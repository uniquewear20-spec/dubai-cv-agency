// CLOUDLINE: five fictional mountain villas on a ridge of Jebel Jais, Ras Al Khaimah, built above the
// cloud line. A concept website by Zenith Dubai. The villas, plots, elevations, prices and status are
// invented; the viewing request goes to Zenith Dubai as a lead for a website like this one.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261129_143934_8767b6ed-6dee-4cde-914f-280923c435ec"),
  cantilever: hf("hf_20261129_143951_d30c4021-c003-4126-90da-459c0fa7294a"),
  living: hf("hf_20261129_144659_05b8f974-560e-4927-a1b2-ffd38de41a5e"),
  edge: hf("hf_20261129_144716_14d442a9-943c-4936-80fd-9244e750df2b"),
  night: hf("hf_20261129_145807_8a29394c-a598-45b1-a431-5073a65d3492"),
  coffee: hf("hf_20261129_150426_e0bc5257-7218-45f6-82ec-e17437514c00"),
  ridge: hf("hf_20261129_150459_2b4a90ef-4e88-4585-8514-ed4e7261f44e"),
};
const ROOMS = crop("hf_20261129_145751_287f9b60-385d-4dd4-9ae0-007c8efb40b7", 2720, 1536, [[0, 0, 1352, 758], [1370, 0, 1350, 758], [0, 778, 1352, 758], [1370, 778, 1350, 758]]);
export const MATERIALS = crop("hf_20261129_151141_8d180f7d-25be-4770-9ec2-319bd504cffd", 2048, 2048, [[0, 0, 1008, 1007], [1042, 0, 1006, 1007], [0, 1041, 1008, 1007], [1042, 1041, 1006, 1007]]);
export const MOUNTAIN = crop("hf_20261129_151148_d80241d0-fdfe-4312-8a47-9323ce8c26f5", 1760, 2352, [[0, 0, 870, 1166], [890, 0, 870, 1166], [0, 1186, 870, 1166], [890, 1186, 870, 1166]]);

export type Status = "available" | "reserved" | "sold";
export type Plot = { id: string; name: string; x: number; y: number; elevation: number; plot: number; built: number; beds: number; faces: string; price: number; status: Status; note: string };

/** Marker positions are percentages of the ridge photograph, measured on the image. */
export const PLOTS: Plot[] = [
  { id: "A", name: "The Prow", x: 54.5, y: 60, elevation: 1566, plot: 4800, built: 820, beds: 5, faces: "South and west, over the cloud sea", price: 26500000, status: "available", note: "The show villa, on the point of the ridge. The pool hangs over a 300-metre drop." },
  { id: "B", name: "The Saddle", x: 49, y: 43, elevation: 1581, plot: 3900, built: 760, beds: 5, faces: "West, towards the coast on clear days", price: 22800000, status: "reserved", note: "Set into the dip of the ridge, sheltered from the north wind." },
  { id: "C", name: "Juniper", x: 43, y: 36, elevation: 1594, plot: 3600, built: 700, beds: 4, faces: "East, for the sunrise", price: 19900000, status: "available", note: "Old junipers on the plot are kept and built around." },
  { id: "D", name: "The Step", x: 37.5, y: 32, elevation: 1603, plot: 3200, built: 640, beds: 4, faces: "East and north, up the valley", price: 18500000, status: "available", note: "The smallest plot and the quietest, at the end of the lane." },
  { id: "E", name: "High Point", x: 48, y: 29.5, elevation: 1618, plot: 4400, built: 790, beds: 5, faces: "All four directions", price: 25200000, status: "sold", note: "The highest villa on the ridge, with a view on every side." },
];

export type Room = { id: string; name: string; level: "ground" | "upper"; area: number; line: string; img: string; alt: string };
export const ROOMS_LIST: Room[] = [
  { id: "living", name: "Living room", level: "ground", area: 92, line: "A fireplace in a wall of basalt and nine metres of glass onto the clouds.", img: IMG.living, alt: "The living room with a fire burning and glass walls onto a sea of clouds" },
  { id: "kitchen", name: "Kitchen", level: "ground", area: 38, line: "Smoked oak and honed basalt, an island long enough for eight.", img: ROOMS[1], alt: "A kitchen of smoked oak and basalt with a long island" },
  { id: "terrace", name: "Pool terrace", level: "ground", area: 140, line: "A heated infinity pool on the cliff edge, warm even in January.", img: IMG.edge, alt: "The infinity pool at the cliff edge above the clouds" },
  { id: "principal", name: "Principal bedroom", level: "upper", area: 64, line: "At the tip of the cantilever: the bed faces a glass wall and nothing else.", img: ROOMS[0], alt: "A low bed facing a glass wall onto the clouds" },
  { id: "bath", name: "Stone bath", level: "upper", area: 22, line: "A freestanding stone tub at the window, carved from one block.", img: ROOMS[2], alt: "A freestanding stone bathtub at a window above the clouds" },
  { id: "nook", name: "Reading nook", level: "upper", area: 12, line: "A deep window seat for the afternoons the cloud comes up to the glass.", img: ROOMS[3], alt: "A reading nook in a deep window seat with books and a wool blanket" },
];

export const SPECS = [
  { k: "Structure", v: "Reinforced concrete clad in split-face basalt quarried in the Hajar range" },
  { k: "Cantilever", v: "Six metres, steel truss within the upper floor" },
  { k: "Glazing", v: "Triple-glazed, slim black steel frames, heated sills against frost" },
  { k: "Heating", v: "Underfloor heating and two wood-burning fireplaces" },
  { k: "Water", v: "Mains supply with a 40,000-litre reserve tank" },
  { k: "Power", v: "Grid connection with solar roof and battery back-up" },
];

export const AROUND = [
  { t: "Ridge trails", d: "Marked paths start at the gate of the estate.", img: MOUNTAIN[0], alt: "A hiker on a stony trail along a ridge above the clouds" },
  { t: "The zip line", d: "One of the longest in the world, twenty minutes up the road.", img: MOUNTAIN[1], alt: "A long zip line cable vanishing across a misty canyon" },
  { t: "Mountain cafés", d: "Breakfast on stone terraces in the early sun.", img: MOUNTAIN[2], alt: "A small stone mountain cafe with a terrace in the early sun" },
  { t: "Viewing decks", d: "Layer after layer of blue ridges, all the way to Oman.", img: MOUNTAIN[3], alt: "A lone viewpoint platform above layers of blue ridges" },
];

export const MATERIAL_TEXT = [
  { t: "Basalt", d: "Split by hand so every face catches the low sun." },
  { t: "Smoked oak and steel", d: "Warm soffits meeting slim black frames." },
  { t: "Wool", d: "Throws and rugs woven for cold evenings." },
  { t: "Frost", d: "On winter mornings, ice flowers on the glass." },
];

export const FAQ = [
  { q: "Is CLOUDLINE a real development?", a: "No. CLOUDLINE is a concept website designed and built by Zenith Dubai. The villas, plots, prices and availability are invented and the photographs are AI-generated. A viewing request goes to Zenith Dubai, who built the site." },
  { q: "How far is it from Dubai?", a: "About two hours by car, the last forty minutes on the mountain road. Ras Al Khaimah airport is about fifty minutes away." },
  { q: "Is it really above the clouds?", a: "On many winter mornings the valleys fill with cloud below the ridge. In summer the air is usually clear, and several degrees cooler than the coast." },
  { q: "Can I change the design?", a: "Plots C and D are sold as shells, so interiors and finishes can be chosen with the architects before handover." },
  { q: "Who looks after the villas?", a: "An estate team keeps the road, gate and water reserve, and can open and heat a villa before you arrive." },
];

export const SECTIONS = [
  { id: "top", label: "Above the clouds" },
  { id: "ridge", label: "The ridge" },
  { id: "villa", label: "The villa" },
  { id: "plan", label: "Plans" },
  { id: "edge", label: "The edge" },
  { id: "materials", label: "Materials" },
  { id: "mountain", label: "The mountain" },
  { id: "availability", label: "Availability" },
  { id: "viewing", label: "Viewing" },
] as const;

export const aed = (n: number) => (n >= 1e6 ? `AED ${(n / 1e6).toFixed(1)}m` : `AED ${n.toLocaleString("en-US")}`);
export const statusLabel: Record<Status, string> = { available: "Available", reserved: "Reserved", sold: "Sold" };
