// NOMAD: a fictional desert outdoor-fashion label, a concept website by Zenith Dubai. The brand, the pieces, prices and
// stock are invented. The shop works in the browser: bag, saved pieces, search and checkout are real interface; no
// payment is taken and no order is sent. Specifications are design proposals: nothing has been produced or tested.
//
// The range is one tight wardrobe of twenty-six pieces, ordered by the hour of a desert day you would reach for them.

export type Category = "outerwear" | "fleece" | "tops" | "trousers" | "headwear" | "footwear" | "bags";
export type Wearer = "men" | "women" | "unisex";
export type HourId = "first-light" | "noon" | "afternoon" | "dusk" | "night";
export type CollectionId = "new" | "best" | "outdoor" | "everyday" | "winter";

export const CATEGORIES: { id: Category; name: string; line: string }[] = [
  { id: "outerwear", name: "Outerwear", line: "Two shells, an anorak, an insulated jacket and a heavy overshirt" },
  { id: "fleece", name: "Hoodies and knits", line: "Heavy fleece, grid fleece and dense wool" },
  { id: "tops", name: "Tee and polo", line: "Garment-dyed jersey and cotton piqué" },
  { id: "trousers", name: "Trousers", line: "The Wadi cargo, tapered or wide" },
  { id: "headwear", name: "Caps, beanies and scarf", line: "For the sun at noon and the cold at night" },
  { id: "footwear", name: "Footwear", line: "A runner, a mid boot and a court shoe" },
  { id: "bags", name: "Bags", line: "Two packs, a crossbody, a duffel and a weekender" },
];

/** The hours of the day, with the sky each one is shown against: top, middle and horizon. */
export const HOURS: { id: HourId; name: string; clock: string; line: string; sky: [string, string, string]; /** the piece shown large in the shop */ lead: string }[] = [
  { id: "first-light", name: "First light", clock: "05:40", line: "Cool air, long shadows. Layers that come off as the sun climbs.", sky: ["#7e90a4", "#c9b9ad", "#efcfa9"], lead: "haboob-windbreaker" },
  { id: "noon", name: "Noon", clock: "12:20", line: "Shade and air. The lightest pieces and a cap with a neck flap.", sky: ["#a9bccb", "#d9dfe0", "#efe7d9"], lead: "oasis-polo" },
  { id: "afternoon", name: "Late afternoon", clock: "16:30", line: "Heat leaving the sand. Twill, cargo and a bag for the road.", sky: ["#a8b0b3", "#dcc7a8", "#dba770"], lead: "wadi-cargo" },
  { id: "dusk", name: "Dusk", clock: "18:10", line: "The hour the temperature drops. Fleece and wool.", sky: ["#6d7f98", "#b99a91", "#e39a63"], lead: "ridge-hoodie" },
  { id: "night", name: "Night", clock: "21:30", line: "Wind and cold. Shells, insulation, a scarf that wraps twice.", sky: ["#3c536e", "#6f879f", "#a9b8c4"], lead: "sirocco-shell" },
];

export const COLLECTIONS: { id: CollectionId; name: string; line: string }[] = [
  { id: "new", name: "New", line: "The latest pieces" },
  { id: "best", name: "The core", line: "The pieces the range is built around" },
  { id: "outdoor", name: "Outdoor", line: "Shells, grid fleece, trail footwear and packs" },
  { id: "everyday", name: "Every day", line: "The ones you reach for without thinking" },
  { id: "winter", name: "Desert winter", line: "For the cold that comes after sunset" },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
const HER = ["XS", "S", "M", "L", "XL"] as const;
const SHOES = ["39", "40", "41", "42", "43", "44", "45", "46"] as const;
export const ONE = "One size";

export type Piece = {
  slug: string;
  name: string;
  category: Category;
  wearer: Wearer;
  hour: HourId;
  price: number;
  /** one line for lists */
  line: string;
  story: string;
  spec: { title: string; items: string[] }[];
  fit: string;
  care: string[];
  colour: { id: string; name: string; hex: string };
  sizes: readonly string[];
  stock: Record<string, number>;
  /** photographs (keys in photos.ts), the first leads */
  views: string[];
  /** the photograph that is also offered without its ground */
  stand: string;
  /** how the official mark is made into this piece */
  mark: { how: string; where: string; view: string };
  collections: CollectionId[];
  badge?: string;
  /** newest first */
  added: number;
};

const stock = (sizes: readonly string[], seed: number): Record<string, number> => Object.fromEntries(sizes.map((s, i) => [s, ((seed * 7 + i * 5) % 13) + (i === sizes.length - 1 ? 0 : 1)]));
const one = (n: number) => ({ sizes: [ONE] as readonly string[], stock: { [ONE]: n } });
const run = (sizes: readonly string[], seed: number) => ({ sizes, stock: stock(sizes, seed) });
const BLACK = { id: "black", name: "Black", hex: "#17150f" };
const CHARCOAL = { id: "charcoal", name: "Charcoal", hex: "#3f3d3c" };
const SAND = { id: "sand", name: "Sand", hex: "#cbb692" };
const BONE = { id: "bone", name: "Bone", hex: "#ebe4d6" };
const OLIVE = { id: "olive", name: "Olive", hex: "#57533a" };
const ESPRESSO = { id: "espresso", name: "Espresso", hex: "#43281b" };

export const PIECES: Piece[] = [
  /* first light */
  {
    slug: "dune-runner", name: "Dune Runner", category: "footwear", wearer: "unisex", hour: "first-light", price: 890,
    line: "Sand suede over cream mesh, on a sole shaped like a ridge line.",
    story: "NOMAD’s first shoe. A low running shape in sand suede over cream mesh, on a cream foam midsole whose side wall rises and falls the way a dune does, with a gum rubber outsole.",
    spec: [{ title: "Upper", items: ["Suede overlays on engineered mesh", "Padded collar, webbing pull loop"] }, { title: "Sole", items: ["Sculpted foam midsole", "Gum rubber outsole"] }],
    fit: "True to size. Between sizes, go up.", care: ["Brush the suede dry", "Spot clean the mesh with cold water"],
    colour: SAND, ...run(SHOES, 24), views: ["dune-runner-side", "dune-runner-light", "dune-runner-heel", "dune-runner-sole", "dune-runner-inner", "dune-runner-air"], stand: "dune-runner-side",
    mark: { how: "The camel, stitched in ivory thread", where: "On the suede at the heel, both sides", view: "dune-runner-heel" }, collections: ["new", "outdoor", "best"], badge: "New", added: 1,
  },
  {
    slug: "haboob-windbreaker", name: "Haboob Windbreaker", category: "outerwear", wearer: "unisex", hour: "first-light", price: 990,
    line: "Crinkled nylon in bone and black that packs into its own chest pocket.",
    story: "Named for the wall of sand a desert wind can raise. A light, crinkled nylon shell with a black yoke over a bone body, an elastic-bound hood and a zip pocket it folds into.",
    spec: [{ title: "Cloth", items: ["Crinkled matte nylon, about 60 gsm"] }, { title: "Make", items: ["Full-length zip with a matte black puller", "Elastic-bound hood and cuffs, drawcord hem", "Chest pocket that doubles as its pouch"] }],
    fit: "Regular. Size up to wear it over a hoodie.", care: ["Wash cold, inside out", "Line dry"],
    colour: { id: "bone", name: "Bone and black", hex: "#d9cfbb" }, ...run(SIZES, 8), views: ["haboob-windbreaker-front", "haboob-windbreaker-back", "haboob-windbreaker-folded", "haboob-windbreaker-zip"], stand: "haboob-windbreaker-front",
    mark: { how: "The full signature as a matte heat transfer", where: "Left chest, on the black yoke, with NOMAD across the back", view: "haboob-windbreaker-back" }, collections: ["new", "outdoor", "best"], added: 6,
  },
  {
    slug: "erg-hoodie", name: "Erg Technical Hoodie", category: "fleece", wearer: "unisex", hour: "first-light", price: 790,
    line: "Grid fleece with a close scuba hood, thumbholes and a bonded chest pocket.",
    story: "For the cold hour before the sun is up: a grid fleece that holds warm air in its squares, a close hood that stays put under a shell, and long cuffs with thumbholes.",
    spec: [{ title: "Cloth", items: ["Grid fleece, about 280 gsm"] }, { title: "Make", items: ["Flat seams", "Bonded vertical chest pocket", "Long cuffs with thumbholes, bound hem"] }],
    fit: "Close. Size up to layer over a tee and a long-sleeve.", care: ["Wash cold", "Do not tumble dry", "Do not iron"],
    colour: CHARCOAL, ...run(SIZES, 3), views: ["erg-hoodie-front", "erg-hoodie-back", "erg-hoodie-pocket"], stand: "erg-hoodie-front",
    mark: { how: "The full signature, stitched in ivory", where: "Left chest, beside the pocket, with a small camel under the hood", view: "erg-hoodie-front" }, collections: ["outdoor"], added: 9,
  },
  {
    slug: "nomad-cap", name: "Nomad Cap", category: "headwear", wearer: "unisex", hour: "first-light", price: 190,
    line: "Six panels of brushed twill and the signature, front and centre.",
    story: "A structured cap in brushed cotton twill with a curved brim, tonal stitching and an adjustable strap.",
    spec: [{ title: "Cloth", items: ["Brushed heavyweight cotton twill"] }, { title: "Make", items: ["Six panels, structured front", "Curved brim, stitched eyelets", "Adjustable strap"] }],
    fit: "One size, adjustable.", care: ["Spot clean with a damp cloth", "Air dry on a rounded surface"],
    colour: BLACK, ...one(14), views: ["nomad-cap-front", "nomad-cap-mark"], stand: "nomad-cap-front",
    mark: { how: "The full signature, stitched across the front seam", where: "Centre front", view: "nomad-cap-mark" }, collections: ["everyday", "best"], added: 20,
  },
  {
    slug: "falcon-crossbody", name: "Falcon Crossbody", category: "bags", wearer: "unisex", hour: "first-light", price: 520,
    line: "A curved canvas sling with brown leather ends, worn across the chest.",
    story: "For what you need close at hand: a curved canvas sling with leather trim, a long top zip and a slim pocket in front.",
    spec: [{ title: "Cloth", items: ["Dense canvas body, brown leather trim"] }, { title: "Make", items: ["Two zips with matte black pullers", "Webbing strap with a side-release buckle"] }, { title: "Size", items: ["About 3 litres, 30 x 16 x 8 cm"] }],
    fit: "One size.", care: ["Spot clean", "Condition the leather now and then"],
    colour: SAND, ...one(9), views: ["falcon-crossbody-flat", "falcon-crossbody-front", "falcon-crossbody-zip", "falcon-crossbody-back"], stand: "falcon-crossbody-flat",
    mark: { how: "The full signature, stitched in espresso", where: "Centre front, below the zips", view: "falcon-crossbody-zip" }, collections: ["new", "everyday"], added: 4,
  },

  /* noon */
  {
    slug: "legion-cap", name: "Legion Cap", category: "headwear", wearer: "unisex", hour: "noon", price: 210,
    line: "A light cap with a sun flap that snaps off.",
    story: "For the hours the sun is straight overhead: light cloth, a stitched brim, brass eyelets for air and a neck flap that snaps on at the sides and packs flat when you do not need it.",
    spec: [{ title: "Cloth", items: ["Light cotton and nylon"] }, { title: "Make", items: ["Removable neck flap on snaps", "Brass eyelets, covered top button", "Shock-cord adjuster"] }],
    fit: "One size, adjustable.", care: ["Hand wash cold", "Air dry on a rounded surface"],
    colour: SAND, ...one(11), views: ["legion-cap-front", "legion-cap-mark"], stand: "legion-cap-front",
    mark: { how: "The full signature, stitched in espresso", where: "On the front panel, between the seams", view: "legion-cap-mark" }, collections: ["new", "outdoor"], added: 5,
  },
  {
    slug: "caravan-tee", name: "Caravan Tee", category: "tops", wearer: "unisex", hour: "noon", price: 290,
    line: "Heavy, garment-dyed jersey that softens with every wash.",
    story: "A dense cotton jersey, dyed after it is sewn so no two come out quite the same charcoal. Cut boxy, with a ribbed collar that keeps its shape.",
    spec: [{ title: "Cloth", items: ["Combed cotton jersey, about 260 gsm, garment-dyed"] }, { title: "Make", items: ["Ribbed collar with a taped neck", "Side-seamed body", "Double-stitched hems"] }],
    fit: "Relaxed, with a dropped shoulder.", care: ["Wash cold with dark colours", "Line dry"],
    colour: CHARCOAL, ...run(SIZES, 5), views: ["caravan-tee-front", "caravan-tee-mark", "caravan-tee-neck"], stand: "caravan-tee-front",
    mark: { how: "The full signature, stitched in ivory", where: "Left chest", view: "caravan-tee-mark" }, collections: ["everyday", "best"], added: 19,
  },
  {
    slug: "oasis-polo", name: "Oasis Polo", category: "tops", wearer: "men", hour: "noon", price: 420,
    line: "Cotton piqué with a short zip and fine black tipping.",
    story: "A polo for the hours after the trail: breathable piqué, a short zip instead of buttons, and thin black tipping at the collar and cuffs.",
    spec: [{ title: "Cloth", items: ["Cotton piqué, about 230 gsm"] }, { title: "Make", items: ["Knitted collar and cuffs with black tipping", "Short zip placket", "Split hem"] }],
    fit: "Regular. True to size.", care: ["Wash at 30°C", "Dry flat"],
    colour: SAND, ...run(SIZES, 12), views: ["oasis-polo-front", "oasis-polo-mark", "oasis-polo-collar"], stand: "oasis-polo-front",
    mark: { how: "The full signature, stitched in espresso", where: "Left chest", view: "oasis-polo-mark" }, collections: ["everyday"], added: 18,
  },
  {
    slug: "medina-court", name: "Medina Court", category: "footwear", wearer: "unisex", hour: "noon", price: 790,
    line: "Bone leather and sand suede on a stitched cupsole.",
    story: "The everyday shoe: smooth bone leather with sand suede at the toe and heel, waxed cotton laces, and a cupsole stitched all the way round.",
    spec: [{ title: "Upper", items: ["Smooth leather with suede overlays", "Perforated toe, waxed cotton laces"] }, { title: "Sole", items: ["Rubber cupsole with a stitched welt"] }],
    fit: "True to size.", care: ["Wipe the leather clean", "Brush the suede dry"],
    colour: BONE, ...run(SHOES, 26), views: ["medina-court-front", "medina-court-side", "medina-court-heel", "medina-court-toe"], stand: "medina-court-front",
    mark: { how: "Stitched on the suede heel, in brass foil on the leather", where: "Heel, tongue and side", view: "medina-court-heel" }, collections: ["new", "everyday", "best"], added: 3,
  },
  {
    slug: "caravan-pack", name: "Caravan Pack", category: "bags", wearer: "unisex", hour: "noon", price: 1150,
    line: "Matte black leather, a rounded top and room for a 16-inch laptop.",
    story: "A rounded leather backpack in matte black with a top zip, a front pocket, padded straps and a sleeve for a 16-inch laptop.",
    spec: [{ title: "Cloth", items: ["Matte black leather, nylon lining"] }, { title: "Make", items: ["Two-way top zip, front zip pocket", "Padded straps and laptop sleeve"] }, { title: "Size", items: ["About 20 litres, 48 x 31 x 15 cm"] }],
    fit: "One size.", care: ["Wipe with a damp cloth", "Condition the leather twice a year"],
    colour: BLACK, ...one(4), views: ["caravan-pack-front", "caravan-pack-mark"], stand: "caravan-pack-front",
    mark: { how: "The full signature, pressed in brass foil", where: "Centre of the front panel", view: "caravan-pack-mark" }, collections: ["best"], badge: "Few left", added: 17,
  },

  /* late afternoon */
  {
    slug: "wahiba-overshirt", name: "Wahiba Overshirt", category: "outerwear", wearer: "unisex", hour: "afternoon", price: 690,
    line: "Brushed twill with black-edged pocket flaps, heavy enough to be a jacket.",
    story: "A shirt you can wear as a light jacket: brushed cotton twill, a straight relaxed cut, dark buttons and two chest pockets with pointed, black-edged flaps.",
    spec: [{ title: "Cloth", items: ["Brushed cotton twill, about 320 gsm"] }, { title: "Make", items: ["Two chest pockets with pointed flaps", "Curved hem, buttoned cuffs"] }],
    fit: "Relaxed. Room for a tee or a long-sleeve.", care: ["Wash at 30°C", "Line dry", "Warm iron"],
    colour: SAND, ...run(SIZES, 6), views: ["wahiba-overshirt-front", "wahiba-overshirt-pocket", "wahiba-overshirt-folded", "wahiba-overshirt-back"], stand: "wahiba-overshirt-front",
    mark: { how: "The full signature, stitched in espresso", where: "On the left pocket, with a small camel on the back yoke", view: "wahiba-overshirt-pocket" }, collections: ["everyday", "winter"], added: 10,
  },
  {
    slug: "wadi-cargo", name: "Wadi Cargo Pant", category: "trousers", wearer: "unisex", hour: "afternoon", price: 620,
    line: "Tapered technical twill with pockets that close and cuffs that keep the sand out.",
    story: "A tapered cargo in cotton and nylon twill: flap pockets at the thigh, a shaped knee, an elastic waist with a flat drawcord and ribbed cuffs at the ankle.",
    spec: [{ title: "Cloth", items: ["Cotton and nylon twill with stretch"] }, { title: "Make", items: ["Flap cargo pockets", "Shaped knee, gusset", "Elastic waist, ribbed ankle cuffs"] }],
    fit: "Tapered. True to size.", care: ["Wash cold, inside out", "Line dry"],
    colour: BLACK, ...run(SIZES, 9), views: ["wadi-cargo-front", "wadi-cargo-worn", "wadi-cargo-mark"], stand: "wadi-cargo-front",
    mark: { how: "The full signature, stitched in ivory", where: "On the left thigh, just under the hand pocket", view: "wadi-cargo-mark" }, collections: ["best", "outdoor"], added: 16,
  },
  {
    slug: "wadi-wide-cargo", name: "Wadi Wide Cargo", category: "trousers", wearer: "women", hour: "afternoon", price: 640,
    line: "The Wadi with a high rise and a wide, straight leg.",
    story: "The women’s cut of the Wadi: a high rise, a wide straight leg, pleats at the knee and the same buttoned flap pockets.",
    spec: [{ title: "Cloth", items: ["Cotton twill, about 300 gsm"] }, { title: "Make", items: ["High rise with a button and zip", "Buttoned flap pockets", "Pleated knee"] }],
    fit: "High rise, wide leg. True to size.", care: ["Wash cold", "Line dry"],
    colour: BLACK, ...run(HER, 13), views: ["wadi-wide-cargo-front", "wadi-wide-cargo-mark", "wadi-wide-cargo-pocket", "wadi-wide-cargo-folded", "wadi-wide-cargo-back"], stand: "wadi-wide-cargo-front",
    mark: { how: "The full signature, stitched in ivory", where: "On the left thigh, just under the hand pocket", view: "wadi-wide-cargo-mark" }, collections: ["new"], added: 7,
  },
  {
    slug: "erg-rolltop", name: "Erg Roll-Top Pack", category: "bags", wearer: "unisex", hour: "afternoon", price: 890,
    line: "Coated nylon, a rolled closure and a long front zip.",
    story: "A pack that closes against blown sand: a rolled top held by webbing and a matte black buckle, a vertical front pocket, a side bottle pocket and padded straps.",
    spec: [{ title: "Cloth", items: ["Nylon with a matte coating"] }, { title: "Make", items: ["Roll-top with a webbing strap", "Vertical front zip pocket, side bottle pocket", "Padded back, chest strap"] }, { title: "Size", items: ["About 28 litres"] }],
    fit: "One size.", care: ["Wipe clean", "Air dry"],
    colour: BLACK, ...one(7), views: ["erg-rolltop-front", "erg-rolltop-side", "erg-rolltop-back", "erg-rolltop-buckle"], stand: "erg-rolltop-front",
    mark: { how: "The full signature as a matte heat transfer", where: "Centre front, under the strap", view: "erg-rolltop-front" }, collections: ["outdoor", "new"], added: 8,
  },
  {
    slug: "atlas-weekender", name: "Atlas Weekender", category: "bags", wearer: "unisex", hour: "afternoon", price: 2450,
    line: "Espresso leather, rolled handles and a pocket at each end.",
    story: "The travel bag of the range: soft espresso leather, two rolled handles, a long top zip, a zipped pocket at each end and a detachable shoulder strap.",
    spec: [{ title: "Cloth", items: ["Full-grain leather, cotton lining"] }, { title: "Make", items: ["Rolled handles, detachable strap", "Long top zip, zipped end pockets"] }, { title: "Size", items: ["About 40 litres, 52 x 30 x 26 cm"] }],
    fit: "One size.", care: ["Wipe with a dry cloth", "Condition the leather twice a year"],
    colour: ESPRESSO, ...one(3), views: ["atlas-weekender-front", "atlas-weekender-end", "atlas-weekender-handles", "atlas-weekender-strap"], stand: "atlas-weekender-front",
    mark: { how: "The full signature, pressed in brass foil", where: "Between the straps and on the end pocket", view: "atlas-weekender-end" }, collections: ["best"], badge: "Few left", added: 11,
  },

  /* dusk */
  {
    slug: "ridge-hoodie", name: "Ridge Hoodie", category: "fleece", wearer: "unisex", hour: "dusk", price: 690,
    line: "The one the range is built on: heavy black fleece and a hood that stands up.",
    story: "Cut long in the body and dropped at the shoulder, in a heavy cotton fleece brushed inside, with a doubled hood that holds its shape in the wind.",
    spec: [{ title: "Cloth", items: ["Cotton fleece, about 480 gsm, brushed inside"] }, { title: "Make", items: ["Doubled hood, flat drawcords with metal tips", "Kangaroo pocket", "Ribbed cuffs and hem"] }],
    fit: "Relaxed. True to size; size down for a closer fit.", care: ["Wash cold, inside out", "Dry flat in the shade"],
    colour: BLACK, sizes: SIZES, stock: { XS: 3, S: 8, M: 12, L: 0, XL: 4, XXL: 2 }, views: ["ridge-hoodie-front", "ridge-hoodie-worn", "ridge-hoodie-mark", "ridge-hoodie-her", "ridge-hoodie-full"], stand: "ridge-hoodie-front",
    mark: { how: "The full signature, stitched in ivory", where: "Left chest", view: "ridge-hoodie-mark" }, collections: ["best", "everyday"], badge: "The first piece", added: 21,
  },
  {
    slug: "liwa-crop-hoodie", name: "Liwa Cropped Hoodie", category: "fleece", wearer: "women", hour: "dusk", price: 640,
    line: "The same heavy fleece in bone, cut wide and cropped at the waist.",
    story: "The women’s cut: the Ridge fleece in bone, a deep hood with flat drawcords, dropped shoulders and a wide rib that sits at the waist.",
    spec: [{ title: "Cloth", items: ["Cotton fleece, about 480 gsm, brushed inside"] }, { title: "Make", items: ["Cropped, wide body", "Flat drawcords with matte black tips", "Wide ribbed cuffs and hem"] }],
    fit: "Wide and cropped. Take your usual size.", care: ["Wash cold, inside out", "Dry flat"],
    colour: BONE, ...run(HER, 14), views: ["liwa-crop-hoodie-front", "liwa-crop-hoodie-back", "liwa-crop-hoodie-hood"], stand: "liwa-crop-hoodie-front",
    mark: { how: "The full signature, stitched in espresso", where: "Left chest, with a small camel under the hood", view: "liwa-crop-hoodie-front" }, collections: ["new", "everyday"], badge: "New", added: 2,
  },
  {
    slug: "dune-knit", name: "Dune Knit Crew", category: "fleece", wearer: "men", hour: "dusk", price: 890,
    line: "Dense charcoal wool with a line of honey inside the neck.",
    story: "A close-knit wool crew for nights in the desert, finished with a line of honey-coloured yarn inside the ribbed neck, where only the wearer sees it.",
    spec: [{ title: "Cloth", items: ["Lambswool and merino"] }, { title: "Make", items: ["Ribbed neck, cuffs and hem", "Honey line inside the neck", "Shaped shoulders"] }],
    fit: "Relaxed. True to size.", care: ["Hand wash cold", "Dry flat", "Store folded"],
    colour: CHARCOAL, ...run(SIZES, 7), views: ["dune-knit-front", "dune-knit-worn", "dune-knit-neck", "dune-knit-folded", "dune-knit-back"], stand: "dune-knit-front",
    mark: { how: "The full signature, stitched in ivory", where: "Left chest, with a small camel under the collar", view: "dune-knit-folded" }, collections: ["winter"], added: 12,
  },
  {
    slug: "rib-beanie", name: "Rib Beanie", category: "headwear", wearer: "unisex", hour: "dusk", price: 160,
    line: "Deep rib in sand merino with a wide folded cuff.",
    story: "Fine merino knitted in a deep rib, with a wide cuff you can fold once or twice.",
    spec: [{ title: "Cloth", items: ["Extra-fine merino"] }, { title: "Make", items: ["Deep rib, folded cuff"] }],
    fit: "One size.", care: ["Hand wash cold", "Dry flat"],
    colour: SAND, ...one(9), views: ["rib-beanie-front", "rib-beanie-mark"], stand: "rib-beanie-front",
    mark: { how: "The full signature, stitched in espresso", where: "On the cuff", view: "rib-beanie-mark" }, collections: ["winter", "everyday"], added: 15,
  },
  {
    slug: "erg-mid", name: "Erg Mid", category: "footwear", wearer: "unisex", hour: "dusk", price: 1090,
    line: "Olive nubuck, a padded collar and deep lugs.",
    story: "For rocky ground: a mid boot in olive nubuck with a padded collar, hooks that lace fast, a black rubber toe and heel, and a deep-lugged sole.",
    spec: [{ title: "Upper", items: ["Nubuck with rubber toe and heel", "Padded collar, speed-lace hooks"] }, { title: "Sole", items: ["Foam midsole, deep-lugged rubber outsole"] }],
    fit: "True to size, with room for a thicker sock.", care: ["Brush off dry mud", "Treat the nubuck with a protector"],
    colour: OLIVE, ...run(SHOES, 25), views: ["erg-mid-side", "erg-mid-close", "erg-mid-heel", "erg-mid-pair"], stand: "erg-mid-side",
    mark: { how: "In ivory on the rubber heel", where: "The camel at the side, the full signature at the back", view: "erg-mid-heel" }, collections: ["outdoor", "winter"], added: 13,
  },

  /* night */
  {
    slug: "sirocco-shell", name: "Sirocco Shell", category: "outerwear", wearer: "unisex", hour: "night", price: 1450,
    line: "A softshell for wind and blown sand, with a collar that zips to the chin.",
    story: "Named for the hot wind that crosses the desert. A matte softshell with a high stand collar, a two-way zip, a vertical chest pocket and shaped sleeves with tabs at the cuff.",
    spec: [{ title: "Cloth", items: ["Matte three-layer softshell"] }, { title: "Make", items: ["High stand collar, two-way zip", "Chest pocket and two hand pockets", "Shaped sleeves, adjustable cuffs"] }],
    fit: "Regular, with room for a hoodie underneath.", care: ["Wash cold on a gentle cycle", "No fabric softener"],
    colour: BLACK, ...run(SIZES, 11), views: ["sirocco-shell-front", "sirocco-shell-worn", "sirocco-shell-back", "sirocco-shell-mark", "sirocco-shell-her"], stand: "sirocco-shell-front",
    mark: { how: "The full signature as a matte heat transfer", where: "Left chest, with a small camel under the collar", view: "sirocco-shell-mark" }, collections: ["outdoor", "best"], added: 14,
  },
  {
    slug: "shamal-anorak", name: "Shamal Anorak", category: "outerwear", wearer: "unisex", hour: "night", price: 1690,
    line: "A pullover shell with a side zip, a funnel neck and one big pocket.",
    story: "Named for the north wind that drives the sand. Cut long and boxy to go over a hoodie, with a funnel neck that zips to the chin and one wide pocket under a storm flap.",
    spec: [{ title: "Cloth", items: ["Matte two-layer shell"] }, { title: "Make", items: ["Half zip, funnel neck, hood", "Kangaroo pocket under a snap flap", "Adjustable cuffs, drawcord hem"] }],
    fit: "Oversized. Take your usual size.", care: ["Wash cold on a gentle cycle", "No fabric softener"],
    colour: BLACK, ...run(SIZES, 15), views: ["shamal-anorak-worn", "shamal-anorak-mark", "shamal-anorak-pocket"], stand: "shamal-anorak-worn",
    mark: { how: "The full signature as a matte heat transfer", where: "Left chest, above the pocket", view: "shamal-anorak-mark" }, collections: ["new", "outdoor", "winter"], badge: "New", added: 0,
  },
  {
    slug: "khamsin-jacket", name: "Khamsin Insulated Jacket", category: "outerwear", wearer: "unisex", hour: "night", price: 1890,
    line: "Wide baffles in a matte black shell with a high collar.",
    story: "For the cold that comes when the sun goes: a matte shell over wide baffles, a stand collar that closes high and two zipped pockets for your hands.",
    spec: [{ title: "Cloth", items: ["Matte nylon shell, synthetic insulation"] }, { title: "Make", items: ["Wide horizontal baffles", "Stand collar, front zip", "Elastic cuffs, straight hem"] }],
    fit: "Regular, with room for a knit underneath.", care: ["Wash cold on a gentle cycle", "Tumble dry low"],
    colour: BLACK, ...run(SIZES, 10), views: ["khamsin-jacket-front", "khamsin-jacket-collar", "khamsin-jacket-folded", "khamsin-jacket-back"], stand: "khamsin-jacket-front",
    mark: { how: "The full signature, stitched through one baffle", where: "Left chest, with a small camel under the collar", view: "khamsin-jacket-collar" }, collections: ["winter", "best"], added: 22,
  },
  {
    slug: "shamal-scarf", name: "Shamal Scarf", category: "headwear", wearer: "unisex", hour: "night", price: 590,
    line: "Brushed charcoal wool with long knotted fringes, big enough to wrap twice.",
    story: "Two metres of soft brushed wool with long, hand-knotted fringes: wrap it twice against the wind or throw it over a shoulder.",
    spec: [{ title: "Cloth", items: ["Brushed lambswool"] }, { title: "Size", items: ["200 x 45 cm, plus fringes"] }],
    fit: "One size.", care: ["Dry clean or hand wash cold", "Dry flat"],
    colour: CHARCOAL, ...one(6), views: ["shamal-scarf-folded", "dune-knit-worn", "shamal-scarf-hanging", "shamal-scarf-fringe"], stand: "shamal-scarf-hanging",
    mark: { how: "The full signature on a woven label", where: "At one end, above the fringe", view: "shamal-scarf-hanging" }, collections: ["winter"], added: 23,
  },
  {
    slug: "watch-cap", name: "Merino Watch Cap", category: "headwear", wearer: "unisex", hour: "night", price: 180,
    line: "A close beanie in fine charcoal rib with a woven label.",
    story: "Fine merino in a close rib, knitted to sit above the ears with a single folded cuff.",
    spec: [{ title: "Cloth", items: ["Extra-fine merino"] }, { title: "Make", items: ["Close rib, single fold"] }],
    fit: "One size.", care: ["Hand wash cold", "Dry flat"],
    colour: CHARCOAL, ...one(12), views: ["watch-cap-front", "watch-cap-cuff", "watch-cap-side", "watch-cap-back"], stand: "watch-cap-front",
    mark: { how: "The full signature on a woven label", where: "Centre of the cuff", view: "watch-cap-cuff" }, collections: ["everyday", "winter"], added: 24,
  },
  {
    slug: "liwa-duffel", name: "Liwa Duffel", category: "bags", wearer: "unisex", hour: "night", price: 1290,
    line: "Black canvas on a brown leather base, with a wide front pocket.",
    story: "A weekend in one bag: dense black canvas, brown leather handles and base, a wide zipped front pocket and a padded strap for the shoulder.",
    spec: [{ title: "Cloth", items: ["Dense canvas, brown leather handles and base"] }, { title: "Make", items: ["Long top zip, wide front pocket", "Detachable strap with a leather pad"] }, { title: "Size", items: ["About 45 litres, 55 x 30 x 28 cm"] }],
    fit: "One size.", care: ["Wipe clean", "Condition the leather twice a year"],
    colour: BLACK, ...one(5), views: ["liwa-duffel-front", "liwa-duffel-back", "liwa-duffel-strap", "liwa-duffel-open"], stand: "liwa-duffel-front",
    mark: { how: "Stitched on the canvas, in brass foil on the leather", where: "Front pocket, back base and shoulder pad", view: "liwa-duffel-strap" }, collections: ["best"], added: 25,
  },
];

export const bySlug = (slug: string) => PIECES.find((p) => p.slug === slug);
export const inHour = (h: HourId) => PIECES.filter((p) => p.hour === h);
export const hourOf = (id: HourId) => HOURS.find((h) => h.id === id) ?? HOURS[0];
export const categoryOf = (id: Category) => CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
export const unitsOf = (p: Piece) => Object.values(p.stock).reduce((a, b) => a + b, 0);
export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;
/** pieces for him include the unisex ones, as in a store; the same for her */
export const wornBy = (w: Wearer) => PIECES.filter((p) => p.wearer === w || (w !== "unisex" && p.wearer === "unisex"));

/* ------------------------------------------------------------------ the uniforms */

export type LookPart = { slug: string; /** where its point sits on the figure, in fractions of the cut-out */ at: [number, number] };
export type Look = { id: string; view: string; name: string; line: string; parts: LookPart[] };
export const LOOKS: Look[] = [
  { id: "ridge", view: "look-ridge", name: "The Ridge uniform", line: "Black on black. Fleece over cargo, cap down.", parts: [{ slug: "nomad-cap", at: [0.5, 0.045] }, { slug: "ridge-hoodie", at: [0.36, 0.3] }, { slug: "wadi-cargo", at: [0.36, 0.62] }] },
  { id: "sirocco", view: "look-sirocco", name: "The Sirocco uniform", line: "The shell worn open over a charcoal tee.", parts: [{ slug: "watch-cap", at: [0.48, 0.035] }, { slug: "sirocco-shell", at: [0.26, 0.33] }, { slug: "caravan-tee", at: [0.46, 0.29] }, { slug: "wadi-cargo", at: [0.4, 0.63] }] },
  { id: "oasis", view: "look-oasis", name: "The Oasis uniform", line: "Polo and leather pack, for the road back into town.", parts: [{ slug: "oasis-polo", at: [0.44, 0.33] }, { slug: "caravan-pack", at: [0.72, 0.25] }, { slug: "wadi-cargo", at: [0.4, 0.62] }] },
  { id: "shamal", view: "look-shamal", name: "The Shamal uniform", line: "The anorak over everything, zipped to the chin.", parts: [{ slug: "rib-beanie", at: [0.5, 0.03] }, { slug: "shamal-anorak", at: [0.33, 0.33] }, { slug: "wadi-cargo", at: [0.4, 0.66] }] },
  { id: "shamal-her", view: "look-shamal-her", name: "The Shamal uniform, hers", line: "The same anorak with the sleeves pushed up.", parts: [{ slug: "nomad-cap", at: [0.46, 0.04] }, { slug: "shamal-anorak", at: [0.62, 0.4] }, { slug: "wadi-cargo", at: [0.4, 0.66] }] },
  { id: "winter", view: "look-winter", name: "The desert winter uniform", line: "Wool on wool, with the runner.", parts: [{ slug: "shamal-scarf", at: [0.36, 0.24] }, { slug: "dune-knit", at: [0.62, 0.38] }, { slug: "wadi-cargo", at: [0.4, 0.66] }, { slug: "dune-runner", at: [0.32, 0.965] }] },
];

/* ------------------------------------------------------------------ the shop's facts */

export const FREE_SHIPPING = 750;
/** Chest, length and sleeve in centimetres, for the size guide. */
export const SIZE_GUIDE = [
  { size: "XS", chest: 104, length: 68, sleeve: 60 },
  { size: "S", chest: 110, length: 70, sleeve: 62 },
  { size: "M", chest: 116, length: 72, sleeve: 63 },
  { size: "L", chest: 122, length: 74, sleeve: 64 },
  { size: "XL", chest: 128, length: 76, sleeve: 65 },
  { size: "XXL", chest: 134, length: 78, sleeve: 66 },
];
export const DELIVERY = [
  { id: "standard", name: "Standard, UAE", note: "2 to 3 working days", price: 0 },
  { id: "express", name: "Express, Dubai and Abu Dhabi", note: "Next day, order by 6 pm", price: 45 },
  { id: "gcc", name: "GCC", note: "4 to 6 working days", price: 95 },
];
export const SPEC_NOTE = "A design proposal for a concept brand. NOMAD has not produced, tested or certified anything; weights and materials are targets.";
export const FAQ = [
  { q: "Is NOMAD a real brand?", a: "No. NOMAD is a concept website designed and built by Zenith Dubai. The brand, clothes, prices and stock are invented and the photographs are AI-generated. Nothing can be bought and no payment is taken." },
  { q: "How does sizing run?", a: "Hoodies and the tee are cut relaxed with a dropped shoulder; the polo, jackets and trousers are regular. Every piece has its own fit note, and the size guide gives chest, length and sleeve in centimetres and inches." },
  { q: "What does delivery cost?", a: "Standard delivery in the UAE would be free, express in Dubai and Abu Dhabi AED 45, and GCC delivery AED 95, free over AED 750." },
  { q: "Can I return something?", a: "Within 30 days, unworn and with its tags. Returns in the UAE would be collected from your door for free." },
  { q: "How do I care for the stitched mark?", a: "Wash inside out in cold water and never iron directly on the stitching. Heat transfers and foil want the same: cold, inside out, no iron." },
];
