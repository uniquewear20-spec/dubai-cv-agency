import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VillaPage from "@/components/showcase/cloudline/VillaPage";
import { PLOTS } from "@/lib/showcase/cloudline";
import { clText, clWide } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../cl.css";

type P = { params: Promise<{ villa: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PLOTS.map((x) => ({ villa: String(x.id.toLowerCase()) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { villa } = await params;
  const x = PLOTS.find((i) => String(i.id.toLowerCase()) === villa);
  return { title: `${x ? x.name : "Page"}, CLOUDLINE, a concept website by Zenith Dubai`, description: x?.note, robots: { index: false, follow: true }, icons: { icon: "/showcase/cloudline/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { villa } = await params;
  if (!PLOTS.some((i) => String(i.id.toLowerCase()) === villa)) notFound();
  return (
    <div className={`${clWide.variable} ${clText.variable}`}>
      <VillaPage key={villa} id={villa} />
    </div>
  );
}
