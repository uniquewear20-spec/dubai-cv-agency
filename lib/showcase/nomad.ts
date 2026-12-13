// NOMAD: a fictional luxury desert outdoor-fashion label. A concept website by Zenith Dubai. The brand,
// products, prices, stock and stores are invented. The product photographs are the client's own originals;
// the scenes were generated for this concept with Seedream 4.5 on Higgsfield (unlimited mode). The shop works in the browser: bag, wishlist,
// search and checkout are real interface; no payment is taken and no order is sent.

import { NEW_PRODUCTS } from "./nomad-catalog";
import { stitched } from "./nomad-thread";

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => (id ? `${CDN}${id}_min.webp` : "");

/** The four looks from the client's own collection, cut out for the runway. */
export const LOOK_CUTS = {
  hoodieBack: "/showcase/nomad/originals/lookhoodie-cut.webp",
  jacket: "/showcase/nomad/originals/lookjacket-cut.webp",
  poloBack: "/showcase/nomad/originals/lookpolo-cut.webp",
  sandSet: "/showcase/nomad/originals/looksand-cut.webp",
};

/** Every photograph, by shot: Higgsfield stills, and the client's own product originals served from /showcase/nomad/products. */
export const PHOTO = {
  heroLand: hf("hf_20261211_225824_ec7d2120-f7bd-47d6-b639-dc995fbd9fc3"),
  heroFigure: hf("hf_20261212_201911_1fdb3d09-05c4-4ea7-b55d-21f3e34940f5"),
  heroMacro: hf("hf_20261212_142442_847292b1-1ff6-4851-8d35-ccc153b5832d"),
  heroMobile: hf("hf_20261212_204018_33ec17f8-0aaa-46b8-a7be-a6455f21d5e8"),
  heroMobileLand: hf("hf_20261211_225829_70d7530d-c09c-43ed-87fa-0a8dcc7910af"),
  hero: hf(""),
  landscape: hf(""),
  hoodieFront: hf("hf_20261213_004827_bfa95533-e2fb-422a-949e-fe79ff72b08e"),
  hoodieBack: hf(""),
  hoodieAngle: hf(""),
  hoodieSandFront: hf(""),
  teeFront: hf("hf_20261212_133957_7650480c-ea51-4f96-a093-4afaffe2f6e5"),
  teeAngle: hf(""),
  poloFront: hf("hf_20261212_134302_fcf5e2b4-25d1-44f1-9013-fdd2316fd67a"),
  poloBack: hf(""),
  poloBlackFront: hf(""),
  jacketFront: hf("hf_20261212_134458_2d7600a3-b2cc-4b16-b2e6-79b29b99b4c3"),
  jacketAngle: hf(""),
  pantsFront: hf("hf_20261212_135010_9bcf6893-5ee8-4ef1-98b0-81f477a9c677"),
  pantsSide: hf(""),
  capFront: hf("hf_20261212_135020_615b9203-62c2-4964-a0e5-3a05b47a11b5"),
  capBack: hf(""),
  capSandFront: hf(""),
  beanieFront: hf("hf_20261212_135728_7aae0486-654c-4ff0-bc81-b80aa2ff3d20"),
  beanieFlat: hf(""),
  backpackFront: hf("hf_20261212_135744_009cb3ac-6951-4a2d-9a3b-48103494d1ca"),
  backpackAngle: hf(""),
  camelMacro: "/showcase/nomad/originals/camel-macro.jpg",
  wordmarkMacro: hf(""),
  giftbox: "/showcase/nomad/originals/packaging.jpg",
  flatlay: hf(""),
  lookHoodieBack: "/showcase/nomad/originals/lookhoodie.jpg",
  lookPoloBack: "/showcase/nomad/originals/lookpolo.jpg",
  lookJacket: "/showcase/nomad/originals/lookjacket.jpg",
  lookSandSet: "/showcase/nomad/originals/looksand.jpg",
  lookTee: hf(""),
  lookCampaign: "/showcase/nomad/originals/campaign.jpg",
  lookWoman: hf(""),
  lookNight: "/showcase/nomad/originals/packaging.jpg",
  craftEmbroidery: "/showcase/nomad/originals/camel-macro.jpg",
  craftMaterials: hf(""),
  // the ambassador in the studio, head to toe and close up
  wornRidgeFull: hf("hf_20261212_190007_794eb587-8554-4617-a18d-bee2610f5750"),
  wornHoodieClose: hf("hf_20261212_190103_e371f4ad-e118-4b49-b032-bfd91e9ba79c"),
  wornShellEditorial: hf("hf_20261212_190119_14734dfc-c87c-446e-adce-4ec625d6dd81"),
  wornShellBack: hf("hf_20261212_190134_638e68f0-a749-4b68-871b-383197ff3150"),
  wornCargoWalk: hf("hf_20261212_190140_b7d7b10c-afe9-4d12-9ef8-67bc6d8c2a12"),
  wornAnorak: hf("hf_20261212_190220_e626025a-024b-444b-8750-d44674f7c424"),
  wornHerShell: hf("hf_20261212_190240_a6df0748-f24a-4b92-ae37-f1f2256e8cfd"),
  legionCap: hf("hf_20261212_190848_db15fda3-8262-429d-ae9b-06dba53c656a"),
};

export type Category = "hoodies" | "t-shirts" | "shirts" | "knitwear" | "jackets" | "pants" | "shorts" | "headwear" | "bags" | "accessories" | "footwear";
export type Gender = "men" | "women" | "unisex";
export type Group = "apparel" | "accessories" | "bags" | "footwear";
export type CollectionId = "new" | "best" | "performance" | "essentials" | "seasonal";
export const CATEGORIES: { id: Category; name: string; line: string }[] = [
  { id: "hoodies", name: "Hoodies", line: "Heavyweight fleece and technical grid fleece" },
  { id: "t-shirts", name: "T-shirts", line: "Heavy jersey, long sleeves and a quick-dry tee" },
  { id: "shirts", name: "Polos and shirts", line: "Piqué with a zip placket, brushed twill" },
  { id: "knitwear", name: "Knitwear", line: "Dense wool for desert nights" },
  { id: "jackets", name: "Jackets", line: "Shells, an anorak, a windbreaker and insulation" },
  { id: "pants", name: "Trousers", line: "Cargo, technical and fleece" },
  { id: "shorts", name: "Shorts", line: "Ripstop and fleece" },
  { id: "headwear", name: "Caps and knits", line: "Structured, technical and rib knit" },
  { id: "bags", name: "Bags", line: "Packs, a crossbody, a duffel and a weekender" },
  { id: "accessories", name: "Accessories", line: "Scarf, gloves, socks and belt" },
  { id: "footwear", name: "Footwear", line: "Runner, outdoor mid and court" },
];

/** The merchandising collections across the categories. */
export const COLLECTIONS: { id: CollectionId; name: string; line: string }[] = [
  { id: "new", name: "New arrivals", line: "The latest pieces, just added" },
  { id: "best", name: "Best sellers", line: "The pieces the collection is built around" },
  { id: "performance", name: "Performance", line: "Technical fabrics and cuts for moving in heat and wind" },
  { id: "essentials", name: "Everyday essentials", line: "The pieces you reach for every day" },
  { id: "seasonal", name: "Desert Winter 26", line: "For the cold that comes after sunset" },
];

export const SIZES_APPAREL = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export const SIZES_ONE = ["One size"] as const;

/** Where the master logo is embroidered onto a photograph: centre and width as fractions of the image. */
/** An embroidered mark laid on a photograph. `thread` matches the thread colour of the embroidery already in the photo. */
export type Mark = { x: number; y: number; w: number; rot?: number; turn?: number; skew?: number; alpha?: number; tone?: "cream" | "ink"; thread?: string; kind?: "lockup" | "camel" | "wordmark" | "text"; /** how it is made: satin embroidery (default), a heat-transfer print or self-colour stitching / pressing */ finish?: "stitch" | "print" | "tonal"; /** for kind "text": the letters to stitch */ text?: string };
/** `fit: "contain"` shows the whole photograph inside the frame over a soft, blurred fill of itself. */
export type Shot = { src: string; alt: string; kind: "front" | "back" | "angle" | "detail" | "worn"; /** the view's name in the gallery, when the kind alone would mislabel it */ name?: string; /** where the logo sits on the garment (used by the embroidery studio, never painted over the photo) */ anchor?: Mark; /** the logo is part of the photograph itself */ baked?: boolean; aspect?: number; marks?: Mark[]; view?: [number, number, number]; fit?: "cover" | "contain" };
export type Colour = { id: string; name: string; hex: string; shots: Shot[]; stock: Record<string, number> };
export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number;
  line: string;
  story: string;
  fabric: string[];
  /** Proposed specification, grouped. Not verified: NOMAD is a concept and nothing has been produced. */
  spec: { title: string; items: string[] }[];
  fit: string;
  care: string[];
  colours: Colour[];
  sizes: readonly string[];
  badge?: string;
  added: number;
  gender?: Gender;
  group?: Group;
  collections?: CollectionId[];
};

/**
 * The front photographs are clean 4K studio recreations of the client's eight originals (generated with Seedream 4.5,
 * unlimited mode, with no lettering); the camel over NOMAD is embroidered on in the browser, small, at the same place on every piece.
 */
const M: Record<string, Mark[]> = {
  // the camel over NOMAD, small, where a sportswear brand puts its mark: left chest, thigh, cap front, cuff, pack front
  hoodie: [{ kind: "lockup", x: 0.616, y: 0.45, w: 0.11 }],
  tee: [{ kind: "lockup", x: 0.6, y: 0.3, w: 0.06 }],
  polo: [{ kind: "lockup", x: 0.7, y: 0.31, w: 0.06, tone: "ink", thread: "#3a2618" }],
  jacket: [{ kind: "lockup", x: 0.665, y: 0.35, w: 0.06, finish: "print" }],
  pants: [{ kind: "lockup", x: 0.6, y: 0.37, w: 0.05 }],
  cap: [{ kind: "lockup", x: 0.52, y: 0.45, w: 0.075 }],
  beanie: [{ kind: "lockup", x: 0.57, y: 0.64, w: 0.065, rot: 6, tone: "ink", thread: "#3a2618" }],
  backpack: [{ kind: "lockup", x: 0.5, y: 0.42, w: 0.062, finish: "stitch", thread: "#bdb19c", alpha: 0.95 }],
  legion: [{ kind: "lockup", x: 0.377, y: 0.41, w: 0.07, rot: 6, tone: "ink", thread: "#3a2618" }],
  wornHoodieClose: [{ kind: "lockup", x: 0.66, y: 0.63, w: 0.07 }],
  wornShellBack: [{ kind: "lockup", x: 0.6, y: 0.36, w: 0.062 }],
  wornCargoWalk: [{ kind: "lockup", x: 0.68, y: 0.26, w: 0.06 }],
  wornAnorak: [{ kind: "lockup", x: 0.55, y: 0.43, w: 0.058 }],
};
/** Crop of a photograph: left, top, size (fractions). None needed for the originals. */
const V: Record<string, [number, number, number] | undefined> = { hoodie: [0.2, 0.3, 0.6] };

// Logos are no longer painted over product photographs: the garments carry them in the photograph itself (generated
// with the official logo as a reference). The old positions stay as anchors for the embroidery studio's preview.
const s = (src: string, alt: string, kind: Shot["kind"], marks?: Mark[], view?: [number, number, number], aspect = 3 / 4): Shot => ({ src, alt, kind, anchor: marks?.[0], marks: marks?.map(stitched), view, aspect });

const CORE: Product[] = [
  {
    slug: "ridge-hoodie",
    name: "Ridge Hoodie",
    category: "hoodies",
    price: 690,
    line: "The one we were built on: 480 gsm fleece, a two-ply hood and the camel on the chest.",
    story: "Cut long in the body and dropped at the shoulder, with a hood lined in the same fleece so it holds its shape in the wind. The camel is embroidered on the chest in parchment thread; the same mark runs large across the back.",
    fabric: ["480 gsm organic cotton fleece, brushed inside", "Two-ply hood, flat drawcords with gunmetal tips", "Flatlock seams, ribbed cuffs and hem", "Embroidered camel and wordmark, 11,000 stitches"],
    spec: [
      { title: "Fabric", items: ["480 gsm heavyweight organic cotton fleece, brushed inside", "Pre-shrunk and enzyme-washed for a soft hand from the first wear"] },
      { title: "Construction", items: ["Flatlock side and sleeve seams, coverstitched hems", "Double-layer hood that holds its shape in the wind", "Kangaroo pocket with a hidden zip pocket for a phone"] },
      { title: "Trims", items: ["2 x 2 rib cuffs and hem with 5% elastane for recovery", "Flat 12 mm drawcords with silver metal tips"] },
      { title: "Embroidery", items: ["Master camel, 7 cm on the left chest, raised cream satin stitch"] },
    ],
    fit: "Relaxed. True to size; size down for a closer fit.",
    care: ["Wash cold, inside out", "Dry flat in the shade", "Iron on the reverse, away from the embroidery"],
    colours: [
      { id: "black", name: "Black", hex: "#141414", shots: [{ ...s(PHOTO.hoodieFront, "The Ridge Hoodie in black, from the front, the camel and NOMAD embroidered on the left chest", "front", M.hoodie, V.hoodie), marks: undefined, baked: true }, s(PHOTO.hoodieBack, "The back of the hoodie", "back"), s(PHOTO.wornHoodieClose, "Worn by the ambassador, close up", "worn", M.wornHoodieClose), s(PHOTO.wornRidgeFull, "The Ridge uniform head to toe: cap, hoodie and cargo pant", "worn", [{ kind: "lockup", x: 0.36, y: 0.255, w: 0.07 }, { kind: "lockup", x: 0.303, y: 0.528, w: 0.055 }], undefined, 9 / 16), s(PHOTO.hoodieAngle, "Three-quarter view showing the hood and drawcords", "angle")], stock: { XS: 3, S: 8, M: 12, L: 0, XL: 4, XXL: 2 } },
    ],
    sizes: SIZES_APPAREL,
    badge: "Signature",
    added: 1,
    gender: "unisex", group: "apparel", collections: ["best", "essentials"],
  },
  {
    slug: "caravan-tee",
    name: "Caravan Tee",
    category: "t-shirts",
    price: 290,
    line: "Heavy, garment-dyed jersey that softens with every wash.",
    story: "A 260 gsm jersey dyed after it is sewn, so every tee comes out a slightly different charcoal. The camel over NOMAD is stitched small on the left chest, as on the hoodie.",
    fabric: ["260 gsm organic cotton jersey, garment-dyed", "Ribbed crew neck, double-needle hems", "Embroidered camel and wordmark"],
    spec: [
      { title: "Fabric", items: ["260 gsm compact combed cotton jersey, garment-dyed"] },
      { title: "Construction", items: ["Side-seamed body that keeps its shape after washing", "2.2 cm rib collar with a taped neck", "Double-needle sleeve and body hems"] },
      { title: "Embroidery", items: ["Camel over NOMAD, small, on the left chest"] },
    ],
    fit: "Relaxed with a dropped shoulder.",
    care: ["Wash cold with dark colours", "Line dry", "Do not tumble dry"],
    colours: [{ id: "charcoal", name: "Charcoal", hex: "#3B3631", shots: [s(PHOTO.teeFront, "The Caravan Tee in charcoal, from the front", "front", M.tee, V.tee), s(PHOTO.teeAngle, "Three-quarter view of the tee", "angle"), s(PHOTO.lookTee, "Worn against a sandstone wall in late sun", "worn")], stock: { XS: 6, S: 10, M: 3, L: 9, XL: 7, XXL: 4 } }],
    sizes: SIZES_APPAREL,
    added: 5,
    gender: "unisex", group: "apparel", collections: ["essentials", "best"],
  },
  {
    slug: "oasis-polo",
    name: "Oasis Polo",
    category: "shirts",
    price: 420,
    line: "Cotton piqué with a short zip placket and tipping you only notice up close.",
    story: "A polo for the hours after the trail: breathable piqué, a zip instead of buttons, thin tipping at the collar and cuffs, and the camel worked large across the back.",
    fabric: ["220 gsm cotton piqué", "Short zip placket with a gunmetal pull", "Tipped collar and cuffs", "Embroidered camel, front and back"],
    spec: [
      { title: "Fabric", items: ["230 gsm mercerised cotton piqué with a soft sheen"] },
      { title: "Construction", items: ["Knitted collar and cuffs with a fine contrast tip", "Short zip placket with a custom metal puller", "Split side hem, longer at the back"] },
      { title: "Embroidery", items: ["Camel on the left chest; large camel across the back"] },
    ],
    fit: "Regular. True to size.",
    care: ["Wash at 30°C", "Dry flat", "Warm iron, avoiding the embroidery"],
    colours: [
      { id: "sand", name: "Sand", hex: "#D6C8AA", shots: [s(PHOTO.poloFront, "The Oasis Polo in sand, from the front", "front", M.polo, V.polo), s(PHOTO.poloBack, "The back of the sand polo", "back"), s(PHOTO.lookPoloBack, "Worn, facing the mountains at dusk", "worn")], stock: { XS: 2, S: 6, M: 9, L: 8, XL: 3, XXL: 1 } },
    ],
    sizes: SIZES_APPAREL,
    added: 4,
    gender: "men", group: "apparel", collections: ["seasonal"],
  },
  {
    slug: "sirocco-shell",
    name: "Sirocco Shell",
    category: "jackets",
    price: 1450,
    line: "A softshell for wind and blown sand, with a collar that zips to the chin.",
    story: "Named for the hot wind that crosses the desert. A three-layer softshell that stops wind and sheds light rain, with a high stand collar, a two-way zip and articulated sleeves that stay put when you climb.",
    fabric: ["Three-layer softshell: windproof, water-repellent, breathable", "Two-way front zip with a storm flap", "Two vertical zip pockets, elasticated cuffs", "Embroidered wordmark, chest camel and sleeve camel"],
    spec: [
      { title: "Fabric", items: ["3-layer ripstop shell with a breathable membrane", "Proposed targets: 20,000 mm water column and 15,000 g/m²/24 h breathability. Not tested."] },
      { title: "Construction", items: ["Fully taped seams and water-resistant zips", "Adjustable hood with a stiffened brim; underarm vents", "Articulated sleeves, adjustable cuffs and a drawcord hem"] },
      { title: "Embroidery", items: ["Camel over NOMAD, small, on the left chest"] },
    ],
    fit: "Regular, with room for a hoodie underneath.",
    care: ["Wash cold on a gentle cycle", "Do not use fabric softener", "Tumble dry low to refresh the water repellency"],
    colours: [{ id: "black", name: "Black", hex: "#141414", shots: [s(PHOTO.jacketFront, "The Sirocco Shell in black, from the front", "front", M.jacket, V.jacket), s(PHOTO.wornShellBack, "From the back, the mark small below the collar", "back", M.wornShellBack), s(PHOTO.wornShellEditorial, "Worn open over a charcoal tee with the rib beanie and the pack", "worn"), s(PHOTO.wornHerShell, "Worn by the ambassador, head to toe", "worn", undefined, undefined, 9 / 16)], stock: { XS: 1, S: 4, M: 5, L: 3, XL: 2, XXL: 0 } }],
    sizes: SIZES_APPAREL,
    badge: "New",
    added: 0,
    gender: "unisex", group: "apparel", collections: ["performance", "best"],
  },
  {
    slug: "shamal-anorak",
    name: "Shamal Anorak",
    category: "jackets",
    price: 1690,
    line: "A pullover shell with a diagonal zip, a funnel neck and one big pocket across the front.",
    story: "Named for the north wind that drives the sand. Cut long and boxy to go over a hoodie, with a funnel neck that zips up to the chin, a hood that tucks into it and a kangaroo pocket under a single-snap storm flap.",
    fabric: ["Matte waterproof shell", "Diagonal half zip to the left chest", "Funnel neck with an integrated hood", "Kangaroo pocket under a snap storm flap", "Embroidered camel and NOMAD above the pocket"],
    spec: [
      { title: "Fabric", items: ["2-layer recycled polyester shell with a breathable membrane", "Proposed targets: 15,000 mm water column and 10,000 g/m²/24 h breathability. Not tested."] },
      { title: "Construction", items: ["Asymmetric zip from the collar to the left chest", "Integrated hood with a single-pull adjuster", "Raglan sleeves, adjustable hook-and-loop cuffs, drawcord hem"] },
      { title: "Embroidery", items: ["Camel over NOMAD, small, on the left chest above the pocket"] },
    ],
    fit: "Oversized. Take your usual size for room over a hoodie.",
    care: ["Wash cold on a gentle cycle", "Do not use fabric softener", "Tumble dry low to refresh the water repellency"],
    colours: [{ id: "black", name: "Black", hex: "#141414", shots: [s(PHOTO.wornAnorak, "The Shamal Anorak in black, worn by the ambassador", "worn", M.wornAnorak)], stock: { XS: 2, S: 5, M: 7, L: 6, XL: 3, XXL: 1 } }],
    sizes: SIZES_APPAREL,
    badge: "New",
    added: -1,
    gender: "unisex", group: "apparel", collections: ["new", "performance", "seasonal"],
  },
  {
    slug: "legion-cap",
    name: "Legion Cap",
    category: "headwear",
    price: 210,
    line: "A ripstop cap with a sun flap that buttons off, for the hours the sun is straight overhead.",
    story: "Six panels of light ripstop, a curved brim, brass-tone eyelets for air and a neck flap that snaps on at the sides when the sun is high and packs flat when it is not.",
    fabric: ["Light cotton-nylon ripstop", "Detachable neck flap on two snaps", "Brass-tone eyelets, tonal top button", "Adjustable shock-cord at the back"],
    spec: [
      { title: "Fabric", items: ["Cotton-nylon ripstop with a water-repellent finish"] },
      { title: "Construction", items: ["Six panels with a soft front", "Removable neck flap, two snaps per side", "Shock-cord adjuster with a cord lock"] },
      { title: "Embroidery", items: ["Camel and NOMAD, centre front"] },
    ],
    fit: "One size, adjustable.",
    care: ["Hand wash cold", "Air dry on a rounded surface"],
    colours: [{ id: "sand", name: "Sand", hex: "#C9B48E", shots: [s(PHOTO.legionCap, "The Legion Cap in sand with its neck flap", "front", M.legion, undefined, 1)], stock: { "One size": 11 } }],
    sizes: SIZES_ONE,
    badge: "New",
    added: -2,
    gender: "unisex", group: "accessories", collections: ["new", "performance"],
  },
  {
    slug: "wadi-cargo",
    name: "Wadi Cargo Pant",
    category: "pants",
    price: 620,
    line: "Technical twill, cargo pockets that close, and cuffs that keep the sand out.",
    story: "A tapered cargo in cotton-nylon twill with bellowed thigh pockets, an articulated knee and ribbed cuffs at the ankle. The camel over NOMAD sits small at the left hip.",
    fabric: ["Cotton-nylon technical twill with stretch", "Elastic waist with a flat drawcord", "Bellowed cargo pockets with flaps", "Articulated knee, ribbed ankle cuffs"],
    spec: [
      { title: "Fabric", items: ["4-way stretch cotton-nylon twill with a water-repellent finish"] },
      { title: "Construction", items: ["Articulated knees and a gusseted crotch for climbing", "Bellowed cargo pockets with magnetic flap closures", "Elastic waist with an inner drawcord; ankle cuffs with toggles"] },
      { title: "Embroidery", items: ["Camel over NOMAD, small, at the left hip"] },
    ],
    fit: "Tapered. True to size.",
    care: ["Wash cold, inside out", "Line dry", "Cool iron if needed"],
    colours: [{ id: "black", name: "Black", hex: "#141414", shots: [s(PHOTO.pantsFront, "The Wadi Cargo Pant in black, from the front", "front", M.pants, V.pants), s(PHOTO.wornCargoWalk, "Worn, walking: the mark small on the left thigh", "worn", M.wornCargoWalk), s(PHOTO.pantsSide, "Side view showing the cargo pocket and cuff", "angle")], stock: { XS: 5, S: 9, M: 11, L: 6, XL: 0, XXL: 3 } }],
    sizes: SIZES_APPAREL,
    added: 3,
    gender: "unisex", group: "apparel", collections: ["best", "performance"],
  },
  {
    slug: "nomad-cap",
    name: "Nomad Cap",
    category: "headwear",
    price: 190,
    line: "Six panels of brushed twill and the camel, front and centre.",
    story: "A structured cap with a curved brim, tonal stitching and an adjustable strap with a gunmetal buckle.",
    fabric: ["Brushed cotton twill", "Six panels, structured front", "Adjustable strap, gunmetal buckle"],
    spec: [
      { title: "Fabric", items: ["Brushed heavyweight cotton twill, six panels"] },
      { title: "Construction", items: ["Structured front with embroidered eyelets", "Cotton sweatband that wicks moisture", "Leather strap with a gunmetal clasp"] },
      { title: "Embroidery", items: ["Master camel, centre front"] },
    ],
    fit: "One size, adjustable.",
    care: ["Spot clean with a damp cloth", "Air dry on a rounded surface"],
    colours: [
      { id: "black", name: "Black", hex: "#141414", shots: [s(PHOTO.capFront, "The Nomad Cap in black", "front", M.cap, V.cap), s(PHOTO.capBack, "The back strap and buckle", "back")], stock: { "One size": 14 } },
    ],
    sizes: SIZES_ONE,
    added: 6,
    gender: "unisex", group: "accessories", collections: ["essentials", "best"],
  },
  {
    slug: "rib-beanie",
    name: "Rib Beanie",
    category: "headwear",
    price: 160,
    line: "Merino rib for cold desert nights, with the wordmark on the cuff.",
    story: "Knitted from fine merino in a deep rib, with a folded cuff carrying the wordmark and a small camel.",
    fabric: ["Extra-fine merino wool", "2 x 2 rib with a folded cuff", "Embroidered wordmark and camel"],
    spec: [
      { title: "Fabric", items: ["Extra-fine merino and cashmere blend, proposed 90/10"] },
      { title: "Construction", items: ["2 x 2 rib with a double-layer folded cuff"] },
      { title: "Embroidery", items: ["Camel and wordmark on the cuff"] },
    ],
    fit: "One size.",
    care: ["Hand wash cold", "Dry flat"],
    colours: [{ id: "sand", name: "Sand", hex: "#D9CCB0", shots: [s(PHOTO.beanieFront, "The Rib Beanie in sand", "front", M.beanie, V.beanie), s(PHOTO.beanieFlat, "Folded, showing the knit and the cuff", "detail"), s(PHOTO.lookWoman, "Worn with the Sirocco Shell", "worn")], stock: { "One size": 9 } }],
    sizes: SIZES_ONE,
    added: 7,
    gender: "unisex", group: "accessories", collections: ["seasonal", "essentials"],
  },
  {
    slug: "caravan-pack",
    name: "Caravan Pack",
    category: "bags",
    price: 1150,
    line: "Smooth black leather, a rounded shape and a laptop sleeve.",
    story: "A rounded leather backpack in smooth matte black, with a top zip, a padded sleeve for a 16-inch laptop and the camel on the front panel.",
    fabric: ["Smooth matte black leather", "Top zip and padded shoulder straps", "Padded 16-inch laptop sleeve", "20 litres"],
    spec: [
      { title: "Fabric", items: ["Smooth full-grain leather body with a matte finish", "Water-repellent lining in 420D nylon"] },
      { title: "Construction", items: ["Padded sleeve for a 16-inch laptop and a quick-access top pocket", "Water-resistant zips; luggage pass-through on the back"] },
      { title: "Embroidery", items: ["Master camel on the front panel"] },
    ],
    fit: "48 x 31 x 15 cm.",
    care: ["Wipe clean with a damp cloth", "Condition the leather twice a year"],
    colours: [{ id: "black", name: "Black", hex: "#141414", shots: [s(PHOTO.backpackFront, "The Caravan Pack in black leather, from the front", "front", M.backpack, V.backpack), s(PHOTO.backpackAngle, "Three-quarter view showing the straps", "angle"), s(PHOTO.lookNight, "By a campfire under the stars", "worn")], stock: { "One size": 4 } }],
    sizes: SIZES_ONE,
    badge: "Few left",
    added: 2,
    gender: "unisex", group: "bags", collections: ["best"],
  },
];

/** The whole collection: the first pieces, then the wider range as its photography lands. */
export const PRODUCTS: Product[] = [...CORE, ...NEW_PRODUCTS];

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;
export const FREE_SHIPPING = 750;

/** Chest and length in centimetres, for the size guide. */
export const SIZE_GUIDE = [
  { size: "XS", chest: 104, length: 68, sleeve: 60 },
  { size: "S", chest: 110, length: 70, sleeve: 62 },
  { size: "M", chest: 116, length: 72, sleeve: 63 },
  { size: "L", chest: 122, length: 74, sleeve: 64 },
  { size: "XL", chest: 128, length: 76, sleeve: 65 },
  { size: "XXL", chest: 134, length: 78, sleeve: 66 },
];

export const DELIVERY = [
  { id: "standard", name: "Standard delivery, UAE", note: "2 to 3 working days", price: 0 },
  { id: "express", name: "Express, Dubai and Abu Dhabi", note: "Next day, order by 6 pm", price: 45 },
  { id: "gcc", name: "GCC delivery", note: "4 to 6 working days", price: 95 },
];

/** The photographs that exist for a colour (missing ones are skipped), or its first slot as a placeholder. */
export const shotsOf = (c: Colour) => {
  const real = c.shots.filter((x) => x.src);
  return real.length ? real : c.shots.slice(0, 1);
};

/** Shown with every specification: these are design proposals for a concept, not production data. */
export const SPEC_NOTE = "Proposed specification for a concept brand. NOMAD has not produced, tested or certified any garment; weights, fabrics and performance figures are design targets only.";

/** What every NOMAD piece shares, so the collection reads as one. */
export const DESIGN_LANGUAGE = [
  { name: "One camel", text: "The emblem comes from a single master file, traced from the original embroidered patch. Same proportions, same cream satin stitch, same placement rules on every piece." },
  { name: "The horizon line", text: "A two-millimetre honey tipping where a collar, cuff or neck tape meets the body: the line the camel walks along, carried into the clothes." },
  { name: "Matte black hardware", text: "Drawcord tips, zip pullers and clasps in matte black metal, cast with a small notch the width of the horizon line." },
  { name: "Three colours", text: "Black, charcoal and sand, dyed to sit together, so any two pieces from the collection can be worn as a set." },
];

export const FAQ = [
  { q: "Is NOMAD a real brand?", a: "No. NOMAD is a concept website designed and built by Zenith Dubai to show what a luxury fashion store can be. The brand, clothes, prices and stock are invented and the photographs are AI-generated. Nothing can be bought and no payment is taken." },
  { q: "How does sizing run?", a: "Hoodies and tees are cut relaxed with a dropped shoulder; polos, jackets and pants are regular. Each product page has its own fit note and the size guide gives chest, length and sleeve in centimetres and inches." },
  { q: "What does delivery cost?", a: "Standard delivery in the UAE would be free on every order, express delivery in Dubai and Abu Dhabi AED 45, and GCC delivery AED 95, free over AED 750." },
  { q: "Can I return something?", a: "Within 30 days, unworn and with its tags, in the original box. Returns in the UAE would be collected from your door for free." },
  { q: "How should I care for the embroidery?", a: "Wash inside out in cold water and never iron directly on the stitching. The embroidery is made to outlast the garment." },
];
