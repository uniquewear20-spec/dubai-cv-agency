// The campaign as chapters: each is a 4K still with a slow camera move, one line set into the photograph and a way
// into the shop. Positions are fractions of what the frame shows when the chapter opens (0,0 = its top left), so
// the words land on open sky or ground whatever the screen's shape, then travel with the photograph.

import type { Mark } from "./nomad";

const hf = (id: string) => `https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/${id}_min.webp`;

export type Chapter = {
  id: string;
  title: string;
  /** the line set into the photograph, one entry per line */
  words: string[];
  /** dark type for bright skies; light type otherwise */
  tone?: "ink";
  /** the type's size against the default */
  size?: number;
  line: string;
  src: string;
  /** the phone's framing, when a different photograph suits a tall screen */
  srcPhone?: string;
  alt: string;
  /** width / height of the photograph(s) */
  aspect: number;
  aspectPhone?: number;
  /** the image point kept in view and pushed toward */
  focus: [number, number];
  focusPhone?: [number, number];
  /** zoom as the chapter opens and as it hands over */
  zoom: [number, number];
  /** where the words sit, as fractions of the opening frame; right-aligned when x is past the middle */
  at: [number, number];
  atPhone?: [number, number];
  href: string;
  cta: string;
  /** the NOMAD lockup embroidered on what they wear, in fractions of the (desktop) photograph */
  marks?: Mark[];
};

export const CHAPTERS: Chapter[] = [
  {
    id: "first-light",
    title: "First light",
    words: ["Out before", "the heat."],
    tone: "ink",
    size: 0.86,
    line: "The first hour on the dunes, when the sand is still cool and the light comes in low.",
    src: hf("hf_20261212_201911_1fdb3d09-05c4-4ea7-b55d-21f3e34940f5"),
    srcPhone: hf("hf_20261212_204018_33ec17f8-0aaa-46b8-a7be-a6455f21d5e8"),
    alt: "The two NOMAD ambassadors on a dune ridge at sunrise, she in front in a sand beanie, he behind against the sun",
    aspect: 16 / 9,
    aspectPhone: 9 / 16,
    focus: [0.56, 0.5],
    focusPhone: [0.5, 0.45],
    zoom: [1.12, 1.02],
    at: [0.965, 0.05],
    atPhone: [0.07, 0.06],
    href: "/women",
    cta: "Shop women",
    marks: [{ kind: "lockup", x: 0.385, y: 0.39, w: 0.014 }, { kind: "lockup", x: 0.61, y: 0.72, w: 0.024 }],
  },
  {
    id: "the-long-walk",
    title: "The long walk",
    words: ["Go", "further."],
    line: "Heavyweight layers for long days in the open, from the first climb to the last light.",
    src: hf("hf_20261212_201856_bdd4fb51-7778-4ffd-9be7-c903e3780b1f"),
    alt: "The ambassadors walking side by side across a dune at golden hour, their shadows long on the sand",
    aspect: 16 / 9,
    focus: [0.36, 0.48],
    zoom: [1.02, 1.14],
    at: [0.05, 0.6],
    href: "/men",
    cta: "Shop men",
    marks: [{ kind: "lockup", x: 0.41, y: 0.305, w: 0.015 }, { kind: "lockup", x: 0.597, y: 0.372, w: 0.011 }],
  },
  {
    id: "after-dark",
    title: "After dark",
    words: ["The city,", "after dark."],
    line: "The same uniform from the dunes to the plaza: black on black, with a sand layer for contrast.",
    src: hf("hf_20261212_201923_4e9e9bce-265b-4e10-a83e-669e099924d5"),
    alt: "The ambassadors walking across a wet plaza at night in front of a lit glass building",
    aspect: 16 / 9,
    focus: [0.6, 0.55],
    zoom: [1.1, 1.0],
    at: [0.97, 0.63],
    href: "/lookbook",
    cta: "See the lookbook",
    marks: [{ kind: "lockup", x: 0.462, y: 0.31, w: 0.018, tone: "ink", thread: "#3a2618" }, { kind: "lockup", x: 0.69, y: 0.29, w: 0.02 }],
  },
  {
    id: "blue-hour",
    title: "Blue hour",
    words: ["Cool air, warm layers."],
    size: 0.62,
    line: "Brushed fleece under a shell for the hour the desert, and the city, start to cool.",
    src: hf("hf_20261212_204043_4114f33d-7f3b-48a9-88d1-6a9943bb0d72"),
    alt: "The ambassadors walking toward the camera at blue hour across a reflecting plaza",
    aspect: 4 / 3,
    focus: [0.5, 0.52],
    zoom: [1.0, 1.1],
    at: [0.5, 0.022],
    href: "/shop",
    cta: "Shop the collection",
    marks: [{ kind: "lockup", x: 0.38, y: 0.345, w: 0.022 }, { kind: "lockup", x: 0.69, y: 0.385, w: 0.02, tone: "ink", thread: "#3a2618" }],
  },
];
