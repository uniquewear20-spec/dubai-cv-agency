// What the House of Sadu product pages add to the catalogue: closer looks, how a piece wears, its care and what to
// wear it with. Invented for the concept, like everything else in the shop.
import { zoom } from "@/components/showcase/kit/zoom";
import { ATELIER, PRODUCTS } from "./house-of-sadu";

export type More = { story: string; wear: string; care: string; pairs: string[]; looks: { src: string; alt: string; note: string }[] };
const img = (id: string) => PRODUCTS.find((p) => p.id === id)!.img;
const looks = (id: string, a: [number, number, number, string, string], b: [number, number, number, string, string]) =>
  [a, b].map(([x, y, k, alt, note]) => ({ src: zoom(img(id), x, y, k), alt, note }));

export const MORE: Record<string, More> = {
  "sadu-trim": {
    story: "The band on this abaya takes a weaver a day and a half. It runs down the front and around the hem, so it is the first thing people see when you walk in and the last when you leave.",
    wear: "Cut wide, with room for a dress underneath. If you are between two fits, take the smaller one.",
    care: "Dry clean only. Fold it, don't hang it: the weight of the weave pulls on a hanger.",
    pairs: ["sadu-clutch", "printed-shayla", "woven-belt"],
    looks: [{ src: ATELIER[0], alt: "A weaver at a ground loom, working on a Sadu band", note: "The band on the loom" }],
  },
  "dune-kimono": {
    story: "The linen is washed twice before it is cut, so it is soft on the first day and won't shrink on the last.",
    wear: "Open over linen by day, belted for the evening. The sleeves turn back once.",
    care: "Hand wash cold, dry in the shade, iron while it is still damp.",
    pairs: ["woven-belt", "silk-scarf", "printed-shayla"],
    looks: looks("dune-kimono", [0.5, 0.3, 0.52, "The collar and shoulder of the sand kimono abaya", "The collar"], [0.5, 0.72, 0.52, "The sleeve and belt of the sand kimono abaya", "The sleeve and tie"]),
  },
  "ivory-kimono": {
    story: "Two abayas in one: satin outside, and a rust lining that only shows when you move.",
    wear: "Closed for weddings, open for dinners. The belt is lined too, so it can be tied either way out.",
    care: "Dry clean only, inside out.",
    pairs: ["sadu-clutch", "silk-scarf", "woven-belt"],
    looks: looks("ivory-kimono", [0.5, 0.3, 0.52, "The ivory satin at the collar", "Ivory at the collar"], [0.5, 0.74, 0.52, "The rust lining showing at the hem", "Rust inside"]),
  },
  "night-embroidered": {
    story: "Eleven hours with a hoop and a single gold thread. The person who sews it signs the inside seam.",
    wear: "Made for evenings. The bands sit at the wrist, so keep bracelets simple.",
    care: "Dry clean only. Never iron over the embroidery.",
    pairs: ["sadu-clutch", "printed-shayla", "silk-scarf"],
    looks: looks("night-embroidered", [0.5, 0.32, 0.5, "The embroidered front of the night abaya", "The front bands"], [0.28, 0.6, 0.5, "The embroidered cuff of the night abaya", "The cuff"]),
  },
  "rust-linen": {
    story: "The colour of the weave, all over. Washed linen creases, and we think it should.",
    wear: "The coolest one we make. Good over swimwear, better over white.",
    care: "Machine wash cold on a gentle cycle. Skip the iron.",
    pairs: ["woven-belt", "silk-scarf", "sadu-clutch"],
    looks: looks("rust-linen", [0.5, 0.3, 0.52, "The collar of the rust linen abaya", "The collar"], [0.5, 0.75, 0.52, "The hem of the rust linen abaya", "The hem"]),
  },
  "silk-scarf": {
    story: "The motifs come from our own bands: tents, camels and the zigzag that stands for a mountain.",
    wear: "At the neck, over the hair, or tied to the strap of a bag.",
    care: "Dry clean, or wash by hand in cold water with a little shampoo.",
    pairs: ["sadu-trim", "dune-kimono", "sadu-clutch"],
    looks: looks("silk-scarf", [0.35, 0.4, 0.42, "Printed camels and triangles on the silk", "Camels and tents"], [0.65, 0.7, 0.42, "The printed border of the scarf", "The border"]),
  },
  "sadu-clutch": {
    story: "The panel is cut from the same bands as the abayas, so the two always match.",
    wear: "Fits a phone, keys, cards and a lipstick. The strap comes off.",
    care: "Wipe with a dry cloth. Keep it in its cotton bag.",
    pairs: ["sadu-trim", "night-embroidered", "ivory-kimono"],
    looks: looks("sadu-clutch", [0.5, 0.52, 0.42, "The woven Sadu panel on the clutch", "The woven panel"], [0.3, 0.35, 0.42, "The leather and wrist strap", "The strap"]),
  },
  "woven-belt": {
    story: "Woven narrow on the same loom, with a brass buckle that will darken with wear.",
    wear: "Over a kimono abaya, or through the loops of your jeans.",
    care: "Spot clean only.",
    pairs: ["dune-kimono", "rust-linen", "ivory-kimono"],
    looks: looks("woven-belt", [0.6, 0.5, 0.4, "The brass buckle of the woven belt", "The buckle"], [0.35, 0.55, 0.4, "The pattern of the woven belt", "The pattern"]),
  },
  "printed-shayla": {
    story: "Two metres of chiffon that hardly weighs anything, with the border printed so it falls at the shoulder.",
    wear: "It holds without pins if you wrap it twice.",
    care: "Hand wash cold. Dry flat.",
    pairs: ["sadu-trim", "night-embroidered", "dune-kimono"],
    looks: looks("printed-shayla", [0.4, 0.45, 0.42, "The red printed border of the shayla", "The border"], [0.65, 0.65, 0.42, "The chiffon folds of the shayla", "The chiffon"]),
  },
};
