// SAHRA STABLES' planner: what a horse needs in a day, and the coats to draw them in. The estate is invented; the feed and
// water figures are the usual rules of thumb for a 500 kg horse (2% of its weight in forage, 30 to 50 litres of water).
export const COATS = [
  { id: "grey", name: "Grey", body: "#cfcac1", mane: "#8f8a82" },
  { id: "bay", name: "Bay", body: "#7b4326", mane: "#1d1410" },
  { id: "chestnut", name: "Chestnut", body: "#a4542a", mane: "#8a4320" },
  { id: "black", name: "Black", body: "#2b2522", mane: "#13100e" },
  { id: "palomino", name: "Palomino", body: "#cf9d55", mane: "#f0e2c4" },
] as const;
export const KINDS = [
  { id: "mare", name: "Mare" },
  { id: "gelding", name: "Gelding" },
  { id: "stallion", name: "Stallion" },
  { id: "pony", name: "Pony" },
] as const;
export type Horse = { box: number; name: string; coat: (typeof COATS)[number]["id"]; kind: (typeof KINDS)[number]["id"] };
export const BOXES = 12;
/** The boxes at the four ends have a solid wall on one side: a stallion settles better there. */
export const ENDS = [0, 5, 6, 11];
export const START: Horse[] = [
  { box: 1, name: "Shamal", coat: "grey", kind: "gelding" },
  { box: 2, name: "Reem", coat: "bay", kind: "mare" },
  { box: 7, name: "Najm", coat: "chestnut", kind: "gelding" },
];
export const need = (h: Horse) => (h.kind === "pony" ? { hay: 5, water: 20, muck: 15 } : { hay: 10, water: 40, muck: 20 });
export const NAMES = ["Barq", "Layl", "Sahab", "Ward", "Rih", "Dhahab", "Qamar", "Noor", "Zain", "Asal", "Hilal", "Rimal"];
export const SCHOOL = [
  { id: "test", name: "A dressage test", line: "A full 20 by 60 arena fits exactly, end to end, with five metres on each side for whoever is next." },
  { id: "jump", name: "Eight fences", line: "Eight fences with room for a line of five strides down the long side and a corner you can use." },
  { id: "young", name: "A young horse", line: "Two 20-metre circles at once, and still enough space for someone to walk past." },
] as const;
