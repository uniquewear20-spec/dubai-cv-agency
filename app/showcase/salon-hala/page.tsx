import type { Metadata } from "next";
import SalonHalaHome from "@/components/showcase/salon-hala/Home";
import { IMG } from "@/lib/showcase/salon-hala";
import { shDisplay, shText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./sh.css";

export const metadata: Metadata = {
  title: "SALON HALA, a concept website by Zenith Dubai",
  description: "A fictional hair salon in Jumeirah: the services and prices, five stylists, and a booking that shows the free times in each diary. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/salon-hala/icon.svg" },
  openGraph: { title: "SALON HALA, a concept website by Zenith Dubai", description: "Hair, given time. A concept website by Zenith Dubai.", images: [{ url: IMG.portrait }] },
};

export default function Page() {
  return (
    <div className={`${shDisplay.variable} ${shText.variable}`}>
      <SalonHalaHome />
    </div>
  );
}
