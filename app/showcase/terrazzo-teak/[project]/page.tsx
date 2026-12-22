import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectPage from "@/components/showcase/terrazzo-teak/ProjectPage";
import { PROJECTS } from "@/lib/showcase/terrazzo-teak";
import { tt2Display, tt2Text } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../tt2.css";

type P = { params: Promise<{ project: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((x) => ({ project: String(x.id) }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { project } = await params;
  const x = PROJECTS.find((i) => String(i.id) === project);
  return { title: `${x ? x.name : "Page"}, TERRAZZO & TEAK, a concept website by Zenith Dubai`, description: x?.line, robots: { index: false, follow: true }, icons: { icon: "/showcase/terrazzo-teak/icon.svg" } };
}

export default async function Page({ params }: P) {
  const { project } = await params;
  if (!PROJECTS.some((i) => String(i.id) === project)) notFound();
  return (
    <div className={`${tt2Display.variable} ${tt2Text.variable}`}>
      <ProjectPage key={project} id={project} />
    </div>
  );
}
