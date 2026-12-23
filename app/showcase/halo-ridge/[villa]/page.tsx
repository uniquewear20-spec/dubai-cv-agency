import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VillaPage from "@/components/showcase/halo-ridge/VillaPage";
import { RESIDENCES } from "@/lib/showcase/halo-ridge";
import { arabic } from "../../../fonts";
import { hrDisplay, hrText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../hr.css";

type P = { params: Promise<{ villa: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => RESIDENCES.map((x) => ({ villa: x.id }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { villa } = await params;
  const x = RESIDENCES.find((r) => r.id === villa);
  return { title: { absolute: `${x ? x.name.en : "Villa"}, Halo Ridge, a concept website by Zenith Dubai` }, description: x?.note.en, robots: { index: false, follow: true } };
}

export default async function Page({ params }: P) {
  const { villa } = await params;
  if (!RESIDENCES.some((r) => r.id === villa)) notFound();
  return (
    <div className={`${hrDisplay.variable} ${hrText.variable} ${arabic.variable}`}>
      <VillaPage key={villa} id={villa} />
    </div>
  );
}
