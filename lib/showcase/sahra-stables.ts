// SAHRA STABLES ESTATE: a fictional equestrian estate on the desert edge outside Dubai, offered for sale.
// A concept website by Zenith Dubai. The estate, its sizes, the plan and the sale are invented; the
// drive times are rough figures for the Al Qudra area, outside rush hour.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261127_181534_3f8d98a8-5b05-4a13-a9ba-c14d7956a74c"),
  heroTall: hf("hf_20261127_181555_825ef4b6-c795-4808-a6e7-be4f9c5e2ddc"),
  avenue: hf("hf_20261129_132159_f68c6e05-9d4c-4894-a2e7-f72ccb7049f8"),
  great: hf("hf_20261129_132244_656a9a2c-047e-435b-bbf0-e345ac57d122"),
  stables: hf("hf_20261129_132947_4c9ce2df-142f-4d63-81fd-2533666cdf89"),
  arena: hf("hf_20261129_140018_623713a8-e36b-4a77-a2ea-c1bda6e718d1"),
  court: hf("hf_20261129_140130_f2040d7b-8b84-461f-9960-7ed0f897ddea"),
  dunes: hf("hf_20261129_142706_f550df60-ad0f-4382-8906-5edce6feed35"),
  drone: hf("hf_20261129_142727_0033a7d6-e533-4ca6-863e-390d56b8879a"),
};
export const ROOMS = crop("hf_20261129_133009_9b0119c2-035a-4041-9eb7-d9f9b219428b", 2720, 1536, [[0, 0, 1346, 753], [1375, 0, 1345, 753], [0, 782, 1346, 754], [1375, 782, 1345, 754]]);
export const MATERIALS = crop("hf_20261129_133711_17d5c256-ca3a-4c8f-9b63-7d399741a365", 2048, 2048, [[26, 25, 983, 986], [1038, 26, 983, 985], [26, 1037, 984, 982], [1039, 1037, 983, 982]]);

export const FACTS = [
  { v: "18", u: "hectares", d: "of paddock, garden and desert edge" },
  { v: "5", u: "bedrooms", d: "in a single-storey house of 1,150 m²" },
  { v: "12", u: "stables", d: "with two wash bays and a tack room" },
  { v: "60 × 30", u: "metres", d: "covered arena with a viewing gallery" },
];

/** Places on the drone photograph (2720 x 1536), as percentages. */
export const PLACES = [
  { id: "house", name: "The house", x: 33, y: 52, img: IMG.great, alt: "The great room opening onto the veranda, with a long oak table and leather sofas", text: "A single-storey house of rammed earth and lime render, 1,150 m² under a deep timber veranda. Five bedrooms around a courtyard of ghaf and olive trees." },
  { id: "court", name: "The courtyard", x: 46, y: 66, img: IMG.court, alt: "A groom washing a grey horse in the courtyard beside an olive tree", text: "210 m² of shade between the house and the stable yard, planted with olives and ghaf. The horses come through on their way to the wash bays." },
  { id: "stables", name: "The stable block", x: 69, y: 54, img: IMG.stables, alt: "The stable aisle under rammed-earth arches, a chestnut horse looking out of its box", text: "Twelve boxes of four by four metres under tall arches that catch the north wind, with a tack room, a feed room and a groom's flat." },
  { id: "barn", name: "The shaded barn and arena", x: 66, y: 39, img: IMG.arena, alt: "A rider schooling a chestnut horse in the covered arena, light falling through the roof", text: "A long shade barn for turnout in summer, and beside it the covered arena of 60 by 30 metres, with a sand and fibre surface and a gallery for twenty." },
  { id: "paddocks", name: "The paddocks", x: 86, y: 75, img: IMG.hero, alt: "A grey and a chestnut horse grazing in a green paddock with white rails", text: "Seven paddocks with post-and-rail fencing, irrigated from the estate's own well and treated water, green from November to May." },
  { id: "track", name: "The desert track", x: 23, y: 33, img: IMG.dunes, alt: "Two riders cantering along the crest of a red dune at sunset, the estate behind them", text: "A private track of 2.4 km leaves the gate and climbs into the dunes, for a ride at sunrise before the heat." },
];

/** The house plan (1000 x 520 units). Areas in square metres. */
export type Room = { id: string; name: string; m2: number; x: number; y: number; w: number; h: number; img?: string; alt?: string; note: string; open?: boolean };
export const PLAN: Room[] = [
  { id: "majlis", name: "Majlis", m2: 62, x: 40, y: 40, w: 220, h: 200, note: "For guests, with its own entrance from the veranda." },
  { id: "great", name: "Great room", m2: 140, x: 260, y: 40, w: 340, h: 200, img: IMG.great, alt: "The great room with a long oak table, leather sofas and the veranda beyond", note: "Living and dining under a timber ceiling, opening its full width to the veranda." },
  { id: "kitchen", name: "Kitchen", m2: 48, x: 600, y: 40, w: 160, h: 200, img: ROOMS[1], alt: "A kitchen of oak cabinets with a long stone island and copper pans", note: "Oak, a long stone island and a pantry behind." },
  { id: "principal", name: "Principal suite", m2: 96, x: 760, y: 40, w: 200, h: 200, img: ROOMS[0], alt: "A low oak bed in linen, shutters open onto the paddocks", note: "Bedroom, dressing room and a bathroom with a carved stone bath facing the dunes." },
  { id: "bed2", name: "Bedroom 2", m2: 42, x: 40, y: 240, w: 150, h: 200, note: "With its own bathroom." },
  { id: "bed3", name: "Bedroom 3", m2: 38, x: 190, y: 240, w: 140, h: 200, note: "With its own bathroom." },
  { id: "court", name: "Courtyard", m2: 210, x: 330, y: 240, w: 300, h: 200, img: IMG.court, alt: "The courtyard with an olive tree, a stone bench and a grey horse", note: "Open to the sky, planted with ghaf and olive.", open: true },
  { id: "bed4", name: "Bedroom 4", m2: 40, x: 630, y: 240, w: 160, h: 200, note: "With its own bathroom." },
  { id: "bath", name: "Bedroom 5", m2: 44, x: 790, y: 240, w: 170, h: 200, img: ROOMS[3], alt: "A carved stone bathtub before a window onto the dunes", note: "The guest suite, with the stone bath and a window onto the dunes." },
  { id: "veranda", name: "Veranda", m2: 120, x: 40, y: 440, w: 920, h: 50, note: "Three metres deep, on bronze columns, the length of the house.", open: true },
];

export const DAY = [
  { t: "06:00", d: "Breakfast for the horses, and coffee on the veranda while they eat." },
  { t: "06:45", d: "Out of the gate and up the desert track before the sand warms." },
  { t: "09:00", d: "Wash bays, then turnout under the shade barn." },
  { t: "11:00", d: "The farrier, the vet or nothing at all." },
  { t: "16:30", d: "Schooling in the arena as the light comes in low through the roof." },
  { t: "18:00", d: "Hay in, doors open to the evening wind, supper in the courtyard." },
];

export const PLACES_NEAR = [
  { name: "Downtown Dubai", t: "About 45 minutes" },
  { name: "Al Maktoum International Airport", t: "About 30 minutes" },
  { name: "Dubai International Airport", t: "About 50 minutes" },
  { name: "Abu Dhabi", t: "About 1 hour 15 minutes" },
];

export const VISITS = [
  { id: "tour", name: "The estate tour", mins: 90, times: ["09:00", "15:30"] },
  { id: "ride", name: "Tour and a ride on the dunes", mins: 180, times: ["06:30"] },
  { id: "video", name: "A video call from the estate", mins: 45, times: ["11:00", "19:00"] },
];

export const FAQ = [
  { q: "Is SAHRA STABLES a real estate?", a: "No. SAHRA STABLES ESTATE is a concept website designed by Zenith Dubai to show what a site for a significant property can do. The estate, its plan, sizes and sale are invented, and the photographs are AI-generated. Requests go to Zenith Dubai." },
  { q: "Is the estate for sale or to rent?", a: "In this concept the estate is offered for sale with vacant possession, and the price is given on application to buyers who have visited." },
  { q: "Do the horses stay?", a: "None are included. The estate manager and two grooms would be happy to stay on, and the feed and hay contracts can be passed on." },
  { q: "Where does the water come from?", a: "From the estate's own well and a supply of treated water for irrigation, with tanks holding two weeks for the house and the stables." },
  { q: "Can I ride on the visit?", a: "Yes, on the morning visit, if you bring your own hat and boots. The ride is at walk and trot, with the estate manager." },
];
