export type Theme = { paper: string; ink: string; tone: string };
export type Collection = {
  id: string; name: string; from: string; intro: string; long: string; theme: Theme; cover: string; pair: [string, string];
};

export const collections: Collection[] = [
  {
    id: 'glasshouse', name: 'The Glasshouse', from: 'Flowers',
    intro: 'Seven flowers, each drawn at the hour it is most itself.',
    long: 'The poppy is caught as it opens, while its petals are still creased. The rose is caught a week late, when its edges have begun to brown. None of these gowns is a print of a flower. Each one borrows how the flower is made.',
    theme: { paper: '#1b0d12', ink: '#f0e2e6', tone: '#d39aab' }, cover: 'world/glasshouse', pair: ['damascena', 'semper-augustus'],
  },
  {
    id: 'understory', name: 'The Understory', from: 'Ferns, bark, fungi and lichen',
    intro: 'What grows below the canopy, where the light is second-hand.',
    long: 'A fern that sheds water. Bark that peels like paper. A mushroom pleated finer than any skirt. These are the quietest gowns in the house, and the ones that ask for the most patient hands.',
    theme: { paper: '#11160e', ink: '#e6e9dc', tone: '#b8a96a' }, cover: 'world/understory', pair: ['chanterelle', 'betula'],
  },
  {
    id: 'deep', name: 'The Deep', from: 'Sea life and currents',
    intro: 'Six gowns cut for movement first. Nothing here keeps still.',
    long: 'Under water, everything is dressed by the current. These gowns are cut to be seen in motion: threads that drift, ribbons that give way, one bright line where two waters meet and refuse to mix.',
    theme: { paper: '#08131c', ink: '#dbe6ea', tone: '#8fc3c9' }, cover: 'world/deep', pair: ['aurelia', 'gorgonia'],
  },
  {
    id: 'wing', name: 'On the Wing', from: 'Moths, butterflies, birds',
    intro: 'Five creatures that solved lightness, five different ways.',
    long: 'A moth with no mouth. A butterfly whose blue is not a colour. An owl you can’t hear. Each gown takes one answer to the problem of leaving the ground.',
    theme: { paper: '#14161d', ink: '#e4e6ee', tone: '#a5b4d4' }, cover: 'world/wing', pair: ['actias', 'demoiselle'],
  },
  {
    id: 'strata', name: 'Strata', from: 'Stone and salt',
    intro: 'Stone, and what water leaves behind.',
    long: 'Four gowns built the way the earth builds, slowly and in layers: rings, columns, crystals, veins. They are the heaviest pieces in the house, and the most architectural.',
    theme: { paper: '#171310', ink: '#ebe4da', tone: '#9cb8a5' }, cover: 'world/strata', pair: ['malachite', 'basalt'],
  },
];
export const collectionById = Object.fromEntries(collections.map((c) => [c.id, c]));
