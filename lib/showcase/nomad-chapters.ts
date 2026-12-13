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
    line: "The first hour on the road, when the air is still cool and the light comes in low.",
    src: hf("hf_20261213_002452_597e3b64-47f6-4d83-b880-eed9937f8fe0"),
    alt: "The two NOMAD ambassadors walking side by side down an empty desert road toward the mountains at dawn",
    aspect: 16 / 9,
    focus: [0.68, 0.5],
    zoom: [1.12, 1.0],
    at: [0.05, 0.07],
    href: "/women",
    cta: "Shop women",
  },
  {
    id: "the-long-walk",
    title: "The long walk",
    words: ["Go", "further."],
    tone: "ink",
    line: "Heavyweight layers for long days in the open, from the first climb to the last light.",
    src: hf("hf_20261213_002455_7cde6435-0f80-40b8-ab32-fa721d564e7f"),
    alt: "The ambassadors walking along the crest of a dune at golden hour, side by side",
    aspect: 16 / 9,
    focus: [0.62, 0.48],
    zoom: [1.0, 1.12],
    at: [0.05, 0.08],
    href: "/men",
    cta: "Shop men",
  },
  {
    id: "the-storm",
    title: "The storm",
    words: ["Into", "the wind."],
    tone: "ink",
    line: "Hood up, head down: an anorak cut for the wind, and a boot with a deep lug for when the dune gives way.",
    src: hf("hf_20261213_002244_3dcf81ac-6382-4cab-b5bf-d65759e5c1a7"),
    alt: "The ambassador walking toward the camera through a desert sandstorm, the hood of his black anorak up",
    aspect: 16 / 9,
    focus: [0.68, 0.45],
    zoom: [1.1, 1.0],
    at: [0.05, 0.07],
    href: "/product/shamal-anorak",
    cta: "See the anorak",
  },
  {
    id: "desert-winter",
    title: "Desert winter",
    words: ["Cool air,", "warm layers."],
    line: "Wool knit, a wide scarf and brushed fleece for the hour the desert turns cold.",
    src: hf("hf_20261213_002326_bc7409d1-700e-4149-b4e7-d05b4c0d4d5e"),
    alt: "The ambassadors standing together on a dune ridge at blue hour, he in a charcoal knit and scarf, she in a bone hoodie",
    aspect: 16 / 9,
    focus: [0.45, 0.42],
    zoom: [1.0, 1.1],
    at: [0.95, 0.1],
    href: "/shop?c=knitwear",
    cta: "Shop knitwear",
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
  },
  {
    id: "campfire",
    title: "Campfire",
    words: ["Stay for", "the stars."],
    line: "Long nights, a small fire, and the pieces you keep reaching for.",
    src: hf("hf_20261213_002449_a4a62840-0c02-4fb4-bef1-8ac2b97162bb"),
    alt: "The ambassadors sitting by a small campfire on the sand under the Milky Way",
    aspect: 16 / 9,
    focus: [0.8, 0.72],
    zoom: [1.1, 1.0],
    at: [0.05, 0.08],
    href: "/shop",
    cta: "Shop the collection",
  },
];
