import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/showcase/muskana/ProductPage";
import { PRODUCTS } from "@/lib/showcase/muskana";
import { muNaskh, muRuqaa, muSerif, muText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../mu.css";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((x) => ({ slug: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const x = PRODUCTS.find((i) => String(i.id) === slug);
  return { title: `${x ? x.name.en : "Page"}, MUSKANA, a concept website by Zenith Dubai`, description: x ? `${x.name.en}, from MUSKANA.` : undefined, robots: { index: false, follow: true }, icons: { icon: "/showcase/muskana/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  if (!PRODUCTS.some((i) => String(i.id) === slug)) notFound();
  return (
    <div className={`${muSerif.variable} ${muText.variable} ${muRuqaa.variable} ${muNaskh.variable}`}>
      <ProductPage key={slug} id={slug} />
    </div>
  );
}
