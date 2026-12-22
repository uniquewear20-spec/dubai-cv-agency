// What LUMA GOLD's product pages add to the catalogue. Invented for the concept.
import { zoom } from "@/components/showcase/kit/zoom";
import { PIECES, RATES, type Piece } from "./luma-gold";

export type More = { story: string; wear: string; rest: string; pairs: string[]; look: [number, number, number]; size?: "ring"; letters?: boolean };
export const MORE: Record<string, More> = {
  "pearl-crown": { story: "Four petals, raised from one sheet of gold and closed around the pearl by hand.", wear: "It sits high, so take it off for gloves and gardening.", rest: "Making and the pearl", pairs: ["pearl-drops", "filigree", "stacking"], look: [0.5, 0.4, 0.5], size: "ring" },
  "leaf-cuff": { story: "The two leaves never quite touch. That gap is what lets it slip on without a clasp.", wear: "Turn it sideways at the narrow part of the wrist, then straighten it.", rest: "Making", pairs: ["signet", "souk-chain", "jasmine"], look: [0.4, 0.45, 0.5] },
  "pearl-drops": { story: "Light enough that you check whether you are still wearing them.", wear: "Put them on last, after perfume and hairspray: pearls dislike both.", rest: "Making and two pearls", pairs: ["pearl-bracelet", "filigree", "pearl-crown"], look: [0.5, 0.6, 0.45] },
  "souk-chain": { story: "The links are the kind sold by the metre in Deira, closed one at a time so none can catch.", wear: "Forty-five centimetres, worn at the collarbone. On its own is enough.", rest: "Making", pairs: ["signet", "leaf-cuff", "filigree"], look: [0.5, 0.5, 0.45] },
  signet: { story: "The face is left blank on purpose. Give it up to three letters and we cut them by hand.", wear: "On the little finger by tradition, on any finger in practice.", rest: "Making", pairs: ["leaf-cuff", "souk-chain", "stacking"], look: [0.5, 0.45, 0.5], size: "ring", letters: true },
  stacking: { story: "One plain, one twisted, one seeded with pearls, cut to sit against each other without a gap.", wear: "All three on one finger, or shared between two hands.", rest: "Making and seed pearls", pairs: ["pearl-crown", "signet", "pearl-drops"], look: [0.5, 0.5, 0.5], size: "ring" },
  "pearl-bracelet": { story: "Knotted on silk between every pearl, so a broken thread loses one, not twenty-two.", wear: "Pearls get better with wear: skin keeps their shine.", rest: "Making and twenty-two pearls", pairs: ["pearl-drops", "stacking", "pearl-crown"], look: [0.5, 0.5, 0.45] },
  filigree: { story: "Two metres of gold wire, thinner than a hair, twisted into lace around one pearl.", wear: "On a long chain over a plain dress. It catches the light when you turn.", rest: "Making and the pearl", pairs: ["pearl-drops", "souk-chain", "jasmine"], look: [0.5, 0.55, 0.45] },
  jasmine: { story: "Made in five parts and joined at the back, so the petals move a little when you do.", wear: "On a shoulder, a scarf or the strap of a bag. The pin locks.", rest: "Making and seed pearls", pairs: ["filigree", "leaf-cuff", "pearl-drops"], look: [0.5, 0.45, 0.5] },
};
export const closer = (p: Piece) => p.detail ?? zoom(p.img, ...MORE[p.id].look);

/** The price the way the souk writes it: weight times rate, and the rest is the work and the stones. */
export function ledger(p: Piece) {
  const rate = RATES.find((r) => r.k === p.karat)!.v;
  const gold = Math.round(p.grams * rate);
  return { rate, gold, rest: p.price - gold };
}
/** The brass weights that balance a piece, largest first. */
export function weights(grams: number) {
  let left = Math.round(grams * 10);
  const out: number[] = [];
  for (const w of [100, 50, 20, 20, 10, 5, 2, 2, 1]) if (left >= w) { out.push(w / 10); left -= w; }
  while (left >= 100) { out.unshift(10); left -= 100; }
  return out;
}
