// NOMAD: a fictional luxury desert outdoor-fashion label. A concept website by Zenith Dubai. The brand,
// products, prices, stock and stores are invented. The product photographs are the client's own originals;
// the scenes were generated for this concept with Seedream 4.5 on Higgsfield (unlimited mode). The shop works in the browser: bag, wishlist,
// search and checkout are real interface; no payment is taken and no order is sent.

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
  heroFigure: "/showcase/nomad/originals/campaign.jpg",
  heroMacro: hf("hf_20261212_142442_847292b1-1ff6-4851-8d35-ccc153b5832d"),
  heroMobile: "/showcase/nomad/originals/campaign.jpg",
  heroMobileLand: hf("hf_20261211_225829_70d7530d-c09c-43ed-87fa-0a8dcc7910af"),
  hero: hf(""),
  landscape: hf(""),
  hoodieFront: hf("hf_20261212_133845_39cc6737-890e-44e8-b18d-4336c744a226"),
  hoodieBack: hf(""),
  hoodieAngle: hf(""),
  hoodieSandFront: hf(""),
  teeFront: "/showcase/nomad/products/tee.jpg",
  teeAngle: hf(""),
  poloFront: "/showcase/nomad/products/polo.jpg",
  poloBack: hf(""),
  poloBlackFront: hf(""),
  jacketFront: "/showcase/nomad/products/jacket.jpg",
  jacketAngle: hf(""),
  pantsFront: "/showcase/nomad/products/pants.jpg",
  pantsSide: hf(""),
  capFront: "/showcase/nomad/products/cap.jpg",
  capBack: hf(""),
  capSandFront: hf(""),
  beanieFront: "/showcase/nomad/products/beanie.jpg",
  beanieFlat: hf(""),
  backpackFront: "/showcase/nomad/products/backpack.jpg",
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
};

export type Category = "hoodies" | "t-shirts" | "polos" | "jackets" | "pants" | "accessories";
export const CATEGORIES: { id: Category; name: string; line: string }[] = [
  { id: "hoodies", name: "Hoodies", line: "Heavyweight fleece, brushed inside" },
  { id: "t-shirts", name: "T-shirts", line: "Garment-dyed jersey" },
  { id: "polos", name: "Polos", line: "Piqué with a zip placket" },
  { id: "jackets", name: "Jackets", line: "Technical shells for wind and sand" },
  { id: "pants", name: "Pants", line: "Cargo cut, cuffed at the ankle" },
  { id: "accessories", name: "Accessories", line: "Caps, knits and the pack" },
];

export const SIZES_APPAREL = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export const SIZES_ONE = ["One size"] as const;

/** Where the master logo is embroidered onto a photograph: centre and width as fractions of the image. */
/** An embroidered mark laid on a photograph. `thread` matches the thread colour of the embroidery already in the photo. */
export type Mark = { x: number; y: number; w: number; rot?: number; turn?: number; skew?: number; alpha?: number; tone?: "cream" | "ink"; thread?: string; kind?: "lockup" | "camel" | "wordmark" };
export type Shot = { src: string; alt: string; kind: "front" | "back" | "angle" | "detail" | "worn"; aspect?: number; marks?: Mark[]; view?: [number, number, number] };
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
};

/**
 * The front photographs are the client's own originals (4x upscale, original lettering replaced by the NOMAD
 * wordmark in the same place, framed 3:4), so nothing is laid on top of them. Kept for added shots.
 */
const M: Record<string, Mark[]> = {
  // 4K studio photograph; the client's camel and NOMAD letters where the original has them (mapped from the tile)
  hoodie: [
    { kind: "camel", x: 0.5937, y: 0.5412, w: 0.0644 },
    { kind: "wordmark", x: 0.5926, y: 0.5754, w: 0.088 },
    { kind: "wordmark", x: 0.669, y: 0.768, w: 0.066, rot: 13 },
  ],
  tee: [], polo: [], jacket: [], pants: [], cap: [], beanie: [], backpack: [],
};
/** Crop of a photograph: left, top, size (fractions). None needed for the originals. */
const V: Record<string, [number, number, number] | undefined> = { hoodie: [0.2, 0.3, 0.6] };

const s = (src: string, alt: string, kind: Shot["kind"], marks?: Mark[], view?: [number, number, number], aspect = 3 / 4): Shot => ({ src, alt, kind, marks, view, aspect });

export const PRODUCTS: Product[] = [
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
      { id: "black", name: "Black", hex: "#141414", shots: [s(PHOTO.hoodieFront, "The Ridge Hoodie in black, from the front", "front", M.hoodie, V.hoodie), s(PHOTO.hoodieBack, "The back of the hoodie", "back"), s(PHOTO.hoodieAngle, "Three-quarter view showing the hood and drawcords", "angle"), s(PHOTO.lookHoodieBack, "Worn above the sea at golden hour", "worn")], stock: { XS: 3, S: 8, M: 12, L: 0, XL: 4, XXL: 2 } },
    ],
    sizes: SIZES_APPAREL,
    badge: "Signature",
    added: 1,
  },
  {
    slug: "caravan-tee",
    name: "Caravan Tee",
    category: "t-shirts",
    price: 290,
    line: "Heavy, garment-dyed jersey that softens with every wash.",
    story: "A 260 gsm jersey dyed after it is sewn, so every tee comes out a slightly different charcoal. The camel sits centred on the chest, a little larger than on the hoodie.",
    fabric: ["260 gsm organic cotton jersey, garment-dyed", "Ribbed crew neck, double-needle hems", "Embroidered camel and wordmark"],
    spec: [
      { title: "Fabric", items: ["260 gsm compact combed cotton jersey, garment-dyed"] },
      { title: "Construction", items: ["Side-seamed body that keeps its shape after washing", "2.2 cm rib collar with a taped neck", "Double-needle sleeve and body hems"] },
      { title: "Embroidery", items: ["Master camel and wordmark, centre chest"] },
    ],
    fit: "Relaxed with a dropped shoulder.",
    care: ["Wash cold with dark colours", "Line dry", "Do not tumble dry"],
    colours: [{ id: "charcoal", name: "Charcoal", hex: "#3B3631", shots: [s(PHOTO.teeFront, "The Caravan Tee in charcoal, from the front", "front", M.tee, V.tee), s(PHOTO.teeAngle, "Three-quarter view of the tee", "angle"), s(PHOTO.lookTee, "Worn against a sandstone wall in late sun", "worn")], stock: { XS: 6, S: 10, M: 3, L: 9, XL: 7, XXL: 4 } }],
    sizes: SIZES_APPAREL,
    added: 5,
  },
  {
    slug: "oasis-polo",
    name: "Oasis Polo",
    category: "polos",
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
      { title: "Embroidery", items: ["Wordmark on the chest, camel on the sleeve"] },
    ],
    fit: "Regular, with room for a hoodie underneath.",
    care: ["Wash cold on a gentle cycle", "Do not use fabric softener", "Tumble dry low to refresh the water repellency"],
    colours: [{ id: "black", name: "Black", hex: "#141414", shots: [s(PHOTO.jacketFront, "The Sirocco Shell in black, from the front", "front", M.jacket, V.jacket), s(PHOTO.jacketAngle, "Three-quarter view of the jacket", "angle"), s(PHOTO.lookJacket, "Worn in a canyon at dusk", "worn")], stock: { XS: 1, S: 4, M: 5, L: 3, XL: 2, XXL: 0 } }],
    sizes: SIZES_APPAREL,
    badge: "New",
    added: 0,
  },
  {
    slug: "wadi-cargo",
    name: "Wadi Cargo Pant",
    category: "pants",
    price: 620,
    line: "Technical twill, cargo pockets that close, and cuffs that keep the sand out.",
    story: "A tapered cargo in cotton-nylon twill with bellowed thigh pockets, an articulated knee and ribbed cuffs at the ankle. The camel sits on the left pocket.",
    fabric: ["Cotton-nylon technical twill with stretch", "Elastic waist with a flat drawcord", "Bellowed cargo pockets with flaps", "Articulated knee, ribbed ankle cuffs"],
    spec: [
      { title: "Fabric", items: ["4-way stretch cotton-nylon twill with a water-repellent finish"] },
      { title: "Construction", items: ["Articulated knees and a gusseted crotch for climbing", "Bellowed cargo pockets with magnetic flap closures", "Elastic waist with an inner drawcord; ankle cuffs with toggles"] },
      { title: "Embroidery", items: ["Camel on the left cargo pocket"] },
    ],
    fit: "Tapered. True to size.",
    care: ["Wash cold, inside out", "Line dry", "Cool iron if needed"],
    colours: [{ id: "black", name: "Black", hex: "#141414", shots: [s(PHOTO.pantsFront, "The Wadi Cargo Pant in black, from the front", "front", M.pants, V.pants), s(PHOTO.pantsSide, "Side view showing the cargo pocket and cuff", "angle")], stock: { XS: 5, S: 9, M: 11, L: 6, XL: 0, XXL: 3 } }],
    sizes: SIZES_APPAREL,
    added: 3,
  },
  {
    slug: "nomad-cap",
    name: "Nomad Cap",
    category: "accessories",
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
  },
  {
    slug: "rib-beanie",
    name: "Rib Beanie",
    category: "accessories",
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
  },
  {
    slug: "caravan-pack",
    name: "Caravan Pack",
    category: "accessories",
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
  },
];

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
