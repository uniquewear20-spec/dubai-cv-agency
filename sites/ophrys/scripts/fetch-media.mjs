/**
 * The pictures are too heavy for the source code, so they live in archives online, with a copy of the fonts and icons.
 * This fetches whatever is missing and unpacks it into public. It runs by itself before every build.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { inflateRawSync } from 'node:zlib';

const root = new URL('..', import.meta.url).pathname;
const out = join(root, 'public');
const manifest = JSON.parse(readFileSync(join(root, 'src/data/media.json'), 'utf8'));
const { archives } = JSON.parse(readFileSync(join(root, 'src/data/media-source.json'), 'utf8'));
const wanted = [
  ...Object.entries(manifest).flatMap(([id, { s }]) => [...s.map((w) => `media/${id}-${w}.avif`), `media/${id}-${s[Math.min(1, s.length - 1)]}.webp`]),
  ...['display', 'display-italic', 'text', 'text-italic', 'ui'].map((f) => `fonts/${f}.woff2`),
  'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'icon-512.png',
];
const missing = () => wanted.filter((f) => !existsSync(join(out, f)));

/** A small reader for ordinary zip files, so the site needs no extra package for this. */
function* unzip(zip) {
  let end = zip.length - 22; while (end >= 0 && zip.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error('not a zip file');
  let at = zip.readUInt32LE(end + 16);
  for (let n = zip.readUInt16LE(end + 10); n > 0; n--) {
    const how = zip.readUInt16LE(at + 10), size = zip.readUInt32LE(at + 20), name = zip.readUInt16LE(at + 28), extra = zip.readUInt16LE(at + 30), note = zip.readUInt16LE(at + 32), local = zip.readUInt32LE(at + 42);
    const file = zip.toString('utf8', at + 46, at + 46 + name);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const body = zip.subarray(start, start + size);
    if (!file.endsWith('/')) yield [file, how === 0 ? body : inflateRawSync(body)];
    at += 46 + name + extra + note;
  }
}

if (missing().length) {
  console.log(`Fetching ${missing().length} files`);
  for (const { url, sha256 } of archives) {
    const answer = await fetch(url, { signal: AbortSignal.timeout(240_000) });
    if (!answer.ok) throw new Error(`${url} answered ${answer.status}`);
    const zip = Buffer.from(await answer.arrayBuffer());
    if (sha256 && createHash('sha256').update(zip).digest('hex') !== sha256) throw new Error(`${url} isn't the file we expected`);
    for (const [name, body] of unzip(zip)) {
      const file = normalize(name);
      if (file.startsWith('..') || file.startsWith('/') || existsSync(join(out, file))) continue;
      mkdirSync(dirname(join(out, file)), { recursive: true }); writeFileSync(join(out, file), body);
    }
  }
}
const left = missing();
if (left.length) { console.error(`Still missing ${left.length} files, such as ${left.slice(0, 3).join(', ')}`); process.exit(1); }
console.log(`All ${wanted.length} files are in place`);
