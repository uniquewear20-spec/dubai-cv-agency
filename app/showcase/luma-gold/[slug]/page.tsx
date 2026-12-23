import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/showcase/luma-gold/ProductPage";
import { PIECES } from "@/lib/showcase/luma-gold";
import { lgDisplay, lgText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../lg.css";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PIECES.map((x) => ({ slug: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const x = PIECES.find((i) => String(i.id) === slug);
  return { title: `${x ? x.name : "Page"}, LUMA GOLD, a concept website by Zenith Dubai`, description: x?.line, robots: { index: false, follow: true }, icons: { icon: "/showcase/luma-gold/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  if (!PIECES.some((i) => String(i.id) === slug)) notFound();
  return (
    <div className={`${lgDisplay.variable} ${lgText.variable}`}>
      <ProductPage key={slug} id={slug} />
    </div>
  );
}
