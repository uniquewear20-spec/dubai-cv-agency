// MIRAGE OPTICS: a fictional eyewear house making sunglasses for desert light. A concept website by
// Zenith Dubai. Frames, prices, the store and the optometrist are invented. The lens categories in the
// FAQ follow the international sunglasses standard (ISO 12312-1); everything else is illustrative.
// Checkout stops at a notice.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;
const crop = (id: string, W: number, H: number, boxes: number[][]) => boxes.map((b) => `crop:${CDN}${id}_min.webp#${W},${H},${b.join(",")}`);

export const IMG = {
  hero: hf("hf_20261129_170735_b28313ac-3f16-4183-9001-b5a8a65a9b6e"),
  campaign: hf("hf_20261129_164031_44460129-d58c-4d6d-90f6-6ea5388bcda9"),
  sarab: hf("hf_20261129_164055_f4d78be5-1088-4d10-b3b1-75d32b667187"),
  store: hf("hf_20261129_170805_8b7453d4-3d66-4965-80e7-7d6eb8a8f99b"),
  gift: hf("hf_20261129_171355_7ead4cf8-c146-45eb-9b26-8d965cf1a019"),
};
const FR = crop("hf_20261129_165128_a5f02bdd-3d57-44d1-a1aa-d7f55863752c", 2048, 2048, [[24, 20, 984, 987], [1039, 20, 985, 987], [24, 1039, 984, 979], [1039, 1039, 985, 979]]);
const AC = crop("hf_20261129_165145_4bad408f-94d0-48e8-ac5d-62db839d8f12", 2048, 2048, [[20, 20, 988, 988], [1042, 20, 987, 988], [20, 1041, 988, 986], [1042, 1041, 987, 987]]);
export const MACRO = crop("hf_20261129_165925_ffe7b664-7d1f-464f-8972-217b9fe33892", 2048, 2048, [[0, 0, 1006, 1006], [1043, 0, 1005, 1006], [0, 1042, 1006, 1006], [1043, 1043, 1005, 1005]]);
export const BENCH = crop("hf_20261129_165944_dc77146c-8d2a-4bbb-962b-5def0c47e420", 1760, 2352, [[0, 0, 864, 1163], [895, 0, 865, 1163], [0, 1194, 865, 1158], [895, 1193, 865, 1159]]);

/** The shapes the lens builder draws, in a 1000 x 400 box: a left lens path, mirrored for the right. */
export type Shape = "sarab" | "dune" | "falcon" | "qamar" | "clip";
export type Frame = { id: Shape; name: string; kind: string; price: number; img: string; alt: string; line: string; sizes: number[]; material: string; detail: string };
export const FRAMES: Frame[] = [
  { id: "sarab", name: "Sarab", kind: "Soft square", price: 1650, img: IMG.sarab, alt: "Tortoiseshell sunglasses with engraved gold temples on a sculpted sand plinth", line: "Our first frame, named for the Arabic word for mirage: thick tortoiseshell acetate and gold temples engraved by hand.", sizes: [50, 52, 54], material: "Tortoiseshell acetate, gold-plated titanium temples", detail: MACRO[3] },
  { id: "dune", name: "Dune", kind: "Round", price: 1250, img: FR[0], alt: "Round tortoiseshell sunglasses with a thin gold bridge on a stone cube in the sand", line: "A round frame with a keyhole bridge in gold. Light enough to forget you are wearing it.", sizes: [48, 50], material: "Tortoiseshell acetate, gold-plated bridge", detail: MACRO[1] },
  { id: "falcon", name: "Falcon", kind: "Pilot", price: 1450, img: FR[1], alt: "Gold pilot sunglasses with pale blue lenses on a stone cube", line: "A double-bridge pilot in gold titanium with lenses that fade from sky blue to clear.", sizes: [55, 58], material: "Gold-plated titanium", detail: MACRO[2] },
  { id: "qamar", name: "Qamar", kind: "Cat-eye", price: 1350, img: FR[2], alt: "Tortoiseshell cat-eye sunglasses with brown gradient lenses on a stone cube", line: "A lifted cat-eye in amber tortoiseshell. Qamar is the Arabic word for the moon.", sizes: [51, 53], material: "Amber tortoiseshell acetate", detail: MACRO[1] },
  { id: "clip", name: "Clip-on", kind: "Clips over your glasses", price: 690, img: FR[3], alt: "Brown clip-on sun lenses with a gold clip, resting on a cream hat", line: "Brown sun lenses on a gold clip that fits over your own glasses, sized to your frame in the store.", sizes: [0], material: "Gold-plated steel clip, brown lenses", detail: MACRO[0] },
];

export type Extra = { id: string; name: string; price: number; img: string; alt: string; line: string };
export const EXTRAS: Extra[] = [
  { id: "case", name: "Tortoiseshell case", price: 280, img: AC[0], alt: "A tortoiseshell case with a sky blue lining, open on the sand", line: "A hard case in our tortoiseshell, lined in sky blue." },
  { id: "cloth", name: "Lens cloths, two", price: 45, img: AC[1], alt: "A folded sky blue cleaning cloth on sand", line: "Microfibre, in sky blue. Two in a pack." },
  { id: "chain", name: "Gold chain", price: 390, img: AC[2], alt: "A coiled gold curb chain on sand", line: "A curb chain in gold-plated brass that loops onto any of our temples." },
  { id: "stand", name: "Gold stand", price: 220, img: AC[3], alt: "A folding gold stand for glasses on sand", line: "A folding stand for the bedside table, so your glasses never sleep on their lenses." },
];

/** Lenses. Category is the standard's darkness rating: 0 clear to 4 very dark. */
export type Tint = { id: string; name: string; cat: number; price: number; note: string; matrix: string; swatch: string; mirror?: string; gradient?: boolean };
export const TINTS: Tint[] = [
  { id: "brown", name: "Desert brown", cat: 3, price: 0, note: "Warms the view and sharpens the edges of the dunes", matrix: "0.62 0.16 0.02 0 0.02  0.1 0.46 0.04 0 0.01  0.02 0.08 0.24 0 0  0 0 0 1 0", swatch: "#6b4424" },
  { id: "grey", name: "Grey", cat: 3, price: 0, note: "Darkens everything evenly and keeps colours true", matrix: "0.42 0.03 0.03 0 0  0.03 0.42 0.03 0 0  0.03 0.03 0.42 0 0  0 0 0 1 0", swatch: "#4a4d4f" },
  { id: "sky", name: "Sky mirror", cat: 3, price: 180, note: "A grey lens with a blue mirror on the outside", matrix: "0.38 0.03 0.05 0 0  0.03 0.42 0.06 0 0  0.04 0.06 0.5 0 0.02  0 0 0 1 0", swatch: "#6f9fc7", mirror: "#9cc6ea" },
  { id: "gold", name: "Gold mirror", cat: 3, price: 180, note: "A brown lens with a gold mirror on the outside", matrix: "0.6 0.14 0.02 0 0.02  0.1 0.46 0.04 0 0.01  0.02 0.06 0.2 0 0  0 0 0 1 0", swatch: "#b8913a", mirror: "#e3c46f" },
  { id: "gradient", name: "Gradient", cat: 2, price: 0, note: "Dark at the top, light at the bottom, for driving and the city", matrix: "0.55 0.12 0.02 0 0.02  0.08 0.48 0.04 0 0.01  0.02 0.08 0.34 0 0  0 0 0 1 0", swatch: "#8a6a4c", gradient: true },
  { id: "clear", name: "Clear", cat: 0, price: 0, note: "No tint, for prescription glasses to wear indoors", matrix: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0", swatch: "#e8eef2" },
];
export const RX = [
  { id: "none", name: "No prescription", price: 0 },
  { id: "single", name: "Single vision", price: 600 },
  { id: "vari", name: "Varifocal", price: 1400 },
] as const;
export const POLAR_PRICE = 250;

/** The frame finder: three questions, then a frame, a lens and a size. */
export const FACES = [
  { id: "round", name: "Round", path: "M50 8c22 0 38 18 38 42S72 92 50 92 12 74 12 50 28 8 50 8z" },
  { id: "square", name: "Square", path: "M16 14h68c3 0 4 2 4 5v50c0 13-17 23-38 23S12 82 12 69V19c0-3 1-5 4-5z" },
  { id: "oval", name: "Oval", path: "M50 4c20 0 33 20 33 46S70 96 50 96 17 76 17 50 30 4 50 4z" },
  { id: "heart", name: "Heart", path: "M14 12c12-6 60-6 72 0 4 18-2 40-14 58-8 12-16 22-22 22s-14-10-22-22C16 52 10 30 14 12z" },
] as const;
export const USES = [
  { id: "drive", name: "Driving" },
  { id: "sea", name: "Beach and boat" },
  { id: "city", name: "The city" },
] as const;
export const FITS = [
  { id: "tight", name: "Tight" },
  { id: "right", name: "About right" },
  { id: "loose", name: "Loose" },
] as const;
export type Face = (typeof FACES)[number]["id"];
export type Use = (typeof USES)[number]["id"];
export type Fit = (typeof FITS)[number]["id"];

const BY_FACE: Record<Face, { frame: Shape; why: string }> = {
  round: { frame: "qamar", why: "The lifted corners of a cat-eye add the angles a round face doesn't have." },
  square: { frame: "dune", why: "A round frame softens a strong jaw and square brows." },
  oval: { frame: "sarab", why: "An oval face suits most shapes, so start with our fullest frame." },
  heart: { frame: "falcon", why: "A pilot is widest at the brow and narrows to the cheek, like a heart-shaped face." },
};
const BY_USE: Record<Use, { tint: string; polar: boolean; why: string }> = {
  drive: { tint: "brown", polar: true, why: "Brown, category 3 and polarised: the darkest you can drive in, with glare off the road and the bonnet cut away." },
  sea: { tint: "sky", polar: true, why: "A polarised sky mirror: the mirror bounces back the hardest light and polarising lets you see into the water." },
  city: { tint: "gradient", polar: false, why: "A gradient: dark against the sky, lighter at the bottom so you can read your phone and see the kerb." },
};
export function findFrame(face: Face, use: Use, fit: Fit) {
  const f = FRAMES.find((x) => x.id === BY_FACE[face].frame)!;
  const sizes = f.sizes;
  const size = fit === "tight" ? sizes[sizes.length - 1] : fit === "loose" ? sizes[0] : sizes[Math.floor((sizes.length - 1) / 2)];
  return { frame: f, tint: TINTS.find((t) => t.id === BY_USE[use].tint)!, polar: BY_USE[use].polar, size, why: [BY_FACE[face].why, BY_USE[use].why] };
}

export const STEPS = [
  { t: "Cutting", d: "Each front is cut from a block of acetate and left to rest for a week, so it settles before it is shaped.", alt: "A man cutting a sheet of tortoiseshell acetate at a workbench" },
  { t: "Polishing", d: "Three days in a tumbling drum with wood chips, then a final polish by hand on a cotton wheel.", alt: "A woman polishing a frame on a wheel in a sunlit workshop" },
  { t: "Hinges", d: "Five-barrel hinges are set into the acetate with heat and riveted, so they never work loose.", alt: "A young man assembling hinges at a bench" },
  { t: "Lenses", d: "Lenses are cut to your frame and fitted in the store, with the frame warmed and shaped to your ears.", alt: "A woman fitting lenses into a frame, wearing her own glasses" },
];

export const FAQ = [
  { q: "Is MIRAGE OPTICS a real company?", a: "No. MIRAGE OPTICS is a concept website designed by Zenith Dubai to show what an eyewear brand's site can do. The frames, prices, store and optometrist are invented, and the photographs are AI-generated. Nothing can be bought here." },
  { q: "What do the lens categories mean?", a: "Sunglasses are rated from 0 to 4 for how much light they let through. Category 2 lets through 18 to 43 percent, for ordinary sun. Category 3 lets through 8 to 18 percent, for strong sun, and is what most of our lenses are. Category 4 is darker still and is not suitable for driving, so we don't make it." },
  { q: "Do all your lenses block UV?", a: "In this concept every tinted and clear lens is UV400, which means it blocks ultraviolet light up to 400 nanometres." },
  { q: "Can I have my prescription in any frame?", a: "Yes, in single vision or varifocal, in any tint. Bring a prescription from the last two years, or have your eyes tested in the store." },
  { q: "What if my frame breaks?", a: "Frames carry a two-year guarantee on hinges and joints. After that, repairs in the store are charged at cost." },
];

export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;

/** The hero photo (1760 x 2352): her two lenses traced from the image, the lens the scroll pushes into,
 *  and the two bands of distant dunes that shimmer in the heat. All in image pixels. */
export const HERO = {
  w: 1760,
  h: 2352,
  lensL: "M426.7 782.7C427.6 776.8 428.4 771.9 430.8 767.5C433.1 763.1 436.4 759.3 440.9 756.4C445.4 753.4 450.9 751.6 457.7 749.7C464.4 747.8 473.5 746.3 481.4 744.9C489.2 743.6 497.1 742.5 504.9 741.6C512.8 740.7 521.2 739.9 528.5 739.6C535.8 739.2 542.9 738.8 548.8 739.6C554.7 740.3 559.4 741.6 563.9 744.2C568.4 746.8 572.4 750.6 575.8 755C579.2 759.5 582 764.6 584.2 770.9C586.3 777.2 587.8 785.2 588.6 792.8C589.5 800.4 589.4 808.6 589.2 816.5C589.1 824.3 588.7 833.3 587.6 840C586.5 846.8 585.4 850.8 582.6 856.9C579.7 863.1 574.1 871 570.7 877.2C567.4 883.4 564.4 887.8 562.3 894C560.2 900.2 559.4 908 558.3 914.2C557.1 920.4 557.4 926.9 555.5 931.1C553.7 935.3 551.6 937 547.1 939.5C542.6 942.1 535.6 945 528.5 946.3C521.5 947.6 512.2 948 504.9 947.3C497.6 946.6 490.9 944.7 484.7 942C478.5 939.3 472.9 935.5 467.8 931.1C462.7 926.8 458.3 921.6 454.3 915.9C450.4 910.3 447.1 904.2 444.2 897.4C441.3 890.7 439.1 883.1 436.8 875.5C434.6 867.9 432.3 860 430.8 851.9C429.2 843.7 428.2 834.7 427.3 826.6C426.5 818.4 425.8 810.2 425.7 802.9C425.6 795.6 425.9 788.6 426.7 782.7Z",
  lensR: "M714 654.8C723.3 651.4 736.8 654 749.4 653.8C762.1 653.5 776.4 653.3 789.9 653.3C803.4 653.3 818.6 653.4 830.4 653.8C842.2 654.2 853.2 654.8 860.7 655.8C868.3 656.8 870.4 656.8 875.9 659.9C881.4 662.9 889 667.4 893.6 674C898.3 680.6 901.2 690 903.8 699.3C906.3 708.6 907.7 718.7 908.8 729.7C909.9 740.6 910.6 754.1 910.3 765.1C910.1 776.1 909.2 785.3 907.3 795.5C905.4 805.6 902.2 817 898.7 825.8C895.2 834.7 891.1 842.3 886 848.6C881 854.9 875.1 859.6 868.3 863.8C861.6 868 855.3 871.4 845.6 873.9C835.9 876.4 822.8 878.7 810.1 879C797.5 879.2 782.3 877.9 769.7 875.4C757 872.9 745.2 869.1 734.2 863.8C723.3 858.5 711.9 851.1 703.9 843.5C695.9 835.9 690.8 827.9 686.2 818.2C681.5 808.5 678.3 796.7 676.1 785.3C673.8 774 672.8 760.9 672.5 749.9C672.3 739 673.1 728.8 674.5 719.6C676 710.3 677.9 701.9 681.1 694.3C684.3 686.7 688.3 680.6 693.8 674C699.2 667.4 704.7 658.2 714 654.8Z",
  /** Centre of the near lens, as fractions of the photo: the point the scroll pushes into. */
  lens: { cx: 791.5 / 1760, cy: 766 / 2352 },
  haze: [
    { x: 0, y: 1100, w: 640, h: 380, inner: [0, 1150, 545, 285] },
    { x: 1350, y: 1110, w: 410, h: 250, inner: [1410, 1145, 350, 170] },
  ],
};

/** How each tint is painted onto her lenses: layers blended over the photo inside the lens shapes. */
export type Look = { kind: "box" | "lens" | "sky"; fill?: string; blend: "color" | "saturation" | "multiply" | "screen"; op: number };
export const LOOKS: Record<"brown" | "grey" | "sky" | "gold", Look[]> = {
  brown: [],
  grey: [
    { kind: "box", fill: "#808080", blend: "saturation", op: 1 },
    { kind: "box", fill: "#d0d0d0", blend: "multiply", op: 0.6 },
  ],
  sky: [
    { kind: "box", fill: "#2a6db8", blend: "color", op: 0.9 },
    { kind: "lens", fill: "url(#mo-sky-top)", blend: "screen", op: 0.55 },
    { kind: "sky", blend: "screen", op: 0.28 },
    { kind: "lens", fill: "url(#mo-sky-bot)", blend: "multiply", op: 0.6 },
  ],
  gold: [
    { kind: "box", fill: "#f39a12", blend: "color", op: 1 },
    { kind: "lens", fill: "url(#mo-gold-top)", blend: "screen", op: 0.85 },
    { kind: "sky", blend: "screen", op: 0.2 },
    { kind: "lens", fill: "url(#mo-gold-bot)", blend: "multiply", op: 0.5 },
  ],
};
