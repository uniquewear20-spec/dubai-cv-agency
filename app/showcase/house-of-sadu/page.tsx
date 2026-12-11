import type { Metadata } from "next";
import SaduHome from "@/components/showcase/house-of-sadu/Home";
import { IMG } from "@/lib/showcase/house-of-sadu";
import { hsDisplay, hsText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./hs.css";

export const metadata: Metadata = {
  title: "House of Sadu, a concept website by Zenith Dubai",
  description: "A fictional abaya house: shop the collection, choose a fit and a length, keep a bag, apply an offer and pick delivery, find your length with the size guide and book a fitting. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/house-of-sadu/icon.svg" },
  openGraph: { title: "House of Sadu, a concept website by Zenith Dubai", description: "Woven at the hem. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${hsDisplay.variable} ${hsText.variable}`}>
      <SaduHome />
    </div>
  );
}
