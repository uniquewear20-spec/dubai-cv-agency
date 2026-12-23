import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/showcase/lantern-capital/ServicePage";
import { SERVICE_PAGES } from "@/lib/showcase/lantern-capital-services";
import { lcDisplay, lcText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../lc.css";

type P = { params: Promise<{ service: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SERVICE_PAGES.map((x) => ({ service: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { service } = await params;
  const x = SERVICE_PAGES.find((i) => String(i.id) === service);
  return { title: `${x ? x.name : "Page"}, LANTERN CAPITAL, a concept website by Zenith Dubai`, description: x?.line, robots: { index: false, follow: true }, icons: { icon: "/showcase/lantern-capital/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { service } = await params;
  if (!SERVICE_PAGES.some((i) => String(i.id) === service)) notFound();
  return (
    <div className={`${lcDisplay.variable} ${lcText.variable}`}>
      <ServicePage key={service} id={service as (typeof SERVICE_PAGES)[number]["id"]} />
    </div>
  );
}
