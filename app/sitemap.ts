// app/sitemap.ts — the public pages of the site.
import type { MetadataRoute } from "next";
import { PACKAGES } from "@/lib/packages";
import { SITE_URL } from "@/lib/site";

const NEW = new Date("2026-12-24");
const PAGES: [path: string, often: "weekly" | "monthly" | "yearly", priority: number][] = [
  ["/", "weekly", 1],
  ["/pricing/", "weekly", 0.9], ...PACKAGES.map((p): [string, "weekly", number] => [`/pricing/${p.slug}/`, "weekly", 0.8]),
  ["/career/", "monthly", 0.8], ["/cv/", "monthly", 0.9], ["/linkedin/", "monthly", 0.8], ["/cover-letters/", "monthly", 0.7], ["/branding/", "monthly", 0.7], ["/coaching/", "monthly", 0.7], ["/cv-examples/", "monthly", 0.8],
  ["/portfolios/", "weekly", 0.9], ["/websites/", "weekly", 0.9],
  ["/ai-tools/", "monthly", 0.8], ["/x-ray/", "monthly", 0.9], ["/agent/", "weekly", 0.8],
  ["/about/", "monthly", 0.7], ["/faq/", "monthly", 0.7], ["/contact/", "monthly", 0.7],
  ["/privacy/", "yearly", 0.3], ["/terms/", "yearly", 0.3], ["/refund/", "yearly", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, changeFrequency, priority]) => ({ url: `${SITE_URL}${path}`, lastModified: NEW, changeFrequency, priority }));
}
