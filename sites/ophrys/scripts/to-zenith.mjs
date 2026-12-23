// npm run zenith: builds the concept version and puts it where Zenith Dubai's website serves it from.
// Pages go to sites/ophrys/built; scripts, styles, fonts, icons, the catalogue and the opening's cut-outs go to public/showcase/ophrys.
// The pictures are not copied: Zenith's website unpacks them from the archive in src/data/media-source.json when it is built.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';

const here = join(import.meta.dirname, '..');
const zenith = process.argv[2] ?? join(here, '..', '..');
if (!existsSync(join(zenith, 'app', 'showcase'))) throw new Error(`Zenith's website isn't at ${zenith}`);
execSync('npm run build:concept', { cwd: here, stdio: 'inherit' });

const out = join(here, 'dist-concept'), pages = join(zenith, 'sites', 'ophrys', 'built'), files = join(zenith, 'public', 'showcase', 'ophrys');
for (const place of [pages, files]) rmSync(place, { recursive: true, force: true });
for (const page of readdirSync(out, { recursive: true }).filter((f) => f.endsWith('index.html'))) { mkdirSync(dirname(join(pages, page)), { recursive: true }); cpSync(join(out, page), join(pages, page)); }
for (const f of ['assets', 'fonts', 'stage', 'catalogue.json', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'icon-512.png']) cpSync(join(out, f), join(files, f), { recursive: true });
console.log('Ophrys is in place. Check it with "npm run build" and "npm start" in Zenith\'s folder.');
