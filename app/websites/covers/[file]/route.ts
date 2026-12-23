// The websites' cover pictures, resized once at build time and served from this domain, so the landing page never
// waits for the image service the originals live on.
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { COVER_WIDTHS, SITES } from "@/components/websites/sites";
import { picture } from "@/lib/showcase/vivagno-pictures";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return SITES.flatMap((c) => COVER_WIDTHS.map((w) => ({ file: `${c.slug}-${w}.webp` })));
}

const VIVAGNO = "/showcase/vivagno/images/";
const originals = new Map<string, Promise<Buffer | null>>();
async function download(url: string): Promise<Buffer | null> {
  if (url.startsWith(VIVAGNO)) return picture(url.slice(VIVAGNO.length)).then((p) => p && Buffer.from(p)); // one of the pictures in Vivagno's archive
  if (url.startsWith("/")) return readFile(path.join(process.cwd(), "public", url)); // a cover that is kept with the site itself
  for (let i = 1; i <= 4; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (r.ok) return Buffer.from(await r.arrayBuffer());
    } catch { /* try again */ }
    await new Promise((done) => setTimeout(done, 400 * i));
  }
  return null;
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const m = /^(.+)-(\d+)\.webp$/.exec(file);
  const site = m && SITES.find((c) => c.slug === m[1]);
  const width = Number(m?.[2]);
  if (!site || !(COVER_WIDTHS as readonly number[]).includes(width)) return new Response("Not found", { status: 404 });
  if (!originals.has(site.image)) originals.set(site.image, download(site.image));
  const source = await originals.get(site.image);
  // If the original cannot be reached during a build, send the browser to it instead of failing the build.
  if (!source) return new Response(null, { status: 307, headers: { Location: site.image } });
  const webp = await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: width > 1000 ? 78 : 74 }).toBuffer();
  return new Response(new Uint8Array(webp), { headers: { "Content-Type": "image/webp" } });
}
