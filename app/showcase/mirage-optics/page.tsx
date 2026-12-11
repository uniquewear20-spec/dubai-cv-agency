import type { Metadata } from "next";
import MirageHome from "@/components/showcase/mirage-optics/Home";
import { IMG } from "@/lib/showcase/mirage-optics";
import { moDisplay, moText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./mo.css";

export const metadata: Metadata = {
  title: "MIRAGE OPTICS, a concept website by Zenith Dubai",
  description: "A fictional eyewear house making sunglasses for desert light: try the lenses on, find your frame, build your glasses in the lens studio and book an eye test. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/mirage-optics/icon.svg" },
  openGraph: { title: "MIRAGE OPTICS, a concept website by Zenith Dubai", description: "Sunglasses for desert light. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${moDisplay.variable} ${moText.variable}`}>
      <MirageHome />
    </div>
  );
}
