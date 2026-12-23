import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectPage from "@/components/showcase/zill/ProjectPage";
import { PROJECTS } from "@/lib/showcase/zill";
import { zlArabic, zlLatin } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../zl.css";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((x) => ({ slug: String(x.slug) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const x = PROJECTS.find((i) => String(i.slug) === slug);
  return { title: `${x ? x.name.en : "Page"}, ZILL, a concept website by Zenith Dubai`, description: x?.body.en, robots: { index: false, follow: true }, icons: { icon: "/showcase/zill/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  if (!PROJECTS.some((i) => String(i.slug) === slug)) notFound();
  return (
    <div className={`${zlLatin.variable} ${zlArabic.variable}`}>
      <ProjectPage key={slug} slug={slug} />
    </div>
  );
}
