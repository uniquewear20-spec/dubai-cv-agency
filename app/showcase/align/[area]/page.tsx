import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JointPage from "@/components/showcase/align/JointPage";
import { JOINTS } from "@/lib/showcase/align-joints";
import { alDisplay, alText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../al.css";

type P = { params: Promise<{ area: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => JOINTS.map((x) => ({ area: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { area } = await params;
  const x = JOINTS.find((i) => String(i.id) === area);
  return { title: `${x ? x.name : "Page"}, ALIGN, a concept website by Zenith Dubai`, description: x?.line, robots: { index: false, follow: true }, icons: { icon: "/showcase/align/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { area } = await params;
  if (!JOINTS.some((i) => String(i.id) === area)) notFound();
  return (
    <div className={`${alDisplay.variable} ${alText.variable}`}>
      <JointPage key={area} id={area} />
    </div>
  );
}
