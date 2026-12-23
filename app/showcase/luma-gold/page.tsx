import type { Metadata } from "next";
import LumaGoldHome from "@/components/showcase/luma-gold/Home";
import { IMG } from "@/lib/showcase/luma-gold";
import { lgDisplay, lgText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./lg.css";

export const metadata: Metadata = {
  title: "LUMA GOLD, a concept website by Zenith Dubai",
  description: "A fictional jeweller in 22k gold and Gulf pearls: shop the collection, build a ring that is drawn and priced as you choose, and book an appointment in the salon. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/luma-gold/icon.svg" },
  openGraph: { title: "LUMA GOLD, a concept website by Zenith Dubai", description: "Gold, as it should feel. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${lgDisplay.variable} ${lgText.variable}`}>
      <LumaGoldHome />
    </div>
  );
}
