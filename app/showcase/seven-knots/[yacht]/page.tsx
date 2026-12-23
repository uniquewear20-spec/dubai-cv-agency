import type { Metadata } from "next";
import { notFound } from "next/navigation";
import YachtPage from "@/components/showcase/seven-knots/YachtPage";
import { YACHTS } from "@/lib/showcase/seven-knots";
import { skDisplay, skText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../sk.css";

type P = { params: Promise<{ yacht: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => YACHTS.map((x) => ({ yacht: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { yacht } = await params;
  const x = YACHTS.find((i) => String(i.id) === yacht);
  return { title: `${x ? x.name : "Page"}, SEVEN KNOTS, a concept website by Zenith Dubai`, description: x?.line, robots: { index: false, follow: true }, icons: { icon: "/showcase/seven-knots/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { yacht } = await params;
  if (!YACHTS.some((i) => String(i.id) === yacht)) notFound();
  return (
    <div className={`${skDisplay.variable} ${skText.variable}`}>
      <YachtPage key={yacht} id={yacht} />
    </div>
  );
}
