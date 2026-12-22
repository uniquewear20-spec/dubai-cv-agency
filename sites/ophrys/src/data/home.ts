/** What the home page shows, and in what order. Every slug is a file in src/content/gowns. */
export const home = {
  featured: ['malachite', 'aurelia', 'papaver'],
  /** The living thing, and what we did about it. */
  pairs: [
    { slug: 'papaver', nature: 'A poppy opens creased.', gown: 'So nobody here is allowed to iron it.' },
    { slug: 'tyto', nature: 'An owl flies in silence, because its feathers end in fringe.', gown: 'So every edge of this caftan does too.' },
    { slug: 'morpho', nature: 'This butterfly looks brown until it moves.', gown: 'So does the gown.' },
  ],
  stories: [
    { title: 'The orchid that gave us our name', text: 'How a flower persuades a bee, and what that taught us about dressing.', href: '/maison', image: 'nature/apifera' },
    { title: 'Plumes without a feather', text: 'Hats nearly finished the egret. This train is made of silk.', href: '/gowns/egretta#story', image: 'nature/egretta' },
    { title: 'The tulip that was worth a house', text: 'One bulb, one virus, and a gown painted by hand from the floor up.', href: '/gowns/semper-augustus#story', image: 'nature/semper-augustus' },
    { title: 'A river inside a river', text: 'Where fresh water lies on salt water, and what it looks like from below.', href: '/gowns/halocline#story', image: 'nature/halocline' },
  ],
};
