// DUNE master logo. The camel is the client's own artwork (Ivory Embroidered Camel Logo.png), used as supplied
// everywhere: the PNG where it shows as thread, its exact silhouette as a mask where it takes the ink colour.

/** The full camel emblem: camel, marker post, sprig and the long ground line. Fill with the even-odd rule (the eye is a hole). */

/** The compact mark for small sizes and the icon: the same camel without the marker post and sprig. */

export type WordmarkStyle = "mono" | "cut" | "facet";
/** Which wordmark direction the client chose. */
/** The client's camel: 1265 x 1009 px, ivory thread on transparent; its silhouette for single-colour uses. */
export const CAMEL_IMG = { src: "/showcase/dune/brand/dune-camel.png", mask: "/showcase/dune/brand/dune-camel-silhouette.png", w: 1265, h: 1009 };

export const WORDMARK_STYLE: WordmarkStyle = "mono";

/**
 * Centre-line strokes, 10 units wide with butt caps; the N is clipped to its 80 x 100 box. x offsets: D 0, U 216, N 436, E 656.
 * The sunset D: a half sun sets on a fine horizon inside the D's counter; it is the brand's one gold element.
 */
export const WORDMARK = {
  w: 722,
  h: 100,
  stroke: 10,
  mono: { d: "M5 5H32A45 45 0 0 1 32 95H5Z", u: "M5 0V61.5A35 35 0 0 0 75 61.5V0" },
  facet: { d: "M5 5H52L77 30V70L52 95H5Z", u: "M5 0V70L30 95H50L75 70V0" },
  n: "M5 0V100M75 0V100M5 0L75 100",
  e: "M66 5H5V95H66",
  arm: "M10 50H58",
  /** in the D's own space: the setting sun and its horizon (stroke 3) */
  sun: "M20 52A17 17 0 0 1 54 52Z",
  horizon: "M14 52H66",
};

/** Lockup geometry shared by the components and the SVG files. */
// As in the reference: the camel nearly as wide as the word and set a touch right of it, a wide gap above the word.
export const LOCKUP = { vertical: { w: 722, camelW: 600, gap: 120 }, horizontal: { h: 330, gap: 90 } };
