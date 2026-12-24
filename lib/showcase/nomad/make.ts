// Makes NOMAD's pictures from the approved originals while the site is built: each original is fetched, cropped, mended,
// given the official camel and wordmark (press.ts) and, where the design needs it, lifted off its ground (cutout.ts) or taken
// apart into land and caravan (land.ts). Used by the picture route and by pages that carry a first glimpse of their picture.
import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { cutGreen, cutOut } from "./cutout";
import { cutLand, type Plate } from "./land";
import { PICTURES, ALL_VIEWS, LOOK_VIEWS } from "./photos";
import { pressMark, readArt, repair, toPixels, type Art, type Raster } from "./press";

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const TMP = join(tmpdir(), `nomad-pictures-${PICTURES}`);

/** One value per name, shared by every size of a picture, and kept on disk so parallel build workers can reuse it. */
const memory = new Map<string, Promise<Buffer | null>>();
function once(name: string, make: () => Promise<Buffer | null>): Promise<Buffer | null> {
  const known = memory.get(name);
  if (known) return known;
  const job = (async () => {
    const file = join(TMP, name);
    try {
      return await readFile(file);
    } catch {
      /* not made yet */
    }
    const made = await make();
    if (made) {
      await mkdir(TMP, { recursive: true });
      const part = `${file}.${process.pid}.${Math.round(performance.now() * 1000)}`;
      await writeFile(part, made);
      await rename(part, file);
    }
    return made;
  })();
  memory.set(name, job);
  // the build walks through hundreds of files: only the last few originals stay in memory
  if (memory.size > 10) memory.delete(memory.keys().next().value as string);
  return job;
}

async function download(id: string): Promise<Buffer | null> {
  if (process.env.NOMAD_PICTURES === "off") return null; // a workshop build without the network
  for (let i = 1; i <= 4; i++) {
    try {
      const r = await fetch(`${CDN}${id}_min.webp`, { signal: AbortSignal.timeout(40_000), cache: "no-store" });
      if (r.ok) return Buffer.from(await r.arrayBuffer());
      if (r.status === 403 || r.status === 404) return null;
    } catch {
      /* try again */
    }
    await new Promise((done) => setTimeout(done, 500 * i));
  }
  return null;
}

let art: Promise<Art> | null = null;
const raster = async (path: string): Promise<Raster> => {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height, ch: 4 };
};
const artwork = () =>
  (art ??= (async () => {
    const dir = join(process.cwd(), "public/showcase/nomad/brand/");
    return readArt(await raster(`${dir}nomad-camel.webp`), await raster(`${dir}nomad-camel-thread.png`), await raster(`${dir}nomad-letters-thread.png`), { lx: [50, 2039], ly: [30, 260] });
  })());

/** The finished photograph at the original's own size: cropped, mended, marked. */
export const master = (key: string) =>
  once(`${key}.png`, async () => {
    const v = ALL_VIEWS[key];
    const source = await once(`${v.id}.webp`, () => download(v.id));
    if (!source) return null;
    const meta = await sharp(source).metadata();
    const W = meta.width ?? 0;
    const H = meta.height ?? 0;
    const left = Math.round(v.box[0] * W);
    const top = Math.round(v.box[1] * H);
    const width = Math.min(W - left, Math.round(v.box[2] * W));
    const height = Math.min(H - top, Math.round(v.box[3] * H));
    const { data, info } = await sharp(source).removeAlpha().toColourspace("srgb").extract({ left, top, width, height }).raw().toBuffer({ resolveWithObject: true });
    const img: Raster = { data, w: info.width, h: info.height, ch: 3 };
    for (const m of v.mends ?? []) repair(img, m, W, H, left, top);
    if (v.marks?.length) {
      const a = await artwork();
      for (const m of v.marks) pressMark(img, a, toPixels(m, W, H, left, top));
    }
    return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).png({ compressionLevel: 1 }).toBuffer();
  });

/** The same picture without its ground, trimmed to the piece and its shadow. */
export const cutout = (key: string) =>
  once(`${key}-cut.png`, async () => {
    const base = await master(key);
    if (!base) return null;
    const { data, info } = await sharp(base).raw().toBuffer({ resolveWithObject: true });
    const img: Raster = { data, w: info.width, h: info.height, ch: info.channels as 3 };
    const c = key in LOOK_VIEWS ? cutGreen(img) : cutOut(img, ALL_VIEWS[key].cut);
    const [x, y, w, h] = c.box;
    const m = 0.03;
    const left = Math.max(0, Math.floor((x - m) * c.w));
    const top = Math.max(0, Math.floor((y - m) * c.h));
    const right = Math.min(c.w, Math.ceil((x + w + m) * c.w));
    const bottom = Math.min(c.h, Math.ceil((y + h + m) * c.h));
    return sharp(Buffer.from(c.data.buffer), { raw: { width: c.w, height: c.h, channels: 4 } }).extract({ left, top, width: right - left, height: bottom - top }).png({ compressionLevel: 1 }).toBuffer();
  });

/** The opening scene's two layers. */
export const plate = (key: string, part: "land" | "walk") =>
  once(`${key}-${part}.png`, async () => {
    const base = await master(key);
    const how = ALL_VIEWS[key].land;
    if (!base || !how) return null;
    const { data, info } = await sharp(base).raw().toBuffer({ resolveWithObject: true });
    const { land, walkers } = cutLand({ data, w: info.width, h: info.height, ch: info.channels as 3 }, how);
    const file = (p: Plate) => sharp(Buffer.from(p.data.buffer), { raw: { width: p.w, height: p.h, channels: 4 } }).png({ compressionLevel: 1 }).toBuffer();
    return file(part === "land" ? land : walkers);
  });

/** A picture so small that it travels inside the page: the first thing on screen while the real one is on its way. */
export async function glimpse(key: string): Promise<string | undefined> {
  const made = await master(key);
  if (!made) return undefined;
  const { data, info } = await sharp(made).resize({ width: 40 }).webp({ quality: 45, effort: 6 }).toBuffer({ resolveWithObject: true });
  const w = info.width * 20;
  const h = info.height * 20;
  // the browser would show the enlarged pixels: a small drawing around it blurs them, and keeps the edges closed
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}'><filter id='b' x='0' y='0' width='1' height='1'><feGaussianBlur stdDeviation='13' edgeMode='duplicate'/><feComponentTransfer><feFuncA type='discrete' tableValues='1 1'/></feComponentTransfer></filter><image filter='url(#b)' width='${w}' height='${h}' preserveAspectRatio='none' href='data:image/webp;base64,${data.toString("base64")}'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
