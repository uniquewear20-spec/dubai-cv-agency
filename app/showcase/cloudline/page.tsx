import type { Metadata } from "next";
import CloudlineHome from "@/components/showcase/cloudline/Home";
import { IMG } from "@/lib/showcase/cloudline";
import { clText, clWide } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./cl.css";

export const metadata: Metadata = {
  title: "CLOUDLINE, a concept website by Zenith Dubai",
  description: "Five fictional villas on a ridge of Jebel Jais, above the clouds: choose a plot on the ridge, open the rooms on the plans, and request a viewing. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/cloudline/icon.svg" },
  openGraph: { title: "CLOUDLINE, a concept website by Zenith Dubai", description: "Five houses above the weather. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${clWide.variable} ${clText.variable}`}>
      <CloudlineHome />
    </div>
  );
}
