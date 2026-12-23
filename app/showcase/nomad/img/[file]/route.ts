// NOMAD's pictures, made once while the site is built (lib/showcase/nomad/make.ts) and saved in a few sizes. Visitors get
// finished files from this site; nothing is drawn over a photograph in the browser.
import sharp from "sharp";
import { cutout, master, plate } from "@/lib/showcase/nomad/make";
import { ALL_VIEWS, LAYERS, layer, pic, widthsOf } from "@/lib/showcase/nomad/photos";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ALL_VIEWS).flatMap((key) => {
    const v = ALL_VIEWS[key];
    const plain = v.ground === "green" ? [] : widthsOf(key).map((w) => pic(key, w));
    const cut = v.cut || v.ground === "green" ? widthsOf(key, true).map((w) => pic(key, w, true)) : [];
    const layers = v.land ? [...LAYERS[key].land.map((w) => layer(key, "land", w)), ...LAYERS[key].walk.map((w) => layer(key, "walk", w))] : [];
    return [...plain, ...cut, ...layers].map((u) => ({ file: u.slice(u.lastIndexOf("/") + 1).split("?")[0] }));
  });
}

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
