// app/websites/page.tsx — the landing page for business websites.
import type { Metadata } from "next";
import { ICONS } from "@/lib/offer/meta";
import WebsitesApp from "@/components/websites/WebsitesApp";
import { SITES } from "@/components/websites/sites";
import "./websites.css";

const title = "Websites for your business";
const description = `Step into ${SITES.length} complete concept websites for real estate, hotels, restaurants, shops, clinics and more, then tell us which one you would like for your business.`;

export const metadata: Metadata = {
  icons: ICONS,
  title,
  description,
  alternates: { canonical: "/websites/" },
  openGraph: { title: `${title} — Zenith Dubai CV`, description, url: "/websites/", images: [{ url: "/images/og-zenith.png", width: 1200, height: 630, alt: "Zenith Dubai CV" }] },
};

export default function WebsitesPage() {
  return <WebsitesApp />;
}
