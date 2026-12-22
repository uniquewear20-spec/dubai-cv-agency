// The Tide Table's full menu page: how far each dish goes, and what is in it. Invented for the concept.
import { MENU, type Dish } from "./the-tide-table";

export type Has = "shellfish" | "gluten" | "dairy" | "raw" | "chilli";
export const HAS: { id: Has; without: string; word: string }[] = [
  { id: "shellfish", without: "No shellfish", word: "shellfish" },
  { id: "gluten", without: "No gluten", word: "gluten" },
  { id: "dairy", without: "No dairy", word: "dairy" },
  { id: "raw", without: "Nothing raw", word: "raw fish" },
  { id: "chilli", without: "No chilli", word: "chilli" },
];
/** `feeds` is how many people a dish is a meal for: a starter shared between three is about a third each. */
const MORE: Record<string, { has: Has[]; feeds: number }> = {
  Oysters: { has: ["shellfish", "raw"], feeds: 0.4 },
  "Hamour ceviche": { has: ["raw", "chilli"], feeds: 0.5 },
  "Tuna crudo": { has: ["raw"], feeds: 0.4 },
  "Smoked fish dip": { has: ["gluten", "dairy"], feeds: 0.5 },
  "Gulf prawns": { has: ["shellfish", "dairy", "chilli"], feeds: 1 },
  "Fried calamari": { has: ["shellfish", "gluten", "chilli"], feeds: 0.6 },
  "Kingfish skewers": { has: ["dairy"], feeds: 0.8 },
  "Grilled octopus": { has: ["shellfish"], feeds: 0.7 },
  Lobster: { has: ["shellfish", "dairy"], feeds: 1.4 },
  "Whole crab": { has: ["shellfish", "dairy"], feeds: 1.2 },
  "Gulf fish curry": { has: [], feeds: 1.1 },
  "Seafood rice": { has: ["shellfish"], feeds: 2 },
};
export const about = (d: Dish) => MORE[d.name] ?? { has: [] as Has[], feeds: 0 };
export const ALL = MENU.flatMap((c) => c.dishes.map((d) => ({ ...d, course: c.id })));
export const dish = (name: string) => ALL.find((d) => d.name === name);
export type Laid = { guests: number; dishes: string[] };
export const EMPTY: Laid = { guests: 2, dishes: [] };
export const cost = (t: Laid) => t.dishes.reduce((a, n) => a + (dish(n)?.price ?? 0), 0);
/** "2 Pier lemonade, 1 Lobster" */
export const list = (t: Laid) => [...new Set(t.dishes)].map((n) => { const k = t.dishes.filter((x) => x === n).length; return k > 1 ? `${k} × ${n}` : n; }).join(", ");
