import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { collections } from '../src/data/collections.ts';
import { home } from '../src/data/home.ts';

const folder = new URL('../src/content/gowns/', import.meta.url);
const gowns = readdirSync(folder).filter((f) => f.endsWith('.md')).map((f) => { const text = readFileSync(new URL(f, folder), 'utf8'); const [, head, body] = text.split(/^---$/m); return { slug: f.replace('.md', ''), head, body: body.trim(), get: (k) => head.match(new RegExp(`^${k}: '?(.*?)'?(?: #.*)?$`, 'm'))?.[1] }; });
const media = JSON.parse(readFileSync(new URL('../src/data/media.json', import.meta.url), 'utf8'));
const light = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

test('every gown has its own place, name and story', () => {
  assert.equal(gowns.length, 27); assert.deepEqual(gowns.map((g) => +g.get('order')).sort((a, b) => a - b), Array.from({ length: 27 }, (_, i) => i + 1));
  assert.equal(new Set(gowns.map((g) => g.get('name'))).size, 27); for (const g of gowns) assert.ok(g.body.split(/\n\s*\n/).length >= 3, g.slug);
});
test('every gown has its pictures', () => { for (const g of gowns) for (const id of [`${g.slug}/front`, `nature/${g.slug}`]) assert.ok(media[id], id); });
test('no price is invented: a gown is priced by the house or marked on request', () => { for (const g of gowns) assert.ok(g.get('price') === 'null' || +g.get('price') > 0, g.slug); });
test('text can be read on every gown’s own colours', () => { for (const g of gowns) { const [, paper, ink, tone] = g.head.match(/paper: '(#\w{6})', ink: '(#\w{6})', tone: '(#\w{6})'/); assert.ok(contrast(paper, ink) >= 7, g.slug); assert.ok(contrast(paper, tone) >= 4.5, `${g.slug} tone`); } });
test('collections and the home page point at gowns that exist', () => {
  const slugs = new Set(gowns.map((g) => g.slug)); const ids = new Set(collections.map((c) => c.id));
  for (const g of gowns) assert.ok(ids.has(g.get('collection')), g.slug); for (const c of collections) { assert.ok(media[c.cover], c.cover); for (const s of c.pair) assert.ok(slugs.has(s), s); }
  for (const s of [...home.featured, ...home.pairs.map((p) => p.slug)]) assert.ok(slugs.has(s), s);
});
