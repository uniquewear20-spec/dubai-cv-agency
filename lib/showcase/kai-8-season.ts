// KAI 8's fish by the month. The seasons are the traditional ones in Japan (shun: when a fish is at its best); the
// evening built from them, like the rest of KAI 8, is invented.
export type Fish = { id: string; chars: number; name: string; word: string; months: number[]; line: string; sign?: string; served: "ice" | "nigiri" | "flame" | "bowl" };
export const FISH: Fish[] = [
  { id: "buri", chars: 1, name: "Yellowtail", word: "Buri", months: [12, 1, 2], served: "nigiri", line: "The cold makes it fat. In midwinter it is so rich that one slice is a course.", sign: "Written as fish beside master, or teacher." },
  { id: "hirame", chars: 1, name: "Flounder", word: "Hirame", months: [11, 12, 1, 2], served: "ice", line: "Lean, clear and firm. The best part is the thin strip along the fin, and there are only four of those to a fish.", sign: "Written as fish beside flat." },
  { id: "maguro", chars: 1, name: "Bluefin tuna", word: "Maguro", months: [11, 12, 1, 2], served: "nigiri", line: "We serve it all year, but this is when the belly is at its softest." },
  { id: "saba", chars: 1, name: "Mackerel", word: "Saba", months: [10, 11, 12, 1], served: "nigiri", line: "Salted for an hour, then a few minutes in rice vinegar, which turns the skin to silver.", sign: "Written as fish beside blue." },
  { id: "sayori", chars: 2, name: "Halfbeak", word: "Sayori", months: [2, 3, 4], served: "ice", line: "A thin fish with a needle for a jaw. Cut long and folded once.", sign: "Written as needle, fish." },
  { id: "hamaguri", chars: 1, name: "Clam", word: "Hamaguri", months: [2, 3, 4], served: "bowl", line: "Simmered, then left to cool in its own broth. In Japan it is eaten on the third of March." },
  { id: "tai", chars: 1, name: "Sea bream", word: "Tai", months: [3, 4, 5], served: "ice", line: "Pink in April and called cherry-blossom bream. The skin is scalded so you can eat it.", sign: "Written as fish beside all around." },
  { id: "hotaruika", chars: 3, name: "Firefly squid", word: "Hotaru-ika", months: [3, 4, 5], served: "bowl", line: "No longer than a thumb. They light up blue in Toyama Bay on spring nights.", sign: "The first character is firefly." },
  { id: "sawara", chars: 1, name: "Spanish mackerel", word: "Sawara", months: [3, 4, 5], served: "flame", line: "Soft enough to fall apart, so it goes under the flame for a moment to hold it.", sign: "Written as fish beside spring." },
  { id: "katsuo", chars: 1, name: "Bonito", word: "Katsuo", months: [5, 6, 9, 10], served: "flame", line: "It passes Japan twice: lean on the way north in May, fat on the way back in October. Seared over straw.", sign: "Written as fish beside firm." },
  { id: "aji", chars: 1, name: "Horse mackerel", word: "Aji", months: [5, 6, 7, 8], served: "nigiri", line: "The taste of summer: bright, with ginger and spring onion on top. Its name sounds like the word for flavour." },
  { id: "anago", chars: 2, name: "Sea eel", word: "Anago", months: [6, 7, 8], served: "flame", line: "Simmered until it barely holds together, then warmed and brushed with its own reduced broth.", sign: "Written as hole, child: it lives in burrows." },
  { id: "suzuki", chars: 1, name: "Sea bass", word: "Suzuki", months: [6, 7, 8], served: "ice", line: "Washed in iced water until the slices curl. The coolest thing on the counter in July." },
  { id: "uni", chars: 2, name: "Sea urchin", word: "Uni", months: [6, 7, 8], served: "bowl", line: "Sweetest before it spawns at the end of summer. Served on rice that is still warm.", sign: "Written as cloud, red." },
  { id: "awabi", chars: 1, name: "Abalone", word: "Awabi", months: [6, 7, 8, 9], served: "bowl", line: "Steamed in sake for four hours, sliced against the grain, with a sauce made from its liver." },
  { id: "sanma", chars: 3, name: "Pacific saury", word: "Sanma", months: [9, 10], served: "flame", line: "For a few weeks it is everywhere in Tokyo, and then it is gone.", sign: "Written as autumn, blade, fish." },
  { id: "ikura", chars: 3, name: "Salmon roe", word: "Ikura", months: [9, 10, 11], served: "bowl", line: "Taken fresh from the sac and left overnight in soy and dashi. The word came from Russian." },
];
export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const inSeason = (m: number) => FISH.filter((f) => f.months.includes(m));
/** The evening for a month: the fixed courses, with that month's fish in the places that change. */
export function evening(m: number): { word: string; name: string; what: string; season?: boolean }[] {
  const s = inSeason(m);
  const of = (k: Fish["served"]) => s.filter((f) => f.served === k);
  const names = (l: Fish[]) => l.map((f) => f.name.toLowerCase()).join(" and ");
  const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  const cold = of("ice"), warm = of("bowl"), fire = of("flame"), hand = of("nigiri");
  return [
    { word: "Sashimi", name: "Three cuts on ice", what: cold.length ? `${cap(names(cold))}, and lean tuna.` : "Lean tuna, yellowtail and sea bream.", season: cold.length > 0 },
    { word: warm.length ? warm[0].word : "Uni", name: warm.length ? warm[0].name : "Sea urchin on warm rice", what: warm.length ? warm[0].line : "A single spoon, while the rice still steams.", season: warm.length > 0 },
    { word: "Temaki", name: "Hand roll", what: "The nori is toasted over coals at the counter, so it reaches you crisp." },
    { word: "Aburi", name: "Seared with a flame", what: fire.length ? `${cap(names(fire))}, with a few flakes of salt.` : "Salmon belly, a few seconds of torch, a few flakes of salt.", season: fire.length > 0 },
    { word: "Nigiri", name: hand.length ? "From the season" : "From the board", what: hand.length ? `${cap(names(hand))}, one piece of each.` : "Two pieces, chosen that morning.", season: hand.length > 0 },
    { word: "Otoro", name: "The belly of the tuna", what: "One piece, already brushed with soy." },
    { word: "Suimono", name: "Clear broth", what: "Dashi with one shiitake and a curl of yuzu peel." },
    { word: "Tamago", name: "Layered omelette", what: "Made each morning in a square copper pan." },
    { word: "Gindara", name: "Black cod", what: "Three days in white miso, then glazed over charcoal." },
    { word: "Shime", name: "Yuzu", what: "A small sorbet in a frosted cup." },
  ];
}
