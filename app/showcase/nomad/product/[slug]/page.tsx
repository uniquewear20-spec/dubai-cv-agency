import type { Metadata } from "next";
import { Suspense } from "react";
import ProductPage from "@/components/showcase/nomad/ProductPage";
import { PRODUCTS, bySlug } from "@/lib/showcase/nomad";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? { title: p.name, description: `${p.line} A concept product from NOMAD, a fictional label by Zenith Dubai.` } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <Suspense>
      <ProductPage slug={slug} />
    </Suspense>
  );
}
