// Every photograph NOMAD shows, once: which original it comes from, how it is cropped, and where the official camel and
// wordmark are made into the garment. The pictures themselves are made while the site is built (app/showcase/nomad/img)
// and served from this site in a few sizes.
//
// The garments are the approved originals: no garment is regenerated. The placement follows the way outdoor and sports
// houses mark their clothes: the full signature on the wearer's left chest at one real size (about 9 cm wide) and on the
// wearer's left thigh, just under the hand pocket (about 6.5 cm), front and centre on caps and beanies, a small camel alone
// where it is a second mark (under the collar), a woven label on knits and scarves, foil on leather, a heat transfer on
// shells and coated bags, stitching on cotton, wool and canvas.

import type { Finish, Kind, Placement, Repair } from "./press";
import type { CutOptions } from "./cutout";
import type { LandOptions } from "./land";

type Box = [number, number, number, number];
export type View = {
  /** the original on Higgsfield */
  id: string;
  /** the crop, in fractions of the original */
  box: Box;
  /** what it stands on: light studio, dark studio, a green ground to be keyed out, or a place */
  ground: "light" | "dark" | "green" | "scene";
  alt: string;
  /** the view's name in a gallery */
  name?: string;
  marks?: Placement[];
  /** something photographed in that has to go: filled from the cloth around it */
  mends?: Repair[];
  /** also offered without its ground */
  cut?: CutOptions;
  /** also offered in two layers for the opening scene: the land without its sky, and the caravan */
  land?: LandOptions;
};

const IVORY = "#efe6d3";
const ESPRESSO = "#34251a";
const BRASS = "#b79c72";
const LABEL = "#17130f";

type More = Partial<Omit<Placement, "kind" | "finish" | "at" | "w">>;
const mark = (kind: Kind, finish: Finish, x: number, y: number, w: number, more: More = {}): Placement => ({ kind, finish, at: [x, y], w, ink: IVORY, ...more });
const dark: More = { ink: ESPRESSO };
const foil: More = { ink: BRASS };
const woven: More = { cloth: LABEL };
/** trousers: the full signature on the wearer's left thigh, just under the hand pocket */
const thigh = (x: number, y: number, w: number, more: More = {}) => mark("lockup", "stitch", x, y, w, { rot: -2, expo: 0.62, mm: 65, ...more });

/** A close look at the mark itself: a square crop of the same photograph round it. */
const close = (v: View, box: Box, name = "The mark", alt = "The camel and NOMAD, close up"): View => ({ ...v, box, name, alt, cut: undefined });

const S = {
  hoodie: "hf_20261213_004827_bfa95533-e2fb-422a-949e-fe79ff72b08e",
  tee: "hf_20261212_133957_7650480c-ea51-4f96-a093-4afaffe2f6e5",
  polo: "hf_20261212_134302_fcf5e2b4-25d1-44f1-9013-fdd2316fd67a",
  shell: "hf_20261212_134458_2d7600a3-b2cc-4b16-b2e6-79b29b99b4c3",
  cargo: "hf_20261212_135010_9bcf6893-5ee8-4ef1-98b0-81f477a9c677",
  cap: "hf_20261212_135020_615b9203-62c2-4964-a0e5-3a05b47a11b5",
  beanie: "hf_20261212_135728_7aae0486-654c-4ff0-bc81-b80aa2ff3d20",
  pack: "hf_20261212_135744_009cb3ac-6951-4a2d-9a3b-48103494d1ca",
  legion: "hf_20261212_190848_db15fda3-8262-429d-ae9b-06dba53c656a",
  anorak: "hf_20261212_190220_e626025a-024b-444b-8750-d44674f7c424",
  wornHoodie: "hf_20261212_190103_e371f4ad-e118-4b49-b032-bfd91e9ba79c",
  wornRidge: "hf_20261212_190007_794eb587-8554-4617-a18d-bee2610f5750",
  wornPack: "hf_20261212_190119_14734dfc-c87c-446e-adce-4ec625d6dd81",
  wornBack: "hf_20261212_190134_638e68f0-a749-4b68-871b-383197ff3150",
  wornCargo: "hf_20261212_190140_b7d7b10c-afe9-4d12-9ef8-67bc6d8c2a12",
  wornHerShell: "hf_20261212_190240_a6df0748-f24a-4b92-ae37-f1f2256e8cfd",
  wornHerHoodie: "hf_20261212_204138_d7fe5604-cf8c-452a-ab93-12b4f3904f89",
  wornKnit: "hf_20261212_191627_9fc2779b-db49-42f8-a0c5-147705351584",
  erg: "hf_20261213_000046_304f67c5-ffb9-4b50-8e70-fe881508f4ec",
  wahiba: "hf_20261212_235426_a3ead9af-4fba-41b4-b326-cddfd835d246",
  haboob: "hf_20261212_235428_8c440d5b-bbdf-4182-a91e-5015cfd572b3",
  khamsin: "hf_20261212_235430_4becee0e-86f4-4009-b13e-3e84038620fc",
  knit: "hf_20261213_000322_83a7dc20-f5f5-44a8-8dfe-457a31cd68af",
  crop: "hf_20261213_000324_6f795bef-e08c-434d-a469-1a182e811ce2",
  wide: "hf_20261213_000326_16ac80b4-86c9-4185-bc51-a77a2dc3b3b0",
  watch: "hf_20261212_205140_0d39ef41-40bc-44b4-921e-b978125c7799",
  falcon: "hf_20261212_205208_903b5b7e-fa5c-46d6-a255-8be5bd674826",
  rolltop: "hf_20261212_205157_573703cf-ebd3-490b-9f68-977929f01275",
  duffel: "hf_20261212_233702_5efd7abc-c0b5-4eff-b4eb-4a789809adf7",
  atlas: "hf_20261212_233704_138f4178-84e6-46ab-ac3f-8079c740c6c3",
  runner: "hf_20261212_210909_ba2cb159-4cfc-4c23-b1ba-ef2c3005e050",
  runnerSide: "hf_20261212_190839_20eee7e8-9a9c-4afe-af03-5f3617092097",
  runnerAir: "hf_20261212_211018_dd82c33a-fff4-40ff-8d29-eb77ad9cdd0c",
  mid: "hf_20261212_235009_0d832f17-2f81-45b0-a282-61cde2f0982c",
  court: "hf_20261212_205303_f0b4c2d9-fc71-4f89-8145-55c5f6844d74",
  scarf: "hf_20261212_205425_99847252-4d8e-44cd-8aad-f4312c66bbf1",
};

/**
 * Outlines of the pieces that stand on a dark ground, read off a large view of each photograph: `frame` is where the crop
 * lay in that view [left, top, width, height]. They only show the way: the cut itself follows the photograph's edge.
 */
const trace = (frame: Box, points: string): [number, number][] =>
  points.split(" ").map((p) => {
    const [x, y] = p.split(",").map(Number);
    return [(x - frame[0]) / frame[2], (y - frame[1]) / frame[3]];
  });
/** the same for outlines noted in fractions of the whole original, brought into the crop */
const traceIn = (box: Box, view: [number, number, number, number], points: string): [number, number][] =>
  points.split(" ").map((p) => {
    const [x, y] = p.split(",").map(Number);
    // view = [x at pixel 0, 1 / pixels per unit, y at pixel 0, 1 / pixels per unit]
    return [(view[0] + x * view[1] - box[0]) / box[2], (view[2] + y * view[3] - box[1]) / box[3]];
  });
const BIG: Box = [24, 3, 647, 862];
const BIG2: Box = [719, 3, 646, 862];
const RUNNER: Box = [0, 0.06, 0.4838, 0.36];
const COURT: Box = [0.5023, 0, 0.4977, 0.4983];
const RUN: [number, number, number, number] = [-3 / 2860, 1 / 2860, 0.18 - 14.6 / 3815, 1 / 3815];
const CRT: [number, number, number, number] = [0.56 - 361 / 2085, 1 / 2085, 0.2 - 58 / 2780, 1 / 2780];
const HAB: Box = [99.5, 2.9, 495.4, 862.3];
const ERG: Box = [778.8, 2.9, 525.8, 862.3];
const CRP: Box = [25, 2.9, 644.5, 862.3];
const WID: Box = [719.7, 2.9, 644.1, 862.3];
const KNT: Box = [2.9, 23.5, 688.7, 821];
const KHM: Box = [697.4, 64.2, 688.7, 739.7];
const SCF: Box = [24.8, 2.9, 644.9, 862.3];
const WTC: Box = [722.9, 2.9, 637.7, 862.3];
const ATL: Box = [697.4, 263.9, 688.7, 340.4];
const SHAPES = {
  hoodie: [
    trace(BIG, "348,84 405,88 438,93 448,105 458,125 470,152 479,180 520,196 545,220 560,245 568,266 580,320 592,370 601,430 607,480 606,540 598,590 585,625 575,655 566,685 550,700 541,731 505,722 482,705 487,694 345,703 200,694 200,705 160,719 147,720 137,690 124,660 110,600 90,530 88,515 95,450 100,400 110,350 125,300 133,265 150,238 175,215 217,190 219,175 232,145 243,110 256,96 300,90"),
    trace(BIG, "200,472 204,500 200,530 197,600 200,650 197,600 194,540 196,500"),
  ],
  tee: [trace(BIG2, "977,92 985,88 1010,92 1045,94 1080,92 1103,87 1113,90 1128,100 1180,125 1220,145 1250,162 1268,185 1282,215 1293,260 1303,305 1311,345 1312,356 1290,365 1250,378 1210,387 1205,385 1198,370 1195,400 1190,460 1190,520 1196,580 1200,640 1205,700 1200,702 1045,710 890,702 885,698 892,640 897,580 903,520 902,460 897,400 893,370 884,387 860,383 820,373 785,360 773,354 775,345 785,300 800,250 815,210 830,180 845,162 870,148 920,125 960,105 973,98")],
  shell: [trace(BIG, "277,180 276,165 280,140 292,120 315,110 346,106 380,110 402,120 413,135 417,155 423,180 428,186 450,200 490,220 525,235 545,245 560,262 575,285 587,315 593,345 603,400 612,450 618,520 620,570 617,620 610,680 606,720 600,745 599,795 590,800 530,787 526,780 528,752 524,730 520,690 516,650 511,690 510,730 509,755 500,757 345,760 200,755 198,750 197,700 192,680 185,700 180,730 173,752 172,790 160,796 110,795 107,785 105,750 97,700 97,650 100,600 105,550 112,500 118,440 125,390 132,330 140,310 150,280 165,258 190,243 230,222 262,205 275,195")],
  cargo: [trace(BIG2, "922,120 1040,116 1153,118 1155,130 1156,145 1163,165 1170,200 1180,250 1184,300 1186,350 1190,370 1195,408 1187,412 1190,470 1192,515 1188,525 1192,560 1193,600 1200,640 1198,690 1196,720 1195,750 1198,785 1190,788 1138,787 1135,775 1135,760 1128,745 1120,700 1113,660 1107,620 1095,570 1085,510 1075,460 1060,400 1045,345 1040,338 1030,370 1018,430 1008,490 1000,540 997,580 997,640 995,690 995,730 985,750 983,782 975,786 925,787 921,780 923,755 915,740 912,690 908,640 908,590 905,530 901,520 900,470 898,410 890,411 889,400 896,355 897,300 903,250 910,200 917,165 922,150 920,135")],
  cap: [trace([3, 36, 688, 797], "398,163 420,157 440,163 443,170 480,180 530,200 580,235 620,280 645,330 656,390 655,440 650,492 640,512 600,521 570,520 562,488 545,510 520,540 490,565 460,583 430,592 410,591 380,583 330,560 280,535 230,518 180,512 130,518 100,535 75,560 60,567 45,563 40,550 45,535 70,515 100,490 130,465 147,447 147,435 153,420 157,380 163,340 175,300 195,260 220,230 255,205 300,185 350,172 395,168")],
  pack: [
    trace(BIG2, "833,205 845,175 870,155 920,130 955,118 960,105 975,80 1000,62 1045,53 1085,60 1105,70 1160,70 1200,75 1240,82 1270,90 1295,110 1308,145 1312,190 1311,260 1310,330 1312,400 1318,470 1325,500 1329,535 1325,555 1315,565 1308,590 1300,620 1290,640 1265,665 1262,690 1240,710 1200,725 1150,735 1125,748 1095,742 1000,725 900,705 835,700 810,685 802,665 802,600 805,560 808,480 812,440 818,425 822,380 825,300 828,250"),
    trace(BIG2, "1225,105 1240,125 1250,150 1256,200 1259,260 1263,340 1271,420 1281,495 1262,470 1255,420 1248,340 1243,270 1232,215 1215,175 1190,148 1205,122"),
  ],
  polo: [
    ("0.3445,0.0697 0.366,0.062 0.461,0.062 0.5625,0.0588 0.58,0.0697 0.613,0.0915 0.647,0.114 0.679,0.124 0.78,0.16 0.875,0.198 0.908,0.233 0.933,0.282 0.955,0.347 0.977,0.413 0.988,0.456 0.994,0.4955 0.897,0.513 0.792,0.53 0.78,0.5 0.7776,0.46 0.767,0.514 0.763,0.569 0.757,0.623 0.754,0.6885 0.754,0.754 0.763,0.819 0.769,0.8845 0.773,0.917 0.789,0.961 0.773,0.955 0.773,0.968 0.557,0.976 0.295,0.976 0.142,0.968 0.135,0.961 0.15,0.917 0.157,0.841 0.164,0.776 0.174,0.694 0.173,0.612 0.167,0.547 0.161,0.509 0.154,0.476 0.141,0.4836 0.129,0.5217 0.054,0.505 0.002,0.489 0.004,0.474 0.039,0.462 0.013,0.391 0.004,0.347 0.003,0.29 0.01,0.244 0.032,0.217 0.0567,0.197 0.126,0.168 0.228,0.13 0.286,0.113 0.308,0.0915 0.337,0.073")
      .split(" ").map((p) => p.split(",").map(Number) as [number, number]),
  ],
  beanie: [trace([697, 62, 689, 744], "1095,160 1130,163 1170,175 1210,200 1240,235 1262,280 1275,320 1277,360 1270,420 1262,465 1265,483 1255,510 1240,545 1225,575 1210,600 1185,614 1150,612 1100,595 1040,572 980,545 920,515 870,485 830,455 805,435 798,418 802,405 820,370 835,330 848,300 865,290 885,265 905,235 930,212 960,192 1000,175 1050,163")],
  runner: [
    traceIn(RUNNER, RUN, "140,140 110,155 102,180 104,205 115,235 135,258 148,275 148,296 140,300 133,340 125,400 118,440 117,468 102,490 95,520 80,545 68,565 63,595 70,610 100,640 140,665 180,675 215,688 260,690 310,692 380,694 440,692 520,690 535,680 620,676 710,680 720,695 760,697 850,698 940,697 1020,690 1090,675 1150,658 1210,640 1260,615 1290,580 1305,555 1318,510 1310,475 1290,455 1260,437 1230,428 1150,410 1075,392 1026,378 980,350 972,335 930,320 900,310 870,300 850,285 805,270 790,255 755,245 740,225 705,210 690,180 665,178 640,160 610,130 580,115 555,125 525,150 500,175 492,205 500,225 480,245 440,268 400,275 350,272 310,250 285,220 262,190 235,180 205,180 180,200 176,175 170,152 155,142"),
    traceIn(RUNNER, RUN, "120,165 140,155 158,165 162,190 158,230 152,255 135,240 120,210 114,185"),
  ],
  court: [traceIn(COURT, CRT, "600,84 640,80 680,84 700,98 712,112 735,130 750,152 768,158 790,170 808,190 822,220 835,255 836,290 832,320 840,380 848,440 858,495 875,545 887,595 888,612 903,622 909,650 905,700 906,740 890,758 830,775 760,783 680,786 600,783 520,775 450,760 405,735 385,710 379,670 378,625 383,600 385,570 400,545 410,500 425,460 430,420 436,380 445,330 446,300 443,280 450,255 470,235 485,200 495,180 515,160 530,130 550,100 575,88")],
  haboob: [
    trace(HAB, "305,98 340,93 372,94 395,103 410,118 422,140 433,165 441,190 441,205 436,220 429,238 425,252 440,257 460,266 480,278 498,293 512,308 519,318 525,335 533,355 543,382 552,405 560,440 568,480 575,520 578,550 575,580 566,610 555,640 543,665 532,688 528,698 528,738 526,746 529,764 531,785 527,797 520,797 514,785 511,765 511,749 470,745 440,748 400,749 345,749 290,748 250,748 215,745 187,743 183,750 180,765 173,787 166,793 161,788 163,770 169,753 169,744 165,738 164,700 158,680 152,668 140,640 128,610 118,580 114,552 117,520 122,480 130,440 138,405 147,385 155,365 165,342 175,318 185,305 205,285 230,268 250,257 266,252 262,235 255,218 248,200 247,185 252,170 262,150 275,125 290,107"),
    trace(HAB, "177,757 173,774 168,786 165,780 168,766 172,757"),
    trace(HAB, "516,757 520,775 525,789 527,780 524,764 520,756"),
  ],
  ergHoodie: [trace(ERG, "1003,88 1030,85 1055,84 1080,87 1095,98 1108,118 1120,140 1133,165 1139,185 1135,205 1128,225 1122,245 1117,258 1130,268 1150,280 1170,290 1188,300 1198,312 1205,335 1211,365 1217,400 1224,440 1232,490 1239,540 1245,590 1249,640 1251,690 1252,720 1249,750 1246,780 1215,781 1186,779 1184,750 1183,722 1180,712 1178,735 1150,738 1120,742 1085,746 1050,748 1049,758 1047,768 1043,771 1040,768 1039,758 1040,748 1000,745 960,741 925,736 912,732 908,722 906,750 905,780 875,781 844,781 841,750 836,720 838,690 840,650 843,600 847,550 852,500 858,450 865,400 873,355 882,325 893,302 905,292 925,280 945,268 965,257 974,250 968,238 962,222 955,205 951,188 956,165 968,140 980,115 992,98")],
  crop: [trace(CRP, "350,87 365,93 385,105 405,122 425,142 445,167 458,190 467,215 470,235 463,248 450,258 442,265 455,270 475,280 495,293 512,308 525,332 537,358 548,383 550,392 556,420 563,450 569,480 573,515 576,550 578,590 578,625 574,660 568,695 563,720 558,730 552,735 552,750 549,770 518,771 489,769 487,752 484,733 478,725 471,710 465,690 460,660 456,635 453,619 420,616 380,614 345,613 300,613 265,615 247,617 243,640 238,665 232,695 226,718 219,730 214,735 215,752 214,769 180,771 150,769 149,752 147,733 140,725 134,705 128,680 124,650 122,610 122,570 126,530 130,490 135,450 140,425 147,397 150,387 160,360 170,335 182,310 200,295 220,281 240,270 256,264 243,257 233,246 228,234 233,215 242,190 252,168 268,145 288,122 310,103 332,91")],
  wideCargo: [trace(WID, "912,55 960,60 1010,62 1045,61 1090,59 1130,56 1158,53 1163,58 1165,75 1173,110 1183,150 1192,190 1200,230 1207,262 1214,270 1218,305 1222,350 1226,395 1229,418 1226,425 1228,470 1231,510 1235,560 1241,610 1247,660 1254,710 1260,750 1266,790 1266,797 1230,802 1180,808 1130,814 1085,818 1081,814 1079,780 1075,740 1070,690 1064,640 1059,590 1055,540 1050,500 1046,480 1043,477 1040,482 1036,500 1033,540 1029,590 1024,640 1018,690 1012,740 1007,780 1003,815 998,817 960,812 910,806 860,800 819,797 820,785 826,740 832,690 838,640 843,590 848,540 852,490 855,455 858,425 850,418 853,380 856,340 859,310 861,285 865,265 870,262 874,230 880,190 888,150 897,110 905,80 911,58")],
  knit: [trace(KNT, "266,100 285,106 320,110 345,111 372,110 405,106 424,99 432,102 441,113 470,123 500,135 530,150 545,162 553,172 560,185 572,200 583,230 592,265 603,310 613,355 622,400 630,445 637,490 645,535 652,580 659,625 664,670 665,705 666,740 665,756 640,762 610,766 592,766 586,745 578,715 570,690 558,665 547,640 540,622 537,616 535,640 530,670 525,700 521,715 520,745 518,764 480,766 430,764 345,763 260,764 200,765 176,764 172,750 170,715 168,690 163,660 158,630 155,606 150,615 143,640 133,665 122,690 114,712 110,740 105,763 95,766 60,762 30,757 24,755 24,720 24,690 26,650 32,610 40,560 48,510 57,455 65,410 75,360 87,310 100,260 112,220 125,192 135,178 150,163 165,152 190,138 215,127 240,116 251,111 258,104")],
  khamsin: [trace(KHM, "985,161 1000,164 1030,166 1060,163 1085,160 1100,162 1110,168 1113,180 1116,200 1121,215 1135,222 1160,232 1180,242 1196,250 1205,262 1220,280 1235,300 1246,315 1255,330 1270,350 1284,370 1290,385 1300,410 1310,435 1318,455 1326,490 1335,520 1341,548 1348,575 1356,600 1361,625 1361,635 1363,655 1362,663 1330,672 1300,678 1295,670 1290,655 1280,640 1270,620 1262,595 1250,575 1240,560 1230,545 1224,541 1224,580 1224,620 1224,661 1180,662 1120,663 1080,665 1048,667 1045,672 1040,671 1039,666 990,665 930,663 880,661 865,660 863,640 863,600 863,570 861,551 855,560 845,580 835,595 825,615 815,635 805,650 798,655 795,665 790,678 775,677 745,668 723,659 723,645 726,635 724,625 728,600 735,575 740,550 748,520 757,490 766,460 775,435 785,410 795,385 800,370 812,350 825,335 837,315 850,295 865,275 880,256 895,246 920,235 945,226 962,218 968,205 972,190 974,172 978,163")],
  scarf: [
    trace(SCF, "222,3 333,3 336,60 335,150 333,250 332,350 331,450 330,550 331,605 326,620 326,650 327,690 330,728 333,740 330,752 335,780 333,793 315,795 293,790 300,776 285,772 275,776 266,772 262,788 245,790 232,784 228,780 205,782 191,778 200,755 203,740 202,728 208,715 206,690 208,650 212,625 210,612 203,600 204,500 207,400 211,300 214,200 217,100 220,30"),
    trace(SCF, "364,3 364,30 362,100 361,200 362,300 365,400 368,500 370,600 375,612 379,625 375,650 373,690 375,718 369,730 371,745 371,760 364,782 380,788 398,785 397,772 400,780 418,777 425,776 421,790 435,795 452,792 460,785 455,770 466,774 480,784 500,780 515,775 508,758 502,742 502,725 496,712 494,690 493,660 492,625 496,612 501,600 498,550 495,450 490,350 485,250 480,150 476,60 473,3"),
    trace(SCF, "229,614 237,614 240,660 239,712 234,722 230,713 227,690 227,650"),
    trace(SCF, "259,614 269,614 270,660 270,713 264,722 260,713 258,690 258,650"),
    trace(SCF, "303,626 307,650 308,690 308,722 305,727 303,700 302,660"),
    trace(SCF, "392,620 398,620 398,660 398,713 395,720 391,713 391,690 392,650"),
    trace(SCF, "412,620 426,622 427,660 428,700 425,723 418,726 415,713 413,690 412,650"),
    trace(SCF, "465,617 474,614 476,650 476,690 477,713 471,725 467,713 465,690 464,650"),
  ],
  watch: [trace(WTC, "950,43 962,47 975,44 1000,52 1040,63 1080,80 1110,98 1140,122 1165,148 1185,172 1194,190 1194,212 1205,245 1212,275 1218,310 1224,345 1227,385 1225,408 1218,424 1200,430 1184,428 1172,418 1160,395 1145,370 1120,345 1095,330 1060,317 1020,310 980,308 940,310 900,318 860,332 830,348 808,368 795,392 784,418 772,428 750,430 734,423 727,405 725,385 724,345 728,300 733,260 737,225 740,215 737,195 742,180 760,155 780,130 805,108 835,88 870,70 910,55")],
  atlas: [
    trace(ATL, "944,290 960,286 990,283 1015,283 1030,287 1036,297 1045,305 1058,322 1068,342 1076,360 1100,361 1120,361 1140,368 1162,379 1160,392 1165,415 1168,432 1176,440 1179,470 1181,495 1181,520 1177,524 1175,515 1174,538 1165,543 1120,548 1060,556 1000,564 950,572 910,580 885,588 870,592 855,590 838,578 820,566 806,558 800,560 790,556 778,548 769,542 770,525 775,500 782,475 788,458 795,451 802,450 803,440 806,425 809,412 806,398 815,390 840,383 870,377 903,371 902,365 908,345 918,325 930,305 940,293"),
    trace(ATL, "963,368 965,345 969,325 976,310 990,306 1010,305 1017,310 1015,330 1013,350 1008,362 988,365"),
    trace(ATL, "1032,310 1040,318 1050,335 1057,352 1060,361 1031,362 1031,340 1031,320"),
    trace(ATL, "922,367 926,350 934,332 944,316 945,335 946,355 947,369"),
  ],
};

/** What a cut-out must not carry along: slivers of the studio floor between sleeve and body, between the threads of a fringe, under a sole or a brim. */
const zone = (points: string): [number, number][] => points.split(" ").map((p) => p.split(",").map(Number) as [number, number]);
const block = (x: number, y: number, w: number, h: number): [number, number][] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const CLEAR: Record<string, NonNullable<CutOptions["clear"]>> = {
  hoodie: [{ area: block(0.24, 0.725, 0.04, 0.08), light: [0.25, 0.45] }],
  anorak: [{ area: block(0.712, 0.68, 0.068, 0.21), light: [0.5, 0.66] }],
  scarf: [{ area: block(0.23, 0.69, 0.52, 0.24), light: [0.56, 0.74] }],
  watch: [{ area: block(0.02, 0.335, 0.75, 0.24), skin: true }, { area: block(0, 0.12, 0.05, 0.4), skin: true }],
  legion: [
    { area: zone("0.3539,0.7842 0.383,0.7792 0.4078,0.7722 0.4327,0.7635 0.4576,0.7518 0.4783,0.7398 0.4991,0.7261 0.5198,0.71 0.5406,0.6913 0.5572,0.6755 0.5696,0.6623 0.5862,0.6592 0.6069,0.655 0.6318,0.6521 0.6525,0.655 0.6705,0.6592 0.6745,0.6661 0.6774,0.6827 0.6786,0.6972 0.6815,0.7159 0.68,0.7366 0.6813,0.7454 0.6828,0.7574 0.6869,0.7823 0.6925,0.8072 0.7014,0.8237 0.7025,0.8323 0.7076,0.8535 0.7216,0.8789 0.7364,0.9028 0.7555,0.9248 0.7745,0.9376 0.796,0.9476 0.822,0.9499 0.846,0.9478 0.846,0.995 0.15,0.995 0.15,0.79 0.33,0.7865") },
    { area: zone("0,0.42 0.15,0.42 0.15,0.455 0.122,0.488 0.095,0.517 0.074,0.541 0.055,0.567 0.0425,0.597 0.0385,0.621 0.0425,0.65 0.055,0.68 0,0.72") },
    { area: block(0.82, 0.34, 0.08, 0.13), light: [0.55, 0.72] },
  ],
  falcon: [
    { area: zone("0,0.7 0.04,0.7 0.0545,0.7326 0.064,0.7441 0.0744,0.7547 0.0868,0.7661 0.0992,0.7784 0.1075,0.7882 0.1158,0.7969 0.1242,0.8045 0.1325,0.8106 0.143,0.8174 0.1535,0.8226 0.1618,0.8255 0.1704,0.8275 0.2243,0.8284 0.2298,0.8335 0.2358,0.837 0.2417,0.84 0.2477,0.8428 0.2537,0.8454 0.2596,0.8472 0.2656,0.8491 0.2715,0.8505 0.2805,0.8535 0.2894,0.8565 0.3013,0.86 0.32,0.8645 0.34,0.8675 0.36,0.87 0.36,1 0,1") },
    { area: zone("0.6,0.868 0.64,0.8665 0.67,0.8635 0.69,0.8605 0.701,0.8575 0.71,0.8552 0.7189,0.853 0.7278,0.8505 0.7368,0.8476 0.7442,0.845 0.7502,0.8428 0.7547,0.84 0.7606,0.8372 0.7655,0.8335 0.7718,0.829 0.7987,0.8277 0.8152,0.8258 0.8318,0.8226 0.8484,0.8187 0.8649,0.8142 0.8815,0.8093 0.8939,0.8045 0.9063,0.7977 0.9167,0.7912 0.9241,0.784 0.929,0.7757 0.932,0.7665 0.9382,0.7545 0.9444,0.7432 0.9498,0.7326 0.965,0.7 1,0.7 1,1 0.6,1") },
  ],
  ergMid: [
    { area: zone("0.04,0.73 0.19,0.755 0.23,0.785 0.23,0.8 0.04,0.8"), light: [0.22, 0.34] },
    { area: zone("0.5,0.757 0.68,0.745 0.68,0.8 0.5,0.8"), light: [0.2, 0.32] },
    { area: zone("0.9,0.745 0.98,0.735 0.98,0.8 0.85,0.8 0.85,0.79"), light: [0.22, 0.34] },
  ],
  duffel: [
    { area: block(0.07, 0.895, 0.86, 0.06), light: [0.22, 0.34] },
    { area: block(0.05, 0.82, 0.045, 0.08), light: [0.4, 0.55] },
    { area: block(0.9, 0.82, 0.045, 0.08), light: [0.4, 0.55] },
  ],
  rolltop: [
    { area: block(0.62, 0.87, 0.18, 0.09), light: [0.28, 0.42] },
    { area: block(0.77, 0.69, 0.13, 0.21), light: [0.35, 0.5] },
  ],
};

const hoodie: View = {
  id: S.hoodie, box: [0.12, 0.17, 0.76, 0.76], ground: "dark", alt: "The Ridge Hoodie in black, from the front, the camel and NOMAD stitched on the left chest",
  mends: [{ hole: [0.552, 0.408, 0.122, 0.07], from: [0.548, 0.484] }],
  marks: [mark("lockup", "stitch", 0.612, 0.436, 0.068, { expo: 0.66 })],
  cut: { dark: true, shape: SHAPES.hoodie, clear: CLEAR.hoodie },
};
const tee: View = { id: S.tee, box: [0.06, 0.06, 0.88, 0.88], ground: "dark", alt: "The Caravan Tee in charcoal, from the front", mends: [{ hole: [0.806, 0.4315, 0.034, 0.018], from: [0.806, 0.452] }], marks: [mark("lockup", "stitch", 0.615, 0.322, 0.074, { expo: 0.66, mm: 85 })], cut: { dark: true, shape: SHAPES.tee } };
const polo: View = { id: S.polo, box: [0, 0, 1, 1], ground: "dark", alt: "The Oasis Polo in sand, from the front", marks: [mark("lockup", "stitch", 0.65, 0.325, 0.1, { ...dark, expo: 0.75, mm: 80 })], cut: { dark: true, shape: SHAPES.polo } };
const shell: View = {
  id: S.shell, box: [0.03, 0.06, 0.94, 0.94], ground: "dark", alt: "The Sirocco Shell in black, from the front",
  mends: [{ rows: [0.36, 0.3955], edge: [0.8222, 0.8322, 0.8385], span: [0.027, 0.006] }],
  marks: [mark("lockup", "transfer", 0.642, 0.4, 0.085, { expo: 0.66, mm: 85 })],
  cut: { dark: true, shape: SHAPES.shell },
};
const cargo: View = { id: S.cargo, box: [0.1, 0.12, 0.8, 0.8], ground: "dark", alt: "The Wadi Cargo Pant in black, from the front, the camel and NOMAD stitched on the left thigh", marks: [thigh(0.618, 0.386, 0.056, { rot: -3 })], cut: { dark: true, shape: SHAPES.cargo } };
const cap: View = { id: S.cap, box: [0.04, 0.16, 0.92, 0.8], ground: "dark", alt: "The Nomad Cap in black", marks: [mark("lockup", "stitch", 0.437, 0.445, 0.16, { down: [107, 1], bow: -0.03, wrap: [0.5, -0.5], expo: 0.66, mm: 66 })], cut: { dark: true, shape: SHAPES.cap } };
const beanie: View = { id: S.beanie, box: [0.08, 0.28, 0.84, 0.68], ground: "dark", alt: "The Rib Beanie in sand", marks: [mark("lockup", "stitch", 0.505, 0.604, 0.105, { ...dark, rot: 30, down: [119, 1], expo: 0.8, mm: 70 })], cut: { dark: true, shape: SHAPES.beanie } };
const pack: View = { id: S.pack, box: [0.06, 0.16, 0.84, 0.84], ground: "dark", alt: "The Caravan Pack in black leather, the signature in foil on its front", marks: [mark("lockup", "foil", 0.395, 0.45, 0.12, { ...foil, rot: 3, down: [91, 1], expo: 0.75, mm: 80 })], cut: { dark: true, shape: SHAPES.pack } };
const legion: View = { id: S.legion, box: [0, 0, 1, 1], ground: "light", alt: "The Legion Cap in sand with its neck flap", marks: [mark("lockup", "stitch", 0.36, 0.405, 0.13, { ...dark, rot: 17, down: [103, 1], wrap: [0.4, -0.4], expo: 0.75, mm: 60 })], cut: { shadow: 0, clear: CLEAR.legion } };
const anorak: View = { id: S.anorak, box: [0, 0, 1, 1], ground: "light", alt: "The Shamal Anorak in black, worn by the ambassador", name: "Worn", marks: [mark("lockup", "transfer", 0.605, 0.432, 0.088, { expo: 0.7, mm: 85 })], cut: { shadow: 0, clear: CLEAR.anorak } };
const wornHoodie: View = { id: S.wornHoodie, box: [0, 0, 1, 1], ground: "light", alt: "The Ridge Hoodie worn by the ambassador", name: "Worn", marks: [mark("lockup", "stitch", 0.665, 0.655, 0.085, { expo: 0.62 })] };

export const VIEWS: Record<string, View> = {
  /* the signature pieces, photographed on their own under one light */
  "ridge-hoodie-front": hoodie,
  "ridge-hoodie-mark": close(hoodie, [0.5, 0.36, 0.26, 0.195]),
  "ridge-hoodie-worn": wornHoodie,
  "ridge-hoodie-her": { id: S.wornHerHoodie, box: [0, 0, 1, 1], ground: "light", alt: "The Ridge Hoodie worn by the ambassador, close up", name: "Worn, close", marks: [mark("lockup", "stitch", 0.8, 0.895, 0.17, { rot: -2, expo: 0.74 })] },
  "ridge-hoodie-full": { id: S.wornRidge, box: [0, 0, 1, 1], ground: "light", alt: "The Ridge uniform head to toe: cap, hoodie and cargo pant", name: "Head to toe", marks: [mark("lockup", "stitch", 0.241, 0.0755, 0.044, { expo: 0.64, mm: 66 }), mark("lockup", "stitch", 0.322, 0.257, 0.058, { expo: 0.62 }), thigh(0.32, 0.505, 0.04)] },
  "caravan-tee-front": tee,
  "caravan-tee-mark": close(tee, [0.475, 0.222, 0.28, 0.21]),
  "caravan-tee-neck": close(tee, [0.26, 0.12, 0.44, 0.33], "Collar", "The ribbed collar of the Caravan Tee, close up"),
  "oasis-polo-front": polo,
  "oasis-polo-mark": close(polo, [0.47, 0.2, 0.36, 0.27]),
  "oasis-polo-collar": close(polo, [0.22, 0.06, 0.5, 0.375], "Collar", "The tipped collar and zip placket of the Oasis Polo, close up"),
  "sirocco-shell-front": shell,
  "sirocco-shell-mark": close(shell, [0.5, 0.29, 0.29, 0.2175]),
  "sirocco-shell-worn": { id: S.wornPack, box: [0, 0, 1, 1], ground: "light", alt: "The Sirocco Shell worn open over a charcoal tee with the pack", name: "Worn", mends: [{ hole: [0.6457, 0.4307, 0.034, 0.025], from: [0.6555, 0.458] }], marks: [mark("lockup", "label", 0.335, 0.272, 0.032, { ...woven, rot: -4, expo: 0.6, mm: 36 }), mark("lockup", "transfer", 0.508, 0.478, 0.052, { rot: 2, expo: 0.75, mm: 85 })] },
  "sirocco-shell-back": { id: S.wornBack, box: [0, 0, 1, 1], ground: "light", alt: "The Sirocco Shell from the back, a small camel under the collar", name: "Back", marks: [mark("camel", "transfer", 0.553, 0.343, 0.05, { rot: 3, expo: 0.62, mm: 55 })] },
  "sirocco-shell-her": { id: S.wornHerShell, box: [0, 0, 1, 1], ground: "light", alt: "The Sirocco Shell worn by the ambassador, head to toe", name: "Head to toe", mends: [{ at: [0.7309, 0.2696], from: [0.7378, 0.2838], r: [0.0112, 0.015], tilt: -15, turn: 2.6 }], marks: [mark("lockup", "label", 0.512, 0.1165, 0.03, { ...woven, expo: 0.6, mm: 36 }), mark("lockup", "transfer", 0.605, 0.335, 0.05, { expo: 0.62, mm: 85 }), thigh(0.607, 0.5475, 0.036)] },
  "shamal-anorak-worn": anorak,
  "shamal-anorak-mark": close(anorak, [0.44, 0.32, 0.33, 0.2475]),
  "shamal-anorak-pocket": close(anorak, [0.27, 0.45, 0.46, 0.345], "Pocket", "The storm flap and snap of the Shamal Anorak, close up"),
  "wadi-cargo-front": cargo,
  "wadi-cargo-worn": { id: S.wornCargo, box: [0, 0, 1, 1], ground: "light", alt: "The Wadi Cargo Pant worn, walking", name: "Worn", marks: [thigh(0.632, 0.247, 0.066)] },
  "wadi-cargo-mark": close(cargo, [0.49, 0.31, 0.24, 0.18]),
  "nomad-cap-front": cap,
  "nomad-cap-mark": close(cap, [0.26, 0.31, 0.36, 0.27]),
  "rib-beanie-front": beanie,
  "rib-beanie-mark": close(beanie, [0.36, 0.49, 0.3, 0.225]),
  "caravan-pack-front": pack,
  "caravan-pack-mark": close(pack, [0.24, 0.33, 0.32, 0.24]),
  "legion-cap-front": legion,
  "legion-cap-mark": close(legion, [0.2, 0.24, 0.34, 0.34]),

  /* the wider range, photographed on a light studio ground */
  "erg-hoodie-front": { id: S.erg, box: [0, 0, 0.4919, 0.605], ground: "light", alt: "The Erg Technical Hoodie in charcoal, from the front", marks: [mark("lockup", "stitch", 0.3215, 0.29, 0.041, { expo: 0.8, mm: 78 })], cut: { shape: SHAPES.ergHoodie, shadow: 0 } },
  "erg-hoodie-back": { id: S.erg, box: [0.5081, 0, 0.4919, 0.605], ground: "light", alt: "The Erg Technical Hoodie from the back", name: "Back", marks: [mark("camel", "stitch", 0.757, 0.222, 0.03, { mm: 55 })] },
  "erg-hoodie-pocket": { id: S.erg, box: [0.5081, 0.6172, 0.4919, 0.3828], ground: "light", alt: "The bonded chest pocket and grid fleece, close up", name: "Pocket" },
  "wahiba-overshirt-front": { id: S.wahiba, box: [0, 0, 0.5556, 0.5139], ground: "light", alt: "The Wahiba Overshirt in sand, from the front", marks: [mark("lockup", "stitch", 0.3545, 0.2435, 0.036, { ...dark, expo: 0.8, mm: 65 })], cut: { shadow: 0 } },
  "wahiba-overshirt-pocket": { id: S.wahiba, box: [0.5706, 0.5252, 0.4294, 0.4748], ground: "light", alt: "The chest pocket of the Wahiba Overshirt with the signature stitched below its flap", name: "Pocket", marks: [mark("lockup", "stitch", 0.735, 0.878, 0.125, { ...dark, rot: 23, down: [113, 1], mm: 65 })] },
  "wahiba-overshirt-folded": { id: S.wahiba, box: [0, 0.5252, 0.5556, 0.4748], ground: "light", alt: "The Wahiba Overshirt, folded", name: "Folded", marks: [mark("lockup", "stitch", 0.276, 0.84, 0.043, { ...dark, rot: 28, down: [135, 0.9], mm: 65 })] },
  "wahiba-overshirt-back": { id: S.wahiba, box: [0.5718, 0, 0.4282, 0.5139], ground: "light", alt: "The Wahiba Overshirt from the back, a small camel on the yoke", name: "Back", marks: [mark("camel", "stitch", 0.833, 0.122, 0.027, { ...dark, expo: 0.8, mm: 50 })] },
  "khamsin-jacket-front": { id: S.khamsin, box: [0, 0, 0.4965, 0.4], ground: "light", alt: "The Khamsin Insulated Jacket in black, from the front", marks: [mark("lockup", "stitch", 0.307, 0.1525, 0.046, { expo: 0.8, mm: 85 })], cut: { shape: SHAPES.khamsin, shadow: 0 } },
  "khamsin-jacket-collar": { id: S.khamsin, box: [0.5035, 0.5026, 0.4965, 0.4974], ground: "light", alt: "The stand collar and chest of the Khamsin Jacket, close up", name: "Collar", marks: [mark("lockup", "stitch", 0.9, 0.874, 0.125, { expo: 0.8, mm: 85 })] },
  "khamsin-jacket-folded": { id: S.khamsin, box: [0, 0.5026, 0.4965, 0.4974], ground: "light", alt: "The Khamsin Insulated Jacket, folded", name: "Folded", marks: [mark("lockup", "stitch", 0.308, 0.768, 0.05, { rot: 36, down: [134, 0.9], expo: 0.8, mm: 85 })] },
  "khamsin-jacket-back": { id: S.khamsin, box: [0.5035, 0, 0.4965, 0.4], ground: "light", alt: "The Khamsin Insulated Jacket from the back", name: "Back", marks: [mark("camel", "stitch", 0.753, 0.118, 0.03, { expo: 0.8, mm: 55 })] },
  "haboob-windbreaker-front": { id: S.haboob, box: [0, 0, 0.4954, 0.6467], ground: "light", alt: "The Haboob Windbreaker in sand and black, from the front", marks: [mark("lockup", "transfer", 0.318, 0.245, 0.05, { expo: 0.85, mm: 85 })], cut: { shape: SHAPES.haboob, shadow: 0 } },
  "haboob-windbreaker-back": { id: S.haboob, box: [0.5046, 0, 0.4954, 0.6467], ground: "light", alt: "The Haboob Windbreaker from the back, NOMAD across the yoke", name: "Back", marks: [mark("word", "transfer", 0.748, 0.237, 0.085, { expo: 0.85, mm: 150 })] },
  "haboob-windbreaker-folded": { id: S.haboob, box: [0, 0.6519, 0.4965, 0.3481], ground: "light", alt: "The Haboob Windbreaker, folded", name: "Folded", marks: [mark("lockup", "transfer", 0.279, 0.757, 0.044, { rot: -25, down: [46, 0.8], expo: 0.85, mm: 85 })] },
  "haboob-windbreaker-zip": { id: S.haboob, box: [0.5035, 0.6519, 0.4965, 0.3481], ground: "light", alt: "The zip and crinkled nylon of the Haboob Windbreaker, close up", name: "Zip" },
  "dune-knit-front": { id: S.knit, box: [0, 0, 0.5602, 0.5009], ground: "light", alt: "The Dune Knit Crew in charcoal, from the front", marks: [mark("lockup", "stitch", 0.365, 0.163, 0.054, { expo: 0.8, mm: 85 })], cut: { shape: SHAPES.knit, shadow: 0 } },
  "dune-knit-worn": { id: S.wornKnit, box: [0, 0, 1, 1], ground: "light", alt: "The Dune Knit Crew worn with the Shamal Scarf", name: "Worn", marks: [mark("lockup", "label", 0.135, 0.79, 0.05, { ...woven, rot: -4, expo: 0.7, mm: 45 })] },
  "dune-knit-folded": { id: S.knit, box: [0, 0.5069, 0.5602, 0.4931], ground: "light", alt: "The Dune Knit Crew, folded", name: "Folded", marks: [mark("lockup", "stitch", 0.42, 0.738, 0.052, { rot: 24, down: [132, 0.95], expo: 0.8, mm: 85 })] },
  "dune-knit-neck": { id: S.knit, box: [0.5694, 0.5069, 0.4306, 0.4931], ground: "light", alt: "The honey line inside the ribbed neck, close up", name: "Neck" },
  "dune-knit-back": { id: S.knit, box: [0.5706, 0, 0.4294, 0.5009], ground: "light", alt: "The Dune Knit Crew from the back", name: "Back", marks: [mark("camel", "stitch", 0.848, 0.1, 0.032, { expo: 0.8, mm: 55 })] },
  "liwa-crop-hoodie-front": { id: S.crop, box: [0, 0, 0.4965, 0.4983], ground: "light", alt: "The Liwa Cropped Hoodie in bone, from the front", marks: [mark("lockup", "stitch", 0.319, 0.215, 0.044, { ...dark, expo: 0.8, mm: 80 })], cut: { shape: SHAPES.crop, shadow: 0 } },
  "liwa-crop-hoodie-hood": { id: S.crop, box: [0.5023, 0.5026, 0.4977, 0.4974], ground: "light", alt: "The hood, drawcords and brushed fleece, close up", name: "Hood" },
  "liwa-crop-hoodie-back": { id: S.crop, box: [0.5023, 0, 0.4977, 0.4983], ground: "light", alt: "The Liwa Cropped Hoodie from the back", name: "Back", marks: [mark("camel", "stitch", 0.752, 0.192, 0.03, { ...dark, expo: 0.8, mm: 55 })] },
  "wadi-wide-cargo-front": { id: S.wide, box: [0, 0, 0.4919, 0.4939], ground: "light", alt: "The Wadi Wide Cargo in black, from the front, the camel and NOMAD stitched on the left thigh", marks: [thigh(0.303, 0.1165, 0.037, { rot: -4, expo: 0.78 })], cut: { shape: SHAPES.wideCargo, shadow: 0 } },
  "wadi-wide-cargo-mark": { id: S.wide, box: [0.223, 0.056, 0.16, 0.12], ground: "light", alt: "The camel and NOMAD stitched on the left thigh of the Wadi Wide Cargo, close up", name: "The mark", marks: [thigh(0.303, 0.1165, 0.037, { rot: -4, expo: 0.78 })] },
  "wadi-wide-cargo-pocket": { id: S.wide, box: [0.5081, 0.5069, 0.4919, 0.4931], ground: "light", alt: "The cargo pocket of the Wadi Wide Cargo with its flap and button, close up", name: "Pocket" },
  "wadi-wide-cargo-folded": { id: S.wide, box: [0, 0.5069, 0.4919, 0.4931], ground: "light", alt: "The Wadi Wide Cargo, folded", name: "Folded", marks: [thigh(0.268, 0.708, 0.05, { rot: 30, down: [121, 0.95], expo: 0.8 })] },
  "wadi-wide-cargo-back": { id: S.wide, box: [0.5081, 0, 0.4919, 0.4939], ground: "light", alt: "The Wadi Wide Cargo from the back", name: "Back" },
  "watch-cap-front": { id: S.watch, box: [0, 0, 0.4896, 0.4965], ground: "light", alt: "The Merino Watch Cap in charcoal, worn", name: "Worn", marks: [mark("lockup", "label", 0.19, 0.135, 0.048, { ...woven, bow: -0.02, expo: 0.8, mm: 36 })], cut: { shape: SHAPES.watch, shadow: 0, clear: CLEAR.watch } },
  "watch-cap-side": { id: S.watch, box: [0, 0.5052, 0.4907, 0.4948], ground: "light", alt: "The Merino Watch Cap from the side", name: "Side", marks: [mark("lockup", "label", 0.14, 0.587, 0.042, { ...woven, rot: 2, wrap: [0.4, -0.5], expo: 0.8, mm: 36 })] },
  "watch-cap-cuff": { id: S.watch, box: [0.5023, 0.5052, 0.4977, 0.4948], ground: "light", alt: "The folded cuff with its woven label, close up", name: "Label", marks: [mark("lockup", "label", 0.665, 0.79, 0.085, { ...woven, rot: 24, down: [108, 0.75], expo: 0.8, mm: 36 })] },
  "watch-cap-back": { id: S.watch, box: [0.5023, 0, 0.4977, 0.4965], ground: "light", alt: "The Merino Watch Cap from the back", name: "Back" },
  "falcon-crossbody-front": { id: S.falcon, box: [0, 0, 0.4907, 0.513], ground: "light", alt: "The Falcon Crossbody in sand canvas, hanging from its strap", marks: [mark("lockup", "stitch", 0.215, 0.392, 0.055, { ...dark, rot: 19, down: [106, 1], mm: 60 })] },
  "falcon-crossbody-flat": { id: S.falcon, box: [0, 0.5304, 0.4907, 0.4696], ground: "light", alt: "The Falcon Crossbody in sand canvas, from the front", name: "Front", marks: [mark("lockup", "stitch", 0.24, 0.886, 0.06, { ...dark, mm: 60 })], cut: { holes: true, shadow: 0, clear: CLEAR.falcon } },
  "falcon-crossbody-zip": { id: S.falcon, box: [0.5116, 0.5295, 0.4884, 0.4705], ground: "light", alt: "The zips and stitched signature of the Falcon Crossbody, close up", name: "Zips", marks: [mark("lockup", "stitch", 0.86, 0.862, 0.165, { ...dark, rot: -20, down: [76, 1], mm: 60 })] },
  "falcon-crossbody-back": { id: S.falcon, box: [0.5116, 0, 0.4884, 0.513], ground: "light", alt: "The Falcon Crossbody from the back", name: "Back" },
  "erg-rolltop-front": { id: S.rolltop, box: [0.0949, 0.1389, 0.4213, 0.4297], ground: "light", alt: "The Erg Roll-Top Pack in black, from the front", marks: [mark("lockup", "transfer", 0.247, 0.405, 0.072, { rot: 1.5, down: [90, 1] })], cut: { holes: true, clear: CLEAR.rolltop } },
  "erg-rolltop-side": { id: S.rolltop, box: [0.0949, 0.5911, 0.4213, 0.4089], ground: "light", alt: "The Erg Roll-Top Pack with a bottle in its side pocket", name: "Side", marks: [mark("lockup", "transfer", 0.243, 0.835, 0.062, { rot: 1.5, down: [90, 1] })] },
  "erg-rolltop-back": { id: S.rolltop, box: [0.5463, 0.1389, 0.4213, 0.4288], ground: "light", alt: "The padded straps and back panel of the Erg Roll-Top", name: "Back" },
  "erg-rolltop-buckle": { id: S.rolltop, box: [0.5463, 0.5911, 0.4213, 0.4089], ground: "light", alt: "The roll-top and its buckle, close up", name: "Buckle" },
  "liwa-duffel-front": { id: S.duffel, box: [0, 0, 0.4965, 0.335], ground: "light", alt: "The Liwa Duffel in black with brown leather, from the front", marks: [mark("lockup", "stitch", 0.246, 0.2345, 0.055, { mm: 85 })], cut: { holes: true, clear: CLEAR.duffel } },
  "liwa-duffel-strap": { id: S.duffel, box: [0.5046, 0.345, 0.4954, 0.6507], ground: "light", alt: "The leather shoulder pad of the Liwa Duffel with the camel in foil", name: "Strap", marks: [mark("camel", "foil", 0.752, 0.468, 0.04, { ...foil, expo: 0.85, mm: 32 })] },
  "liwa-duffel-back": { id: S.duffel, box: [0.5035, 0, 0.4965, 0.335], ground: "light", alt: "The Liwa Duffel from the back, NOMAD in foil on the leather base", name: "Back", marks: [mark("word", "foil", 0.7565, 0.2885, 0.07, { ...foil, expo: 0.85, mm: 110 })] },
  "liwa-duffel-open": { id: S.duffel, box: [0, 0.345, 0.4965, 0.6507], ground: "light", alt: "The Liwa Duffel from above, open", name: "Open" },
  "atlas-weekender-front": { id: S.atlas, box: [0, 0.2465, 1, 0.3707], ground: "light", alt: "The Atlas Weekender in espresso leather", marks: [mark("lockup", "foil", 0.492, 0.508, 0.085, { ...foil, rot: -7, down: [94, 1], expo: 0.9, mm: 85 })], cut: { shape: SHAPES.atlas } },
  "atlas-weekender-end": { id: S.atlas, box: [0, 0.6311, 0.4907, 0.3689], ground: "light", alt: "The end pocket of the Atlas Weekender with the signature in foil", name: "End pocket", marks: [mark("lockup", "foil", 0.246, 0.905, 0.07, { ...foil, expo: 0.9, mm: 85 })] },
  "atlas-weekender-strap": { id: S.atlas, box: [0, 0, 0.4907, 0.2326], ground: "light", alt: "The Atlas Weekender with its shoulder strap", name: "With strap", marks: [mark("lockup", "foil", 0.243, 0.153, 0.05, { ...foil, expo: 0.9, mm: 85 })] },
  "atlas-weekender-handles": { id: S.atlas, box: [0.5093, 0.6311, 0.4907, 0.3689], ground: "light", alt: "The rolled leather handles, close up", name: "Handles" },
  "dune-runner-side": { id: S.runner, box: RUNNER, ground: "light", alt: "The Dune Runner in sand suede and cream mesh, in profile", mends: [{ hole: [0.204, 0.2095, 0.02, 0.0125], from: [0.182, 0.2165] }], marks: [mark("camel", "stitch", 0.09, 0.284, 0.045, { expo: 0.75, mm: 32 })], cut: { shape: SHAPES.runner, snap: 0.007, shadowFrom: 0.12, shadowIn: [0.02, 0.76, 0.96, 0.18] } },
  "dune-runner-light": { id: S.runnerSide, box: [0, 0, 1, 1], ground: "light", alt: "The Dune Runner under a shaft of light", name: "Profile", mends: [{ area: [[0.55252, 0.38569], [0.56048, 0.38569], [0.56127, 0.39205], [0.55464, 0.39841], [0.54615, 0.4083], [0.5366, 0.40477], [0.53873, 0.40124], [0.54509, 0.39488]], shift: [0.02785, 0.00707] }], marks: [mark("camel", "stitch", 0.785, 0.655, 0.075, { expo: 0.75, mm: 32 })] },
  "dune-runner-heel": { id: S.runner, box: [0, 0.5113, 0.4838, 0.4887], ground: "light", alt: "The heel of the Dune Runner", name: "Heel", marks: [mark("camel", "stitch", 0.18, 0.752, 0.04, { expo: 0.75, mm: 32 })] },
  "dune-runner-inner": { id: S.runner, box: [0.5162, 0.06, 0.4838, 0.36], ground: "light", alt: "The inner side of the Dune Runner", name: "Inner side", marks: [mark("camel", "stitch", 0.905, 0.284, 0.045, { expo: 0.75, mm: 32 })] },
  "dune-runner-sole": { id: S.runner, box: [0.5162, 0.5104, 0.4838, 0.4896], ground: "light", alt: "The mesh and the dune line along the sole, close up", name: "Sole" },
  "dune-runner-air": { id: S.runnerAir, box: [0, 0, 1, 1], ground: "scene", alt: "The Dune Runner floating in a shaft of light", name: "In the air", mends: [{ area: [[0.46233, 0.28435], [0.47952, 0.28265], [0.48016, 0.29113], [0.47698, 0.30809], [0.47316, 0.31233], [0.45406, 0.31233], [0.45533, 0.3064], [0.45915, 0.29452]], shift: [0.03979, -0.0106] }], marks: [mark("camel", "stitch", 0.7, 0.395, 0.062, { rot: -24, expo: 0.75, mm: 32 })] },
  "erg-mid-side": { id: S.mid, box: [0, 0, 0.4942, 0.3932], ground: "light", alt: "The Erg Mid in olive nubuck, in profile", marks: [mark("camel", "transfer", 0.402, 0.247, 0.05, { mm: 42 })], cut: { holes: true, clear: CLEAR.ergMid } },
  "erg-mid-heel": { id: S.mid, box: [0, 0.4054, 0.4942, 0.5946], ground: "light", alt: "The heel of the Erg Mid with the signature on its counter", name: "Heel", marks: [mark("lockup", "transfer", 0.243, 0.755, 0.105, { bow: 0.01, mm: 50 })] },
  "erg-mid-close": { id: S.mid, box: [0.5058, 0.4054, 0.4942, 0.5946], ground: "light", alt: "The collar, laces and heel of the Erg Mid, close up", name: "Close", marks: [mark("camel", "transfer", 0.9, 0.775, 0.095, { mm: 42 })] },
  "erg-mid-pair": { id: S.mid, box: [0.5058, 0, 0.326, 0.3932], ground: "light", alt: "A pair of Erg Mids from the front", name: "Pair" },
  "medina-court-front": { id: S.court, box: COURT, ground: "light", alt: "The Medina Court in bone leather, from the front", marks: [mark("camel", "foil", 0.703, 0.226, 0.034, { ...foil, expo: 0.75, mm: 28 })], cut: { shape: SHAPES.court, snap: 0.008, shadowFrom: 0.14, shadowIn: [0.06, 0.74, 0.94, 0.26] } },
  "medina-court-heel": { id: S.court, box: [0, 0.5026, 0.4977, 0.4974], ground: "light", alt: "The suede heel of the Medina Court with the signature stitched on it", name: "Heel", marks: [mark("lockup", "stitch", 0.238, 0.667, 0.085, { ink: "#5b3d26", bow: 0.02, expo: 0.75, mm: 40 })] },
  "medina-court-side": { id: S.court, box: [0, 0.1, 0.4977, 0.3983], ground: "light", alt: "The Medina Court from the side, NOMAD in foil on the leather", name: "Side", marks: [mark("word", "foil", 0.1, 0.376, 0.09, { ...foil, rot: 3.5, expo: 0.75, mm: 45 })] },
  "medina-court-toe": { id: S.court, box: [0.5023, 0.5026, 0.4977, 0.4974], ground: "light", alt: "The perforated toe and stitched sole, close up", name: "Toe" },
  "shamal-scarf-folded": { id: S.scarf, box: [0, 0, 0.4977, 0.4991], ground: "light", alt: "The Shamal Scarf in charcoal wool, folded, with its woven label", marks: [mark("lockup", "label", 0.245, 0.262, 0.055, { ...woven, rot: -20.9, down: [38, 0.62], mm: 45 })] },
  "shamal-scarf-hanging": { id: S.scarf, box: [0.5023, 0, 0.4977, 0.4991], ground: "light", alt: "The Shamal Scarf hanging, its label above the knotted fringe", name: "Hanging", marks: [mark("lockup", "label", 0.787, 0.325, 0.036, { ...woven, mm: 45 })], cut: { shape: SHAPES.scarf, shadow: 0, snap: 0.005, parts: 2, clear: CLEAR.scarf } },
  "shamal-scarf-fringe": { id: S.scarf, box: [0.5012, 0.5017, 0.4988, 0.4983], ground: "light", alt: "The knotted fringe of the Shamal Scarf, close up", name: "Fringe" },
};

const L = (id: string, alt: string, marks: Placement[]): View => ({ id, box: [0, 0, 1, 1], ground: "green", alt, marks });
const chest = (x: number, y: number, w: number, more: More = {}) => mark("lockup", "stitch", x, y, w, { expo: 0.64, ...more });
const crown = (x: number, y: number, w: number, more: More = {}) => mark("lockup", "stitch", x, y, w, { expo: 0.64, mm: 66, ...more });
const cuff = (x: number, y: number, w: number, more: More = {}) => mark("lockup", "label", x, y, w, { ...woven, expo: 0.6, mm: 36, ...more });
/** The seven uniforms, photographed on a green ground so the figures can stand anywhere. */
export const LOOK_VIEWS: Record<string, View> = {
  "look-ridge": L("hf_20261212_191139_b4e7b292-7569-4772-9441-967be60cd3df", "The ambassador in the black Nomad Cap, Ridge Hoodie and Wadi Cargo Pant", [crown(0.497, 0.1735, 0.04), chest(0.587, 0.315, 0.052), thigh(0.58, 0.5265, 0.036)]),
  "look-sirocco": L("hf_20261212_191404_ac9f6244-6461-4385-93e2-755213207713", "The ambassador in the Merino Watch Cap, the Sirocco Shell over a charcoal tee and the Wadi Cargo Pant", [cuff(0.482, 0.171, 0.024), mark("lockup", "transfer", 0.588, 0.337, 0.044, { expo: 0.64, mm: 90 }), thigh(0.586, 0.5255, 0.033)]),
  "look-oasis": L("hf_20261212_191154_cd30f163-78f6-45c0-8785-e7c81fbc957a", "The ambassador in the sand Oasis Polo with the Caravan Pack and the Wadi Cargo Pant", [chest(0.572, 0.322, 0.05, { ...dark, expo: 0.75, mm: 80 }), thigh(0.573, 0.532, 0.038)]),
  "look-shamal": L("hf_20261212_191203_a7d84fa6-6e8f-4711-b3bb-f64402395bfc", "The ambassador in the black Shamal Anorak with the sand Rib Beanie and the Wadi Cargo Pant", [crown(0.577, 0.0728, 0.031, { ...dark, expo: 0.8, mm: 50, down: [90, 0.85] }), mark("lockup", "transfer", 0.655, 0.285, 0.06, { expo: 0.64 }), thigh(0.643, 0.6115, 0.042)]),
  "look-shamal-her": L("hf_20261212_191416_d1cd07b6-857a-4d8c-8483-aea1a92b2500", "The ambassador in the black Shamal Anorak, the Nomad Cap and the Wadi Cargo Pant", [crown(0.472, 0.1435, 0.037, { rot: -4 }), mark("lockup", "transfer", 0.634, 0.322, 0.046, { expo: 0.64 }), thigh(0.594, 0.5878, 0.033)]),
  "look-sand": L("hf_20261212_204218_b579332e-f5b0-44de-8e89-41b8b28b508e", "The ambassador head to toe in sand: hoodie, cargo trousers, rib beanie and cream sneakers", [chest(0.622, 0.335, 0.052, { ...dark, expo: 0.75 })]),
  "look-winter": L("hf_20261212_204401_999c7f11-aa95-48e5-9d22-7d2caabd6424", "The ambassador in the Dune Knit Crew with the Shamal Scarf, the Wadi Cargo Pant and the Dune Runner", [chest(0.615, 0.262, 0.054), mark("lockup", "label", 0.355, 0.4135, 0.03, { ...woven, expo: 0.6, mm: 45 }), thigh(0.592, 0.552, 0.039, { rot: -1 })]),
};

const P = (id: string, alt: string, marks: Placement[] = [], mends: Repair[] = [], box: Box = [0, 0, 1, 1]): View => ({ id, box, ground: "scene", alt, marks, mends });
/** Places: the desert pictures (landscape, camels and riders; no garment is shown as a product) and the campaign with the two ambassadors. */
export const SCENES: Record<string, View> = {
  "desert-crest": { ...P("hf_20261223_000005_3a6d3ff7-5fd8-4018-96ee-cd1b023344e9", "Three camels, a rider and a guide walking along the crest of a dune at first light"), land: { crest: [[0, 0.69], [0.2, 0.705], [0.4, 0.7215], [0.5, 0.732], [0.75, 0.7645], [1, 0.797]], walkers: [0.446, 0.62, 0.306, 0.155] } },
  "desert-crest-tall": { ...P("hf_20261223_102246_2e2566e5-dad4-4cdf-a022-af6bc8a409e1", "Three camels, a rider and a guide on the crest of a dune at first light, a sunlit face of sand running down to the viewer"), land: { crest: [[0, 0.556], [0.25, 0.565], [0.4, 0.573], [0.5, 0.5773], [0.6, 0.5825], [0.7, 0.5876], [1, 0.6016]], walkers: [0.308, 0.513, 0.39, 0.085] } },
  "desert-crest-night": P("hf_20261223_000904_6cf5563c-3132-4751-b165-90ad4dfd9866", "The same crest at night"),
  "desert-slope": P("hf_20261223_000135_adfd323a-3df1-4c05-803c-5f18026ef364", "A tall dune split between sun and shadow, camels passing at its foot"),
  "desert-camel": P("hf_20261223_000140_a87b5674-7a19-4813-ba02-4f191b42b1c9", "A camel in profile with a rope halter and a brass bell"),
  "desert-rider": P("hf_20261223_000144_8dbc9a2b-57a7-4a28-b154-5176f968806d", "A rider wrapped in a wool blanket, only his eyes showing"),
  "desert-her": P("hf_20261223_000204_8bbb9add-69d2-4762-9bb4-1e9f9232815f", "A woman in a wide wool cape beside a kneeling camel"),
  "desert-away": P("hf_20261223_000209_d75b8f68-1d9c-4df3-9c70-2f136a8beaf9", "A rider in a rust-red cloak riding toward two crossing dunes"),
  "desert-camp": P("hf_20261223_000212_fd4b5691-d143-4457-9882-298f05e02739", "A black tent, a small fire and resting camels under the Milky Way"),
  "desert-above": P("hf_20261223_000217_1e6093ef-c4fc-4084-aefa-5e5fefb6e74a", "Dunes from high above, two lines of camels on their crests"),
  "campaign-road": P("hf_20261213_002452_597e3b64-47f6-4d83-b880-eed9937f8fe0", "The two ambassadors walking down an empty desert road at dawn, she in the Haboob Windbreaker, he in the Khamsin Jacket", [chest(0.6665, 0.35, 0.0145, { ...dark, expo: 0.62, mm: 85 }), chest(0.8465, 0.35, 0.0155, { expo: 0.44 }), thigh(0.6625, 0.578, 0.011, { expo: 0.45 })]),
  "campaign-crest": P("hf_20261213_002455_7cde6435-0f80-40b8-ab32-fa721d564e7f", "The ambassadors on the crest of a dune in the last light, he in the Ridge Hoodie, she in the Sirocco Shell", [crown(0.5265, 0.1435, 0.0105, { ...dark, expo: 0.62, mm: 50, rot: 6, down: [100, 1] }), chest(0.576, 0.335, 0.0165, { expo: 0.44 }), mark("lockup", "transfer", 0.757, 0.29, 0.013, { expo: 0.44 }), thigh(0.571, 0.58, 0.012, { expo: 0.45 }), thigh(0.7565, 0.445, 0.0105, { expo: 0.45 })], [{ at: [0.7902, 0.1952], from: [0.7926, 0.2111], r: [0.0042, 0.005], tilt: -10, turn: 5.5 }]),
  "campaign-storm": P("hf_20261213_002244_3dcf81ac-6382-4cab-b5bf-d65759e5c1a7", "The ambassador walking out of a sandstorm in a hooded black anorak", [mark("lockup", "transfer", 0.71, 0.37, 0.022, { expo: 0.52 }), thigh(0.7115, 0.615, 0.0145, { expo: 0.5 })]),
  "campaign-blue-hour": P("hf_20261213_002326_bc7409d1-700e-4149-b4e7-d05b4c0d4d5e", "The ambassadors on a dune after sunset, he in the Dune Knit and Shamal Scarf, she in the Liwa Cropped Hoodie", [crown(0.4425, 0.1745, 0.0105, { ...dark, expo: 0.55, mm: 50, rot: 10, down: [100, 1] }), chest(0.476, 0.33, 0.0145, { ...dark, expo: 0.6 }), thigh(0.4595, 0.513, 0.0112, { expo: 0.42 })]),
  "campaign-city": P("hf_20261212_201923_4e9e9bce-265b-4e10-a83e-669e099924d5", "The ambassadors crossing a wet square at night, she in the Haboob Windbreaker, he in the Shamal Anorak", [chest(0.449, 0.325, 0.0145, { ...dark, expo: 0.42 }), mark("lockup", "transfer", 0.662, 0.3, 0.0175, { expo: 0.36 }), thigh(0.4615, 0.563, 0.0115, { expo: 0.4 })]),
  "campaign-fire": P("hf_20261213_002449_a4a62840-0c02-4fb4-bef1-8ac2b97162bb", "The ambassadors by a small fire under the stars", [chest(0.796, 0.71, 0.0145, { expo: 0.32 }), chest(0.906, 0.72, 0.0145, { ...dark, expo: 0.45 }), crown(0.888, 0.545, 0.0135, { ...dark, expo: 0.5, mm: 50 })], [{ hole: [0.9447, 0.8228, 0.0124, 0.015], from: [0.9447, 0.8063] }]),
};

/**
 * Cloth, close, with the official mark made into it the way it is on the pieces: the picture on the mark's own page, where
 * the light follows the visitor's hand.
 */
const K = (id: string, alt: string, box: Box, finish: Finish, x: number, y: number, more: More = {}): View => ({ id, box, ground: "scene", alt, marks: [mark("lockup", finish, x, y, 0.3, more)] });
export const CLOTHS: Record<string, View> = {
  "cloth-fleece": K("hf_20261223_000909_e9dd08f8-bfc4-4981-b6d6-c580812960a3", "The camel and NOMAD stitched in ivory thread on heavy black fleece", [0.06, 0.26, 0.72, 0.48], "stitch", 0.42, 0.5),
  "cloth-twill": K("hf_20261223_102310_04f8db48-13fe-478b-ab41-8ecccc3fe8ec", "The camel and NOMAD stitched in espresso thread on sand cotton twill", [0.06, 0.21, 0.72, 0.48], "stitch", 0.42, 0.45, dark),
  "cloth-shell": K("hf_20261223_000913_c17bcb41-54bb-4946-ab54-82ddb26e9ef3", "The camel and NOMAD as a matte heat transfer on black ripstop shell", [0.06, 0.26, 0.72, 0.48], "transfer", 0.42, 0.5),
  "cloth-leather": K("hf_20261223_102304_df670a7f-0155-459c-9bd4-b8609b079cf2", "The camel and NOMAD pressed in brass foil on brown leather", [0.14, 0.38, 0.72, 0.48], "foil", 0.5, 0.62, foil),
  "cloth-knit": K("hf_20261223_102308_15497b6a-3a0c-452f-a723-19251d8a620a", "The camel and NOMAD on a woven label, sewn to ribbed grey wool", [0.14, 0.26, 0.72, 0.48], "label", 0.5, 0.5, { ...woven, mm: 45 }),
};

export const ALL_VIEWS: Record<string, View> = { ...VIEWS, ...LOOK_VIEWS, ...SCENES, ...CLOTHS };

const BASE = "/showcase/nomad/img/";
/** Raise this when any picture changes: it is part of every address, so nobody is shown yesterday's copy from their browser. */
export const PICTURES = 11;
const VER = `?v=${PICTURES}`;
/** the sizes each kind of picture is made in */
export const WIDTHS = { studio: [420, 840, 1600], cut: [420, 840, 1400], scene: [840, 1600, 2560, 3600] } as const;
/** the opening scene's layers: [land, caravan] in the widths each is made in */
export const LAYERS: Record<string, { land: readonly number[]; walk: readonly number[] }> = { "desert-crest": { land: [1440, 2560, 3840], walk: [800, 1500] }, "desert-crest-tall": { land: [1080, 1620], walk: [560, 1100] } };
export const layer = (key: string, part: "land" | "walk", w: number) => `${BASE}${key}-${part}-${w}.webp${VER}`;
export const widthsOf = (key: string, cut = false): readonly number[] => (cut ? WIDTHS.cut : ALL_VIEWS[key]?.ground === "scene" ? WIDTHS.scene : WIDTHS.studio);
export const pic = (key: string, w: number, cut = false) => `${BASE}${key}${cut ? "-cut" : ""}-${w}.webp${VER}`;
/** for srcset; the largest scene files are three times as heavy and only worth it where somebody zooms in */
export const picSet = (key: string, cut = false, zoom = false) =>
  widthsOf(key, cut)
    .filter((w) => zoom || w < 3000)
    .map((w) => `${pic(key, w, cut)} ${w}w`)
    .join(", ");
/** width / height of a view, given the original's own shape */
const SHAPE: Record<string, number> = { [S.legion]: 1, [S.wornRidge]: 9 / 16, [S.wornHerShell]: 9 / 16, [S.runnerSide]: 4 / 3, [S.runnerAir]: 4 / 3 };
const SCENE_SHAPE: Record<string, number> = { "desert-slope": 9 / 16, "desert-camel": 3 / 2, "desert-rider": 3 / 4, "desert-her": 3 / 4, "desert-crest-tall": 9 / 16, "cloth-fleece": 1, "cloth-shell": 1, "cloth-twill": 1, "cloth-knit": 1, "cloth-leather": 1 };
export const aspectOf = (key: string): number => {
  const v = ALL_VIEWS[key];
  if (!v) return 3 / 4;
  const own = SCENE_SHAPE[key] ?? (v.ground === "scene" && v.id !== S.runnerAir ? 16 / 9 : v.ground === "green" ? 9 / 16 : (SHAPE[v.id] ?? 3 / 4));
  return (own * v.box[2]) / v.box[3];
};
