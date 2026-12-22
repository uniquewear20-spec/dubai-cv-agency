/**
 * The rules of an order. The checkout page and the server both use this file, so they can't disagree,
 * and the server never believes a price, a name or a size that came from the browser.
 */
import { house } from '../data/house.ts';
import type { CatalogueItem } from './gowns';

export type Line = { slug: string; size: string; qty: number };
export type Order = {
  name: string; email: string; phone: string;
  address: string; address2: string; city: string; region: string; postcode: string; country: string;
  delivery: string; note: string; measurements: Record<string, string>; lines: Line[];
};
export type Wrong = Record<string, string>;

export const MADE_TO_MEASURE = 'Made to measure';
export const MAX_QTY = 5;
const text = (v: unknown, max = 200) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '');
const paragraph = (v: unknown, max = 3000) => (typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '');
export const isEmail = (v: string) => v.length < 255 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isPhone = (v: string) => /^\+?[\d\s().-]{6,24}$/.test(v) && v.replace(/\D/g, '').length >= 6;

export function readOrder(raw: Record<string, unknown>): Order {
  const lines = Array.isArray(raw.lines) ? raw.lines : [];
  const own = raw.measurements && typeof raw.measurements === 'object' ? raw.measurements as Record<string, unknown> : {};
  return {
    name: text(raw.name), email: text(raw.email).toLowerCase(), phone: text(raw.phone, 40),
    address: text(raw.address), address2: text(raw.address2), city: text(raw.city), region: text(raw.region), postcode: text(raw.postcode, 20), country: text(raw.country, 80),
    delivery: text(raw.delivery, 40), note: paragraph(raw.note),
    measurements: Object.fromEntries(Object.entries(own).slice(0, 12).map(([k, v]) => [text(k, 20), text(String(v ?? ''), 12)]).filter(([, v]) => v)),
    lines: lines.slice(0, 40).map((l) => ({ slug: text(l?.slug, 80), size: text(l?.size, 40), qty: Math.trunc(Number(l?.qty)) })),
  };
}

/** What is wrong with the order, in words the client can act on. Empty when it is fine. */
export function checkOrder(o: Order, items: CatalogueItem[]): Wrong {
  const wrong: Wrong = {};
  const need = (key: keyof Order, words: string) => { if (!o[key]) wrong[key] = words; };
  need('name', 'Enter your name.');
  if (!isEmail(o.email)) wrong.email = 'Enter an email address, like name@example.com.';
  if (o.phone && !isPhone(o.phone)) wrong.phone = 'Enter the number with its country code, like +971 50 000 0000.';
  if (!house.delivery.some((d) => d.id === o.delivery)) wrong.delivery = 'Choose how the gown should reach you.';
  if (o.delivery !== 'fitting') { need('address', 'Enter the street and number.'); need('city', 'Enter the city.'); }
  need('country', 'Choose your country.');
  if (!o.lines.length) wrong.lines = 'Your bag is empty.';
  for (const l of o.lines) {
    const item = items.find((i) => i.slug === l.slug);
    if (!item) wrong.lines = 'One of the gowns in your bag is no longer in the catalogue. Remove it and try again.';
    else if (item.availability === 'Sold') wrong.lines = `${item.name} has been sold. Remove it from your bag to go on.`;
    else if (!(item.sizes.includes(l.size) || (item.madeToMeasure && l.size === MADE_TO_MEASURE))) wrong.lines = `${item.name} isn’t made in size ${l.size || '(none)'}. Choose another size.`;
    else if (!Number.isInteger(l.qty) || l.qty < 1 || l.qty > MAX_QTY) wrong.lines = `Choose between 1 and ${MAX_QTY} of ${item.name}.`;
  }
  return wrong;
}

export type Priced = {
  rows: { slug: string; name: string; size: string; qty: number; price: number | null }[];
  delivery: { label: string; price: number | null }; subtotal: number; total: number;
  /** true when every gown and the delivery have a price, so the order can be paid online */
  payable: boolean;
};
export function priceOrder(o: Pick<Order, 'lines' | 'delivery'>, items: CatalogueItem[]): Priced {
  const rows = o.lines.flatMap((l) => { const i = items.find((x) => x.slug === l.slug); return i ? [{ slug: l.slug, name: i.name, size: l.size, qty: l.qty, price: i.price }] : []; });
  const way = house.delivery.find((d) => d.id === o.delivery) ?? house.delivery[0];
  const cents = rows.reduce((sum, r) => sum + Math.round((r.price ?? 0) * 100) * r.qty, 0);
  return {
    rows, delivery: { label: way.label, price: way.price }, subtotal: cents / 100, total: (cents + Math.round((way.price ?? 0) * 100)) / 100,
    payable: rows.length > 0 && rows.every((r) => r.price !== null) && way.price !== null,
  };
}

/** OPH-261222-7KQ4: the day, then four characters that can't be mistaken for one another. */
export function orderNumber(now = new Date(), random: () => number = Math.random) {
  const letters = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  const day = now.toISOString().slice(2, 10).replaceAll('-', '');
  return `OPH-${day}-${Array.from({ length: 4 }, () => letters[Math.floor(random() * letters.length)]).join('')}`;
}
export const isOrderNumber = (v: string) => /^OPH-\d{6}-[2-9A-HJ-NP-Z]{4}$/.test(v);

/* ---------- the two other forms ---------- */
export type Enquiry = { topic: string; name: string; email: string; phone: string; country: string; gown: string; occasion: string; date: string; budget: string; message: string };
export const readEnquiry = (raw: Record<string, unknown>): Enquiry => ({
  topic: text(raw.topic, 60), name: text(raw.name), email: text(raw.email).toLowerCase(), phone: text(raw.phone, 40), country: text(raw.country, 80),
  gown: text(raw.gown, 80), occasion: text(raw.occasion, 80), date: text(raw.date, 20), budget: text(raw.budget, 60), message: paragraph(raw.message),
});
export function checkEnquiry(e: Enquiry): Wrong {
  const wrong: Wrong = {};
  if (!e.name) wrong.name = 'Enter your name.';
  if (!isEmail(e.email)) wrong.email = 'Enter an email address, like name@example.com.';
  if (e.phone && !isPhone(e.phone)) wrong.phone = 'Enter the number with its country code, like +971 50 000 0000.';
  if (e.message.length < 10) wrong.message = 'Tell us a little more, so we can answer you properly.';
  return wrong;
}
