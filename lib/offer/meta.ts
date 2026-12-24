// lib/offer/meta.ts — a page's title, description and share card, written once (server components only).
import type { Metadata } from "next";

/** The logo as a small icon. The full-size file is 860 KB, too much for a browser tab. */
export const ICONS: NonNullable<Metadata["icons"]> = {
  icon: [{ url: "/images/icon-48.png", sizes: "48x48", type: "image/png" }, { url: "/images/icon-192.png", sizes: "192x192", type: "image/png" }],
  apple: "/images/icon-180.png",
};

export const pageMeta = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  icons: ICONS,
  openGraph: { title: `${title} — Zenith Dubai CV`, description, url: path, images: [{ url: "/images/og-zenith.png", width: 1200, height: 630, alt: "Zenith Dubai CV" }] },
});
