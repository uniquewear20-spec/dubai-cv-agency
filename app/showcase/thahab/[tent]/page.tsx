import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TentPage from "@/components/showcase/thahab/TentPage";
import { TENTS } from "@/lib/showcase/thahab";
import { thAr, thHead, thLalezar, thText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../th.css";

type P = { params: Promise<{ tent: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => TENTS.map((x) => ({ tent: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { tent } = await params;
  const x = TENTS.find((i) => String(i.id) === tent);
  return { title: `${x ? x.name.en : "Page"}, THAHAB, a concept website by Zenith Dubai`, description: x?.note.en, robots: { index: false, follow: true }, icons: { icon: "/showcase/thahab/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { tent } = await params;
  if (!TENTS.some((i) => String(i.id) === tent)) notFound();
  return (
    <div className={`${thHead.variable} ${thText.variable} ${thLalezar.variable} ${thAr.variable}`}>
      <TentPage key={tent} id={tent} />
    </div>
  );
}
