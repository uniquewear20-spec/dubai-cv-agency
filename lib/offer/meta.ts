// lib/offer/meta.ts — a page's title, description and share card, written once (server components only).
import type { Metadata } from "next";

export const pageMeta = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} — Zenith Dubai CV`, description, url: path, images: [{ url: "/images/og-zenith.png", width: 1200, height: 630, alt: "Zenith Dubai CV" }] },
});
