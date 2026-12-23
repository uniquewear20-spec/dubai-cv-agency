// app/showcase/vivagno/[[...page]]/route.ts — Vivagno, a concept menswear house: 41 pieces in 120 colourways, a shop, a bag
// and a test checkout. The site is made in a project of its own (Astro) and arrives here finished: its pages are in
// sites/vivagno/built, its scripts and fonts in public/showcase/vivagno. See sites/vivagno/README.md to bring in a new version.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";
export const dynamicParams = false;

const BUILT = path.join(process.cwd(), "sites", "vivagno", "built");

export async function generateStaticParams() {
  const files = await readdir(BUILT, { recursive: true });
  return files.filter((f) => path.basename(f) === "index.html").map((f) => ({ page: path.dirname(f).split(path.sep).filter((p) => p !== ".") }));
}

export async function GET(_: Request, { params }: { params: Promise<{ page?: string[] }> }) {
  const { page = [] } = await params;
  const html = await readFile(path.join(BUILT, ...page, "index.html"), "utf8");
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
