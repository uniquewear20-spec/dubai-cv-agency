// app/showcase/vivagno/images/[...file]/route.ts — Vivagno's photographs, unpacked once at build time and served from this domain.
import files from "@/sites/vivagno/pictures.json";
import { picture } from "@/lib/showcase/vivagno-pictures";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return (files as string[]).map((f) => ({ file: f.split("/") }));
}

/** An empty picture: the page shows the photograph's own tone in its place. Only seen where the archive can't be reached. */
const EMPTY = Buffer.from("UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==", "base64");

export async function GET(_: Request, { params }: { params: Promise<{ file: string[] }> }) {
  const found = await picture((await params).file.join("/"));
  return new Response(new Uint8Array(found ?? EMPTY), { headers: { "Content-Type": "image/webp" } });
}
