// NOMAD's pictures, made once while the site is built: each original is fetched, cropped, given the official camel and
// wordmark (lib/showcase/nomad/press.ts), offered without its ground where the design needs that, and saved in a few
// sizes. Visitors get finished files from this site; nothing is drawn over a photograph in the browser.
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { cutGreen, cutOut } from "@/lib/showcase/nomad/cutout";
import { cutLand, type Plate } from "@/lib/showcase/nomad/land";
import { ALL_VIEWS, LAYERS, layer, LOOK_VIEWS, pic, widthsOf } from "@/lib/showcase/nomad/photos";
import { pressMark, readArt, repair, toPixels, type Art, type Raster } from "@/lib/showcase/nomad/press";

export const dynamic = "force-static";
export const dynamicParams = false;

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/";
const TMP = join(tmpdir(), "nomad-pictures-7");

export function generateStaticParams() {
  return Object.keys(ALL_VIEWS).flatMap((key) => {
    const v = ALL_VIEWS[key];
    const plain = v.ground === "green" ? [] : widthsOf(key).map((w) => pic(key, w));
    const cut = v.cut || v.ground === "green" ? widthsOf(key, true).map((w) => pic(key, w, true)) : [];
    const layers = v.land ? [...LAYERS[key].land.map((w) => layer(key, "land", w)), ...LAYERS[key].walk.map((w) => layer(key, "walk", w))] : [];
    return [...plain, ...cut, ...layers].map((u) => ({ file: u.slice(u.lastIndexOf("/") + 1) }));
  });
}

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
const master = (key: string) =>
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
const cutout = (key: string) =>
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
const plate = (key: string, part: "land" | "walk") =>
  once(`${key}-${part}.png`, async () => {
    const base = await master(key);
    const how = ALL_VIEWS[key].land;
    if (!base || !how) return null;
    const { data, info } = await sharp(base).raw().toBuffer({ resolveWithObject: true });
    const { land, walkers } = cutLand({ data, w: info.width, h: info.height, ch: info.channels as 3 }, how);
    const file = (p: Plate) => sharp(Buffer.from(p.data.buffer), { raw: { width: p.w, height: p.h, channels: 4 } }).png({ compressionLevel: 1 }).toBuffer();
    return file(part === "land" ? land : walkers);
  });

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const m = /^(.+?)(-cut|-land|-walk)?-(\d+)\.webp$/.exec(file);
  const key = m?.[1] ?? "";
  const width = Number(m?.[3]);
  if (!m || !ALL_VIEWS[key]) return new Response("Not found", { status: 404 });
  const made = await (m[2] === "-cut" ? cutout(key) : m[2] ? plate(key, m[2] === "-land" ? "land" : "walk") : master(key));
  const headers = { "Content-Type": "image/webp", "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" };
  if (!made) {
    // The originals can't be reached from here (a local build): a plain ground in the picture's place, so the build goes on.
    const plain = await sharp({ create: { width: 60, height: 80, channels: 4, background: m[2] ? "#00000000" : "#cfcac1" } }).webp().toBuffer();
    return new Response(new Uint8Array(plain), { headers });
  }
  const scene = ALL_VIEWS[key].ground === "scene";
  const out = await sharp(made)
    .resize({ width, withoutEnlargement: true, kernel: "lanczos3" })
    .webp(m[2] ? { quality: 84, alphaQuality: 92, effort: 4 } : { quality: scene ? (width > 2000 ? 78 : 80) : 84, effort: 4 })
    .toBuffer();
  return new Response(new Uint8Array(out), { headers });
}
