// app/pricing/[slug]/page.tsx — a page for each package: /pricing/career-automation/ and the three others.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PackagePage from "@/components/site/pages/PackagePage";
import { pageMeta } from "@/lib/offer/meta";
import { PACKAGES, packageBySlug } from "@/lib/packages";

export const dynamicParams = false;
export const generateStaticParams = () => PACKAGES.map(p => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = packageBySlug((await params).slug);
  return p ? pageMeta(`/pricing/${p.slug}/`, p.name.en, p.line.en) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!packageBySlug(slug)) notFound();
  return <PackagePage slug={slug} />;
}
