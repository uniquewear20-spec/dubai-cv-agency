// NOMAD master brand assets, used exactly as the client supplied them (untouched copies in
// public/showcase/nomad/brand/master). The camel: Ivory Embroidered Camel Logo; the wordmark: NOMAD Cinematic
// Metallic Logo. Only web exports are derived: WebP, a trim to the artwork, the letters as a mask for thread.

/** The camel: ivory thread on transparent, and its exact silhouette for single-colour uses. */
export const CAMEL_IMG = { src: "/showcase/nomad/brand/nomad-camel.webp", mask: "/showcase/nomad/brand/nomad-camel-silhouette.png", w: 1265, h: 1009 };

/**
 * The NOMAD wordmark, trimmed to the artwork with its flare (2054 x 300 px). `letters` is the same lettering as a
 * white mask (no glow) for embroidery and single-colour uses. Letter extent and the flare core, in its pixels.
 */
export const WORDMARK_IMG = {
  src: "/showcase/nomad/brand/nomad-wordmark-sun5.webp",
  letters: "/showcase/nomad/brand/nomad-wordmark-letters.webp",
  w: 2054,
  h: 300,
  lx: [50, 2038] as const,
  ly: [30, 261] as const,
  flare: [591, 128] as const,
};

/** Camel over the wordmark: camel width and gap as fractions of the wordmark's letter width. */
export const LOCKUP = { camelW: 0.36, gap: 0.07 };
