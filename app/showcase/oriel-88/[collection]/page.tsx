import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CollectionPage from "@/components/showcase/oriel/CollectionPage";
import { COLLECTIONS } from "@/lib/showcase/oriel";
import { orArabic, orSans, orSerif } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../or.css";

type P = { params: Promise<{ collection: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => COLLECTIONS.map((x) => ({ collection: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { collection } = await params;
  const x = COLLECTIONS.find((i) => String(i.id) === collection);
  return { title: `${x ? x.name.en : "Page"}, ORIEL 88, a concept website by Zenith Dubai`, description: x?.note.en, robots: { index: false, follow: true }, icons: { icon: "/showcase/oriel-88/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { collection } = await params;
  if (!COLLECTIONS.some((i) => String(i.id) === collection)) notFound();
  return (
    <div className={`${orSerif.variable} ${orSans.variable} ${orArabic.variable}`}>
      <CollectionPage key={collection} id={collection} />
    </div>
  );
}
