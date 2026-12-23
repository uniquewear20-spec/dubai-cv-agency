import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/showcase/house-of-sadu/ProductPage";
import { PRODUCTS } from "@/lib/showcase/house-of-sadu";
import { hsDisplay, hsText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../hs.css";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((x) => ({ slug: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const x = PRODUCTS.find((i) => String(i.id) === slug);
  return { title: `${x ? x.name : "Page"}, House of Sadu, a concept website by Zenith Dubai`, description: x?.line, robots: { index: false, follow: true }, icons: { icon: "/showcase/house-of-sadu/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  if (!PRODUCTS.some((i) => String(i.id) === slug)) notFound();
  return (
    <div className={`${hsDisplay.variable} ${hsText.variable}`}>
      <ProductPage key={slug} id={slug} />
    </div>
  );
}
