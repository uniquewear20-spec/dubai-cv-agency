import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TreatmentPage from "@/components/showcase/mabsam/TreatmentPage";
import { TREATMENTS } from "@/lib/showcase/mabsam";
import { mbAr, mbHead, mbText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../mb.css";

type P = { params: Promise<{ treatment: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => TREATMENTS.map((x) => ({ treatment: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { treatment } = await params;
  const x = TREATMENTS.find((i) => String(i.id) === treatment);
  return { title: `${x ? x.name.en : "Page"}, MABSAM, a concept website by Zenith Dubai`, description: x?.what.en, robots: { index: false, follow: true }, icons: { icon: "/showcase/mabsam/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { treatment } = await params;
  if (!TREATMENTS.some((i) => String(i.id) === treatment)) notFound();
  return (
    <div className={`${mbHead.variable} ${mbText.variable} ${mbAr.variable}`}>
      <TreatmentPage key={treatment} id={treatment} />
    </div>
  );
}
