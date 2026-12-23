/** Bag, wishlist, measurements and past orders. Kept in this browser only, shared by every component on the page. */
import { computed, effect, signal } from '@preact/signals';
import type { CatalogueItem } from './gowns';
import { file } from './paths';

export type Line = { slug: string; size: string; qty: number };
export type PlacedOrder = { id: string; placed: string; mode: 'paid' | 'request' | 'preview'; lines: Line[] };

const browser = typeof window !== 'undefined';
const read = <T,>(key: string, fallback: T): T => {
  if (!browser) return fallback;
  try { return (JSON.parse(localStorage.getItem(key) ?? 'null') as T) ?? fallback; } catch { return fallback; }
};
const kept = <T,>(key: string, fallback: T) => {
  const value = signal<T>(read(key, fallback));
  if (browser) {
    effect(() => { try { localStorage.setItem(key, JSON.stringify(value.value)); } catch { /* private mode: keep it in memory */ } });
    addEventListener('storage', (e) => { if (e.key === key) value.value = read(key, fallback); });
  }
  return value;
};

export const MADE_TO_MEASURE = 'Made to measure';
export const MAX_QTY = 5;

export const bag = kept<Line[]>('ophrys.bag', []);
export const wishlist = kept<string[]>('ophrys.wishlist', []);
export const measures = kept<Record<string, string>>('ophrys.measurements', {});
export const orders = kept<PlacedOrder[]>('ophrys.orders', []);

export const bagCount = computed(() => bag.value.reduce((n, l) => n + l.qty, 0));

export const addToBag = (slug: string, size: string) => {
  const found = bag.value.find((l) => l.slug === slug && l.size === size);
  bag.value = found
    ? bag.value.map((l) => (l === found ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l))
    : [...bag.value, { slug, size, qty: 1 }];
};
export const setQty = (line: Line, qty: number) => {
  bag.value = qty < 1 ? bag.value.filter((l) => l !== line) : bag.value.map((l) => (l === line ? { ...l, qty: Math.min(MAX_QTY, qty) } : l));
};
export const toggleWish = (slug: string) => {
  const has = wishlist.value.includes(slug);
  wishlist.value = has ? wishlist.value.filter((s) => s !== slug) : [slug, ...wishlist.value];
  return !has;
};

/** What is open on top of the page: the bag, the search, or a quick look at one gown. */
export const panel = signal<null | 'bag' | 'search' | { look: string }>(null);

let cache: Promise<CatalogueItem[]> | null = null;
export const loadCatalogue = () =>
  (cache ??= fetch(file('/catalogue.json')).then((r) => {
    if (!r.ok) throw new Error('catalogue');
    return r.json();
  }).catch((e) => { cache = null; throw e; }));

export type Totals = { subtotal: number; unpriced: number };
export const totals = (lines: Line[], items: CatalogueItem[]): Totals =>
  lines.reduce<Totals>((sum, line) => {
    const price = items.find((i) => i.slug === line.slug)?.price ?? null;
    return price === null ? { ...sum, unpriced: sum.unpriced + line.qty } : { ...sum, subtotal: sum.subtotal + price * line.qty };
  }, { subtotal: 0, unpriced: 0 });
