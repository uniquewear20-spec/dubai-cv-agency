// app/showcase/ophrys/media/[...file]/route.ts — the pictures of Ophrys. There are several hundred files, too heavy for this
// repository, so they wait online in one archive (sites/ophrys/src/data/media-source.json). They are unpacked once, at
// build time, and served from this domain after that. If the archive can't be reached, the smaller copies in
// sites/ophrys/spare are used, so a build never fails and no picture is ever missing.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { unzipSync } from "fflate";
import shots from "@/sites/ophrys/src/data/media.json";
import source from "@/sites/ophrys/src/data/media-source.json";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Every file the pages ask for: each picture as AVIF at several widths, and one WebP for older browsers. */
export function generateStaticParams() {
  return Object.entries(shots as Record<string, { s: number[] }>).flatMap(([id, { s }]) =>
    [...s.map((w) => `${id}-${w}.avif`), `${id}-${s[Math.min(1, s.length - 1)]}.webp`].map((f) => ({ file: f.split("/") })),
  );
}

let unpacked: Promise<Record<string, Uint8Array>> | undefined;
async function unpack() {
  const files: Record<string, Uint8Array> = {};
  for (const { url } of source.archives as { url: string }[]) {
    for (let i = 1; i <= 4; i++) {
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout(120_000), cache: "no-store" });
        if (r.ok) { Object.assign(files, unzipSync(new Uint8Array(await r.arrayBuffer()))); break; }
      } catch { /* try again */ }
      await new Promise((done) => setTimeout(done, 500 * i));
    }
  }
  if (!Object.keys(files).length) console.warn("Ophrys: the picture archive could not be reached, using the spare copies");
  return files;
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string[] }> }) {
  const name = (await params).file.join("/");
  unpacked ??= unpack();
  const found = (await unpacked)[`media/${name}`];
  if (found) return new Response(new Uint8Array(found), { headers: { "Content-Type": name.endsWith(".webp") ? "image/webp" : "image/avif" } });
  const spare = await readFile(path.join(process.cwd(), "sites", "ophrys", "spare", name.replace(/-\d+\.\w+$/, ".webp"))).catch(() => null);
  return spare ? new Response(new Uint8Array(spare), { headers: { "Content-Type": "image/webp" } }) : new Response("Not found", { status: 404 });
}
