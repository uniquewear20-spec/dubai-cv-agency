// The NOMAD uniforms: head-to-toe looks worn by the two ambassadors, generated for this concept with Seedream 4.5
// on Higgsfield (unlimited mode) on a green ground and cut out in the browser. Pins, crops and marks are
// fractions of the cut-out figure (from the top of the head to the soles).

import type { Mark } from "./nomad";

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const hf = (id: string) => `${CDN}${id}_min.webp`;

/** A piece in a look: the product, where its pin sits on the figure, and the slice of the figure its card shows. */
export type LookPiece = { slug: string; pin: [number, number]; crop: { top: number; bottom: number; x?: number } };
export type Look = {
  id: string;
  who: "him" | "her";
  name: string;
  src: string;
  /** true when the photograph is on a green ground and must be cut out in the browser */
  keyed: boolean;
  alt: string;
  pieces: LookPiece[];
  marks?: Mark[];
  /** the official camel and wordmark stitched onto the garments in the cut-out itself (fractions of the figure) */
  stitch?: Mark[];
};

// slices of a standing figure for the rail cards
const HEAD = { top: 0, bottom: 0.17 };
const TOP = { top: 0.1, bottom: 0.55 };
const LEGS = { top: 0.42, bottom: 0.93 };
const FEET = { top: 0.86, bottom: 1 };

export const LOOKS: Look[] = [
  {
    id: "ridge-black",
    stitch: [{ kind: "lockup", x: 0.693, y: 0.26, w: 0.085 }, { kind: "lockup", x: 0.73, y: 0.68, w: 0.065 }],
    who: "him",
    name: "The Ridge uniform",
    src: hf("hf_20261212_191139_b4e7b292-7569-4772-9441-967be60cd3df"),
    keyed: true,
    alt: "The ambassador in the black Nomad Cap, Ridge Hoodie and Wadi Cargo Pant",
    pieces: [
      { slug: "nomad-cap", pin: [0.5, 0.05], crop: HEAD },
      { slug: "ridge-hoodie", pin: [0.34, 0.31], crop: TOP },
      { slug: "wadi-cargo", pin: [0.36, 0.62], crop: LEGS },
    ],
  },
  {
    id: "sirocco-her",
    stitch: [{ kind: "lockup", x: 0.735, y: 0.264, w: 0.085 }, { kind: "lockup", x: 0.735, y: 0.68, w: 0.065 }],
    who: "her",
    name: "The Sirocco uniform",
    src: hf("hf_20261212_191404_ac9f6244-6461-4385-93e2-755213207713"),
    keyed: true,
    alt: "The ambassador in the charcoal Merino Watch Cap, Sirocco Shell over a charcoal tee and the Wadi Cargo Pant",
    pieces: [
      { slug: "watch-cap", pin: [0.5, 0.04], crop: HEAD },
      { slug: "sirocco-shell", pin: [0.27, 0.34], crop: TOP },
      { slug: "caravan-tee", pin: [0.47, 0.3], crop: TOP },
      { slug: "wadi-cargo", pin: [0.38, 0.64], crop: LEGS },
    ],
  },
  {
    id: "oasis-pack",
    stitch: [{ kind: "lockup", x: 0.621, y: 0.265, w: 0.085, tone: "ink", thread: "#3a2618" }, { kind: "lockup", x: 0.694, y: 0.68, w: 0.065 }],
    who: "him",
    name: "The Oasis uniform",
    src: hf("hf_20261212_191154_cd30f163-78f6-45c0-8785-e7c81fbc957a"),
    keyed: true,
    alt: "The ambassador in the sand Oasis Polo with the Caravan Pack on his back and the Wadi Cargo Pant",
    pieces: [
      { slug: "oasis-polo", pin: [0.38, 0.31], crop: TOP },
      { slug: "caravan-pack", pin: [0.83, 0.22], crop: TOP },
      { slug: "wadi-cargo", pin: [0.4, 0.62], crop: LEGS },
    ],
  },
  {
    id: "shamal-storm",
    stitch: [{ kind: "lockup", x: 0.682, y: 0.295, w: 0.085 }, { kind: "lockup", x: 0.682, y: 0.68, w: 0.065 }],
    who: "him",
    name: "The Shamal uniform",
    src: hf("hf_20261212_191203_a7d84fa6-6e8f-4711-b3bb-f64402395bfc"),
    keyed: true,
    alt: "The ambassador in the black Shamal Anorak with the sand Rib Beanie and the Wadi Cargo Pant",
    pieces: [
      { slug: "rib-beanie", pin: [0.5, 0.03], crop: HEAD },
      { slug: "shamal-anorak", pin: [0.32, 0.34], crop: TOP },
      { slug: "wadi-cargo", pin: [0.4, 0.66], crop: LEGS },
    ],
  },
  {
    id: "shamal-her",
    stitch: [{ kind: "lockup", x: 0.69, y: 0.297, w: 0.085 }, { kind: "lockup", x: 0.69, y: 0.68, w: 0.065 }],
    who: "her",
    name: "The Shamal uniform, hers",
    src: hf("hf_20261212_191416_d1cd07b6-857a-4d8c-8483-aea1a92b2500"),
    keyed: true,
    alt: "The ambassador in the black Shamal Anorak, the black Nomad Cap and the Wadi Cargo Pant",
    pieces: [
      { slug: "nomad-cap", pin: [0.5, 0.04], crop: HEAD },
      { slug: "shamal-anorak", pin: [0.3, 0.34], crop: TOP },
      { slug: "wadi-cargo", pin: [0.38, 0.66], crop: LEGS },
    ],
  },
  {
    id: "sand-her",
    stitch: [{ kind: "lockup", x: 0.667, y: 0.281, w: 0.085, tone: "ink", thread: "#3a2618" }, { kind: "lockup", x: 0.707, y: 0.68, w: 0.065, tone: "ink", thread: "#3a2618" }],
    who: "her",
    name: "The sand uniform",
    src: hf("hf_20261212_204218_b579332e-f5b0-44de-8e89-41b8b28b508e"),
    keyed: true,
    alt: "The ambassador head to toe in sand: a heavyweight hoodie, cargo trousers, a rib beanie and cream sneakers",
    pieces: [
      { slug: "rib-beanie", pin: [0.5, 0.07], crop: HEAD },
      { slug: "ridge-hoodie", pin: [0.33, 0.34], crop: TOP },
      { slug: "wadi-cargo", pin: [0.42, 0.62], crop: LEGS },
      { slug: "medina-court", pin: [0.4, 0.95], crop: FEET },
    ],
  },
  {
    id: "dune-knit",
    stitch: [{ kind: "lockup", x: 0.68, y: 0.29, w: 0.085 }, { kind: "lockup", x: 0.69, y: 0.68, w: 0.065 }],
    who: "him",
    name: "The Desert Winter uniform",
    src: hf("hf_20261212_204401_999c7f11-aa95-48e5-9d22-7d2caabd6424"),
    keyed: true,
    alt: "The ambassador in the charcoal Dune Knit Crew with the Shamal Scarf, the Wadi Cargo Pant and the Dune Runner",
    pieces: [
      { slug: "shamal-scarf", pin: [0.36, 0.22], crop: TOP },
      { slug: "dune-knit", pin: [0.6, 0.42], crop: TOP },
      { slug: "wadi-cargo", pin: [0.4, 0.66], crop: LEGS },
      { slug: "dune-runner", pin: [0.36, 0.96], crop: FEET },
    ],
  },
];

export const FEET_CROP = FEET;
