// node sites/vivagno/scripts/to-zenith.mjs <folder>
// Takes Vivagno's finished build (its own project's dist folder: *.html, assets, fonts, favicon.svg) and puts it where Zenith
// Dubai's website serves it from: pages in sites/vivagno/built, scripts, styles and fonts in public/showcase/vivagno, and the
// list of pictures in sites/vivagno/pictures.json. On the way it moves every address under /showcase/vivagno/ and marks
// every page as a concept. The design, the texts and the pictures stay as they were made.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const from = process.argv[2];
if (!from) throw new Error('Which folder holds the finished build?');
const here = join(import.meta.dirname, '..'), zenith = join(here, '..', '..');
const pages = join(here, 'built'), files = join(zenith, 'public', 'showcase', 'vivagno');
const BASE = '/showcase/vivagno', HOST = 'https://zenithdubaicv.com';

/** /products/x?colour=y -> /showcase/vivagno/products/x/?colour=y; files keep their name */
const move = (address) => {
  const at = address.search(/[?#]/), page = at < 0 ? address : address.slice(0, at), rest = at < 0 ? '' : address.slice(at);
  return BASE + (/\.\w+$/.test(page) ? page : `${page.replace(/\/$/, '')}/`) + rest;
};
const once = (text, find, put, what) => {
  if (!text.includes(find)) throw new Error(`Not found any more: ${what}`);
  return text.replace(find, () => put);
};

const FOOT = `<div class="ft-end small"><p>Vivagno is a concept website by Zenith Dubai. Its photographs are AI-generated, and nothing here can be bought. <a class="link" href="/websites/">See the other concept websites</a></p><p>© 2026 Zenith Dubai</p></div></footer><aside class="concept" aria-label="About this website"><a href="${BASE}/client-services/#questions">Concept website<span>. Nothing here is for sale.</span></a></aside>`;
const STYLE = `
/* the concept line, on every page (added for Zenith Dubai's website) */
.concept{position:fixed;left:calc(var(--m) - 12px);bottom:calc(14px + env(safe-area-inset-bottom));z-index:44;background:var(--espresso);color:var(--ivory);font:400 .8125rem/1.35 var(--sans)}
.concept a{display:block;padding:7px 12px;color:inherit;text-decoration:none}
.concept a:hover{text-decoration:underline;text-underline-offset:.25em}
.ft-end{padding-bottom:calc(76px + env(safe-area-inset-bottom));flex-wrap:wrap}.ft-end p:first-child{max-width:62ch}
@media (max-width:760px){.concept{position:absolute;left:auto;right:var(--m);top:calc(var(--hd) + 10px);bottom:auto;font-size:.75rem}.concept a{padding:4px 9px}.concept span{display:none}.ft-end{padding-bottom:calc(32px + env(safe-area-inset-bottom))}}
@media print{.concept{display:none}}
`;

for (const place of [pages, files]) rmSync(place, { recursive: true, force: true });
const wanted = new Set(), swaps = {};

for (const file of readdirSync(from, { recursive: true }).filter((f) => f.endsWith('.html') && basename(f) !== '404.html')) {
  const name = file.replace(/\\/g, '/').replace(/\.html$/, '').replace(/^index$/, '');
  let t = readFileSync(join(from, file), 'utf8');
  for (const m of t.matchAll(/\/images\/([^"\s,]+\.webp)/g)) wanted.add(m[1]);
  if (name.startsWith('products/')) swaps[name.slice(9)] = [...new Set([...t.matchAll(/data-swap="([^"]+)"/g)].map((m) => m[1]))];

  t = t.replace(/<script type="application\/ld\+json">.*?<\/script>/gs, ''); // a concept is not an organisation with offers
  t = t.replace(/https:\/\/vivagno[\w.-]*(\/[^"<\s]*)?/g, (_, p = '/') => HOST + move(p));
  t = t.replace(/\b(href|src|action)="(\/(?!\/)[^"]*)"/g, (_, a, p) => `${a}="${move(p)}"`);
  t = t.replace(/\b((?:image)?srcset)="([^"]*)"/g, (_, a, list) => `${a}="${list.replace(/(^|,\s*)\//g, `$1${BASE}/`)}"`);

  const plain = t.match(/<title>([^<]*)<\/title>/)[1];
  const title = name ? `${plain.replace(/\. Vivagno$/, '')} | Vivagno, a concept by Zenith Dubai` : 'Vivagno, a concept website by Zenith Dubai';
  t = t.replace(`<title>${plain}</title>`, `<title>${title}</title>`).replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`);
  t = t.replace(/<meta name="robots"[^>]*>/, '').replace('</title>', '</title><meta name="robots" content="noindex, follow">');
  t = once(t, '<div class="ft-end small"><p>© 2026 Vivagno</p><p>Prices in euros</p></div></footer>', FOOT, 'the end of the footer');
  if (name === 'checkout') t = once(t, '<b>Payment is not connected yet.</b> A provider such as Stripe or PayPal goes here. No card details', '<b>This is a concept website, so payment is not connected.</b> No card details', 'the payment note');
  if (name === 'client-services') t = once(t, 'You can fill a bag and go through checkout, but payment is not connected yet, so no order can be placed or charged.', 'No. Vivagno is a concept website by Zenith Dubai. You can fill a bag and go through checkout as a test, but no order is placed, charged or sent, and the delivery and return terms are examples.', 'the answer about orders');

  const out = join(pages, name, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, t);
}

mkdirSync(files, { recursive: true });
for (const f of ['assets', 'fonts', 'favicon.svg']) cpSync(join(from, f), join(files, f), { recursive: true });
const assets = readdirSync(join(files, 'assets'));
for (const f of assets) {
  const at = join(files, 'assets', f);
  let t = readFileSync(at, 'utf8');
  if (f.endsWith('.css')) {
    t = t.replace(/url\((["']?)\/(?!\/)/g, `url($1${BASE}/`);
    if (f.startsWith('Base.')) t += STYLE;
  }
  // every address the scripts build goes through this one function
  if (f.startsWith('dom.')) {
    const before = t;
    t = t.replace(/u=e=>\{if\(l===void 0\)return e;.*?\},d=/s, `u=e=>{let[t,n=\`\`]=e.split(/(?=[?#])/);return\`${BASE}\${/\\.\\w+$/.test(t)?t:t.replace(/\\/$/,\`\`)+\`/\`}\${n}\`},d=`);
    if (t === before) throw new Error('The scripts build their addresses in a new way');
  }
  writeFileSync(at, t);
}

// the other colours' pictures, which only the scripts ask for
const list = assets.find((f) => f.startsWith('products.'));
const { t: products } = await import(pathToFileURL(join(from, 'assets', list)));
for (const p of products) p.colours.forEach((c, i) => {
  for (const v of new Set(['front', ...(swaps[p.slug] ?? [])]))
    for (const w of i === 0 ? [480, 960, 1500] : v === 'front' || v === 'back' ? [480, 1200] : [900]) wanted.add(`products/${p.slug}/${c}-${v}-${w}.webp`);
});
writeFileSync(join(here, 'pictures.json'), `${JSON.stringify([...wanted].sort(), null, 0).replace(/","/g, '",\n"')}\n`);
console.log(`${Object.keys(swaps).length} products, ${wanted.size} pictures. Vivagno is in place.`);
