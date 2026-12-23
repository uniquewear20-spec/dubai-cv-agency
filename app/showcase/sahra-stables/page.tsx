import type { Metadata } from "next";
import SahraHome from "@/components/showcase/sahra-stables/Home";
import { IMG } from "@/lib/showcase/sahra-stables";
import { ssDisplay, ssText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./ss.css";

export const metadata: Metadata = {
  title: "SAHRA STABLES ESTATE, a concept website by Zenith Dubai",
  description: "A fictional equestrian estate on the desert edge outside Dubai: the estate from the air, a plan of the house, the stables and arena, and a visit planner. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/sahra-stables/icon.svg" },
  openGraph: { title: "SAHRA STABLES ESTATE, a concept website by Zenith Dubai", description: "Where the paddocks meet the dunes. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${ssDisplay.variable} ${ssText.variable}`}>
      <SahraHome />
    </div>
  );
}
