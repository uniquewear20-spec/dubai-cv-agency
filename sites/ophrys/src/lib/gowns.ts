import { getCollection, type CollectionEntry } from 'astro:content';
import { collectionById } from '../data/collections';
import { house } from '../data/house';
import { fallback, src } from './media';

export type Gown = CollectionEntry<'gowns'>;

export const allGowns = async () => (await getCollection('gowns')).sort((a, b) => a.data.order - b.data.order);
export const inCollection = async (id: string) => (await allGowns()).filter((g) => g.data.collection === id);

export const money = (amount: number, currency = house.currency) =>
  new Intl.NumberFormat(house.locale, { style: 'currency', currency, maximumFractionDigits: amount % 1 ? 2 : 0 }).format(amount);
export const priceLabel = (price: number | null) => (price === null ? 'Price on request' : money(price));

/** The lean record the bag, wishlist, search and quick view work from. */
export type CatalogueItem = {
  slug: string; name: string; common: string; line: string; collection: string; collectionName: string; kind: string;
  silhouette: string; colours: string[]; price: number | null; availability: string; sizes: string[]; madeToMeasure: boolean;
  thumb: string; image: string; back?: string;
};
export const toItem = ({ id, data }: Gown): CatalogueItem => ({
  slug: id, name: data.name, common: data.common, line: data.line,
  collection: data.collection, collectionName: collectionById[data.collection].name, kind: data.kind,
  silhouette: data.silhouette, colours: data.colours, price: data.price, availability: data.availability,
  sizes: data.sizes ?? house.sizes, madeToMeasure: data.madeToMeasure,
  thumb: src(`${id}/front`, 480), image: fallback(`${id}/front`),
});

/** Same collection first, then anything that shares a silhouette or a colour. */
export function related(gown: Gown, all: Gown[], count = 4) {
  const score = (g: Gown) =>
    (g.data.collection === gown.data.collection ? 3 : 0) + (g.data.silhouette === gown.data.silhouette ? 2 : 0) +
    g.data.colours.filter((c) => gown.data.colours.includes(c)).length;
  return all.filter((g) => g.id !== gown.id).sort((a, b) => score(b) - score(a) || a.data.order - b.data.order).slice(0, count);
}
