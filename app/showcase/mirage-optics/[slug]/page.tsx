import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/showcase/mirage-optics/ProductPage";
import { FRAMES } from "@/lib/showcase/mirage-optics";
import { moDisplay, moText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../mo.css";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => FRAMES.map((x) => ({ slug: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const x = FRAMES.find((i) => String(i.id) === slug);
  return { title: `${x ? x.name : "Page"}, MIRAGE OPTICS, a concept website by Zenith Dubai`, description: x?.line, robots: { index: false, follow: true }, icons: { icon: "/showcase/mirage-optics/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  if (!FRAMES.some((i) => String(i.id) === slug)) notFound();
  return (
    <div className={`${moDisplay.variable} ${moText.variable}`}>
      <ProductPage key={slug} id={slug} />
    </div>
  );
}
