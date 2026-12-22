/**
 * The house. Change a value here and it changes across the whole site.
 * Empty values are hidden, so nothing on the site points to something that doesn't exist yet.
 */
export const house = {
  name: 'Ophrys',
  full: 'Maison Ophrys',
  descriptor: 'Couture',
  line: 'Couture drawn from life',
  description:
    'Ophrys is a couture house named after the orchid that dresses as a bee. Twenty-seven gowns, each drawn from one thing in nature, made to order.',

  /** PayPal does not take AED, SAR or MAD. EUR, USD and GBP all work. */
  currency: 'EUR',
  locale: 'en-GB',

  // Fill these in before launch.
  email: '',
  phone: '',
  whatsapp: '',
  address: '',
  social: [] as { label: string; url: string }[],

  /** French sizes offered on every gown unless the gown lists its own. */
  sizes: ['34', '36', '38', '40', '42', '44', '46'],

  /** price: null means the cost is agreed with the client before payment. */
  delivery: [
    { id: 'courier', label: 'Insured courier', note: 'To your door, signed for on arrival.', price: null as number | null },
    { id: 'fitting', label: 'Handed over at a fitting', note: 'We agree the place and day with you.', price: 0 as number | null },
  ],
};

export const measurements = [
  { id: 'bust', label: 'Bust', help: 'Around the fullest part, tape level' },
  { id: 'waist', label: 'Waist', help: 'Around the narrowest part' },
  { id: 'hips', label: 'Hips', help: 'Around the fullest part, feet together' },
  { id: 'shoulder', label: 'Shoulder to floor', help: 'From the top of the shoulder, in your evening shoes' },
  { id: 'height', label: 'Height', help: 'Without shoes' },
] as const;
