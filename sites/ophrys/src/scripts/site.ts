/** Runs on every page. Small behaviours live here; anything heavier is loaded only when a page asks for it. */
import { effect } from '@preact/signals';
import { inside } from '../lib/paths';
import { bagCount, panel, toggleWish, wishlist } from '../lib/store';

const $$ = <T extends HTMLElement = HTMLElement>(s: string, from: ParentNode = document) => [...from.querySelectorAll<T>(s)];
const root = document.documentElement;

export function toast(words: string) {
  $$('.toast').forEach((t) => t.remove());
  const el = Object.assign(document.createElement('div'), { className: 'toast', textContent: words, role: 'status' });
  document.body.append(el); setTimeout(() => el.remove(), 2600);
}

/* ---------- header and menu ---------- */
let lastY = 0;
const onScroll = () => {
  const bar = document.querySelector<HTMLElement>('[data-bar]'); if (!bar) return;
  const y = scrollY, open = document.querySelector('.menu[data-open]'), stage = document.querySelector<HTMLElement>('[data-opening]');
  bar.toggleAttribute('data-solid', y > (stage ? stage.offsetHeight - 90 : 40)); // nothing may lie across the opening
  if (Math.abs(y - lastY) > 6) { bar.toggleAttribute('data-away', !open && y > lastY && y > 260); lastY = y; }
};
addEventListener('scroll', onScroll, { passive: true });

const menu = (open: boolean) => {
  const el = document.getElementById('menu'); if (!el) return;
  el.toggleAttribute('data-open', open); el.inert = !open; root.style.overflow = open ? 'hidden' : '';
  $$('[data-menu]').forEach((b) => b.setAttribute('aria-expanded', String(open)));
  dispatchEvent(new CustomEvent('ophrys:menu', { detail: open }));
  if (open) el.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
};
const menuOpen = () => !!document.querySelector('.menu[data-open]');

/* ---------- one listener for every button on the page ---------- */
document.addEventListener('click', (e) => {
  const hit = (s: string) => (e.target as HTMLElement).closest<HTMLElement>(s);
  if (hit('[data-menu]')) return menu(!menuOpen());
  if (hit('[data-menu-close]')) return menu(false);
  const p = hit('[data-panel]'); if (p) { menu(false); panel.value = p.dataset.panel as 'bag' | 'search'; return; }
  const look = hit('[data-look]'); if (look) { panel.value = { look: look.dataset.look! }; return; }
  const wish = hit('[data-wish]'); if (wish) { toast(toggleWish(wish.dataset.wish!) ? 'Saved to your wishlist' : 'Removed from your wishlist'); return; }
  const key = hit('[data-rail-key]');
  if (key) { const rail = document.getElementById(key.dataset.rail!)!; rail.scrollBy({ left: Number(key.dataset.railKey) * rail.clientWidth * 0.8, behavior: 'smooth' }); }
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuOpen()) { menu(false); document.querySelector<HTMLElement>('[data-menu]:not(.bar__menu)')?.focus(); }
  if (e.key === '/' && !/input|textarea|select/i.test((e.target as HTMLElement).tagName)) { e.preventDefault(); panel.value = 'search'; }
});
document.addEventListener('pointerover', (e) => {
  const a = (e.target as HTMLElement).closest?.<HTMLElement>('[data-view]'); if (!a) return;
  $$('.menu__view [data-shows]').forEach((p) => p.toggleAttribute('data-on', p.dataset.shows === a.dataset.view));
});

/* ---------- counts and hearts follow the store ---------- */
const paintStore = () => {
  const set = (name: string, n: number) => $$(`[data-tally="${name}"]`).forEach((t) => {
    const before = t.textContent; t.hidden = n === 0; t.textContent = String(n);
    if (before !== '' && before !== String(n)) { t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); }
  });
  set('bag', bagCount.value); set('wishlist', wishlist.value.length);
  $$('[data-wish]').forEach((b) => b.setAttribute('aria-pressed', String(wishlist.value.includes(b.dataset.wish!))));
};
effect(paintStore);

/* ---------- the chosen gown travels from the grid to its own page and back ---------- */
let chosen: string | null = null;
const tag = (doc: Document, slug: string | null) => {
  if (!slug) return;
  const el = doc.querySelector<HTMLElement>(`[data-gown-main="${slug}"]`) ?? doc.querySelector<HTMLElement>(`[data-card="${slug}"] [data-gown-picture]`);
  if (el) el.style.viewTransitionName = 'chosen';
};
document.addEventListener('astro:before-preparation', (e) => {
  const { from, to } = e as Event & { from: URL; to: URL };
  const slug = (u: URL) => inside(u.pathname).match(/^\/gowns\/([^/]+)/)?.[1] ?? null;
  chosen = slug(to) ?? slug(from); tag(document, chosen); menu(false);
});
document.addEventListener('astro:before-swap', (e) => { tag((e as Event & { newDocument: Document }).newDocument, chosen); });

/* ---------- page life ---------- */
let page = 0, body: HTMLElement | null = null; const ends: (() => void)[] = [];
const start = async () => {
  const here = ++page, left = () => here !== page; // someone may have moved on while a script was still on its way
  const first = document.querySelector<HTMLElement>('[data-opening]');
  if (first) void import('./opening').then((m) => { if (left()) return; m.opening(first); ends.push(m.closeOpening); });
  root.style.overflow = ''; lastY = scrollY; onScroll(); paintStore();
  $$('[data-rail]').forEach((k) => { if (k.dataset.ready) return; k.dataset.ready = '1'; const rail = document.getElementById(k.dataset.rail!); if (!rail) return;
    const sync = () => { k.toggleAttribute('disabled', Number(k.dataset.railKey) < 0 ? rail.scrollLeft < 8 : rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8); }; rail.addEventListener('scroll', sync, { passive: true }); sync(); });
  const shopRoot = document.querySelector<HTMLElement>('[data-shop]'); if (shopRoot) { const { shop } = await import('./shop'); if (left()) return; shop(shopRoot); }
  if (document.querySelector('[data-gallery]')) { const { gallery } = await import('./gallery'); if (left()) return; gallery(); }
  const { motion, still } = await import('./motion'); if (left()) return; motion(); ends.push(still);
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
};
// The first page starts at once, not when its last picture has arrived; every page after it when the router has put it in place.
const begin = () => { if (body !== document.body) { body = document.body; void start(); } };
begin(); document.addEventListener('astro:page-load', begin);
document.addEventListener('astro:before-swap', () => { page++; ends.splice(0).forEach((end) => end()); });
