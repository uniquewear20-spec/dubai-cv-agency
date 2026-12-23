import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Product from "@/components/showcase/nomad/Product";
import { PIECES, bySlug } from "@/lib/showcase/nomad/pieces";

export const dynamicParams = false;
/** Pieces that have left the range: old links lead to the shop. */
const GONE = ["sahel-jogger", "ridge-short", "sabkha-short", "reg-pant", "mirage-tee", "liwa-longsleeve", "grip-gloves", "trail-socks", "webbing-belt", "mesa-cap"];
export function generateStaticParams() {
  return [...PIECES.map((p) => p.slug), ...GONE].map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? { title: p.name, description: `${p.line} A concept product from NOMAD, a fictional label by Zenith Dubai.` } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) redirect("/showcase/nomad/shop/");
  return <Product key={p.slug} p={p} />;
}
