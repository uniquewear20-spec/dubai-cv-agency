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
  /** The lenses, traced along the edge of the frame in the photograph: every tint keeps their exact shape. */
  lensL: "M431.2 775.7C430.6 781.2 429.7 791.2 430.2 800.3C430.8 809.3 432.3 820 434.5 830C436.7 840 440 850.1 443.6 860C447.2 869.9 451.6 880.1 456.4 889.2C461.2 898.3 466.4 907.5 472.4 914.7C478.3 922 485 928.2 492.1 932.6C499.3 936.9 507.8 940 515.2 941C522.6 942 529.9 940.8 536.6 938.8C543.3 936.7 551 932.5 555.5 928.7C560.1 925 561.5 920.9 563.7 916.2C566 911.4 566.6 905.7 569.1 900.1C571.6 894.6 576 888.7 579 882.7C581.9 876.8 585.3 871.3 586.8 864.4C588.3 857.5 588 849.9 588 841.6C588 833.3 587.6 824 586.6 814.6C585.6 805.3 584.5 794.5 582.2 785.6C579.9 776.7 576.9 767.9 572.6 761.1C568.3 754.3 562.7 749 556.4 744.9C550 740.8 542 738.3 534.7 736.4C527.4 734.5 520.2 733.7 512.7 733.5C505.3 733.3 497.6 733.8 489.8 735.2C482 736.6 473.5 739 466.2 742C458.9 744.9 451.4 748.6 446.1 752.7C440.7 756.9 436.5 762.9 434 766.8C431.5 770.6 431.8 770.1 431.2 775.7Z",
  lensR: "M676.2 741C676.7 733.9 677.9 727.2 679.7 721.3C681.5 715.3 683.9 710.1 687 705.3C690.2 700.4 694 696 698.5 692C702.9 687.9 708.2 684.3 713.9 680.9C719.5 677.5 726.1 674.5 732.4 671.6C738.7 668.7 745 666.1 751.7 663.6C758.4 661.2 764.9 658.9 772.7 657.1C780.5 655.3 789.2 653.6 798.5 652.8C807.9 652 819.4 651.9 828.7 652.3C837.9 652.7 846.7 653.6 854.1 655.1C861.5 656.7 867.6 658.8 873 661.7C878.3 664.5 882.7 668.2 886.2 672.3C889.7 676.3 892 681.1 894.2 686.1C896.5 691.1 897.9 696.6 899.5 702.2C901.1 707.9 902.6 714 903.9 720C905.1 726 906.2 732 907 738C907.8 744 908.5 750 908.6 756C908.7 762 908.3 768.1 907.6 774.1C906.8 780.1 905.3 786 904 792C902.7 798 901.3 804 899.6 810C898 816 896.3 822.4 894 828C891.6 833.6 889 838.7 885.7 843.5C882.4 848.3 879 852.7 874.2 857C869.3 861.3 863.8 865.8 856.6 869.3C849.4 872.8 840.4 876 831 878.1C821.6 880.3 810.1 881.9 800.1 882.1C790.1 882.3 779.8 881.1 771 879.3C762.2 877.5 754.6 874.7 747.4 871.3C740.2 868 734.3 864.5 727.9 859.1C721.5 853.8 714.9 846.5 709 839C703.2 831.5 697.3 822.6 692.7 814.2C688.2 805.8 684.3 796.8 681.7 788.4C679 780.1 677.7 771.9 676.8 764C675.9 756.1 675.7 748.1 676.2 741Z",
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
