import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/components/showcase/albora/HomePage";
import { HOMES } from "@/lib/showcase/albora";
import { alArabic, alDisplay, alSans, alScript } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../al.css";

type P = { params: Promise<{ home: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => HOMES.map((x) => ({ home: String(x.code.toLowerCase()) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { home } = await params;
  const x = HOMES.find((i) => String(i.code.toLowerCase()) === home);
  return { title: `${x ? x.code : "Page"}, ALBORA, a concept website by Zenith Dubai`, description: x ? `Residence ${x.code}: ${x.beds} bedrooms, ${x.inside} square metres. A concept website by Zenith Dubai.` : undefined, robots: { index: false, follow: true }, icons: { icon: "/showcase/albora/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { home } = await params;
  if (!HOMES.some((i) => String(i.code.toLowerCase()) === home)) notFound();
  return (
    <div className={`${alDisplay.variable} ${alScript.variable} ${alSans.variable} ${alArabic.variable}`}>
      <HomePage key={home} code={home} />
    </div>
  );
}
