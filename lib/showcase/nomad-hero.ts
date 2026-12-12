// NOMAD's hero, as a shot list. Each scene is a 4K still framed by a camera; the timeline runs on scroll
// (0 = top of the hero, 1 = hand-off to the collection) and plays backwards just as well. Desktop and
// phone are art-directed separately: different photographs, framing, type and timing.

import { PHOTO } from "./nomad";

export type SceneCfg = {
  src: string;
  alt: string;
  /** expected width / height; replaced by the real ratio once the image loads */
  aspect: number;
  /** image point the camera pushes toward */
  focus: [number, number];
  /** zoom at the start of the scene, where it settles, and at the end */
  zoom: [number, number, number];
  /** for a tilt: the focus y travels from the first value to the second */
  tilt?: [number, number];
  /** image v of the horizon line */
  horizon: number;
  /** NOMAD set into the sky: centre x, centre y at start and end, width (fraction of image width), depth (1 = moves with the photo) */
  word?: { x: number; y: [number, number]; w: number; depth: number };
  /** luminance window that counts as sky: the wordmark only shows where the photo is brighter */
  key: [number, number];
  heat: number;
  sand: number;
  /** the master logo embroidered onto the photograph: centre and width in image fractions, rotation in degrees */
  patch?: { x: number; y: number; w: number; rot?: number; kind: "lockup" | "camel" };
};

export type HeroCut = {
  /** progress where each scene is on screen: [start, end] */
  scenes: [number, number][];
  /** flare from scene 1 to 2, push from scene 2 to 3: [start, end] */
  flare: [number, number];
  push: [number, number];
  /** pinned scroll distance, in viewport heights */
  pin: number;
};

export const HERO_DESKTOP: { cut: HeroCut; scenes: SceneCfg[] } = {
  cut: { scenes: [[0, 0.4], [0.3, 0.74], [0.64, 1]], flare: [0.29, 0.4], push: [0.63, 0.74], pin: 2.7 },
  scenes: [
    {
      src: PHOTO.heroLand,
      alt: "Layered dunes and desert mountains at dusk, the sun just below the horizon",
      aspect: 16 / 9,
      focus: [0.5, 0.6],
      zoom: [1, 1.04, 1.2],
      horizon: 0.6,
      word: { x: 0.5, y: [0.62, 0.38], w: 0.44, depth: 0.35 },
      key: [0.3, 0.5],
      heat: 1,
      sand: 1,
    },
    {
      src: PHOTO.heroFigure,
      alt: "The two NOMAD ambassadors walking the crest of a dune at golden hour, in the Ridge Hoodie and the Sirocco Shell",
      aspect: 16 / 9,
      focus: [0.42, 0.48],
      zoom: [1.14, 1, 1.18],
      horizon: 0.42,
      key: [1, 1],
      heat: 0.5,
      sand: 0.7,
      // the lockup, small on his chest: the camel the next shot pushes into
      patch: { x: 0.41, y: 0.305, w: 0.015, kind: "lockup" },
    },
    {
      src: PHOTO.heroMacro,
      alt: "Close-up of the camel embroidered in cream thread on heavyweight fleece",
      aspect: 16 / 9,
      focus: [0.58, 0.43],
      zoom: [1.55, 1, 1.07],
      horizon: 0.5,
      key: [1, 1],
      heat: 0,
      sand: 0,
      patch: { x: 0.58, y: 0.43, w: 0.3, rot: 0, kind: "camel" },
    },
  ],
};

export const HERO_PHONE: { cut: HeroCut; scenes: SceneCfg[] } = {
  cut: { scenes: [[0, 0.42], [0.32, 0.76], [0.66, 1]], flare: [0.31, 0.42], push: [0.65, 0.76], pin: 2.1 },
  scenes: [
    {
      src: PHOTO.heroMobileLand,
      alt: "A single towering dune at dusk, its crest rimmed with gold light",
      aspect: 9 / 16,
      focus: [0.5, 0.2],
      zoom: [1.14, 1.14, 1.2],
      tilt: [0.15, 0.62],
      horizon: 0.55,
      word: { x: 0.5, y: [0.58, 0.32], w: 0.82, depth: 0.4 },
      key: [0.3, 0.5],
      heat: 0.7,
      sand: 1,
    },
    {
      src: PHOTO.heroMobile,
      alt: "The two NOMAD ambassadors on the crest of a dune at golden hour",
      aspect: 9 / 16,
      focus: [0.45, 0.42],
      zoom: [1.1, 1.04, 1.16],
      tilt: [0.32, 0.5],
      horizon: 0.4,
      key: [1, 1],
      heat: 0.3,
      sand: 0.4,
    },
    {
      src: PHOTO.heroMacro,
      alt: "Close-up of the camel embroidered in cream thread on heavyweight fleece",
      aspect: 16 / 9,
      focus: [0.58, 0.43],
      zoom: [1.6, 1, 1.06],
      horizon: 0.5,
      key: [1, 1],
      heat: 0,
      sand: 0,
      patch: { x: 0.58, y: 0.43, w: 0.3, rot: 0, kind: "camel" },
    },
  ],
};
