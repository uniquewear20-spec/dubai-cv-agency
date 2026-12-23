import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/showcase/salon-hala/ServicePage";
import { SERVICES, type ServiceId } from "@/lib/showcase/salon-hala";
import { shDisplay, shText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../sh.css";

type P = { params: Promise<{ service: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((x) => ({ service: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { service } = await params;
  const x = SERVICES.find((i) => String(i.id) === service);
  return { title: `${x ? x.name : "Page"}, SALON HALA, a concept website by Zenith Dubai`, description: x?.line, robots: { index: false, follow: true }, icons: { icon: "/showcase/salon-hala/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { service } = await params;
  if (!SERVICES.some((i) => String(i.id) === service)) notFound();
  return (
    <div className={`${shDisplay.variable} ${shText.variable}`}>
      <ServicePage key={service} id={service as ServiceId} />
    </div>
  );
}
