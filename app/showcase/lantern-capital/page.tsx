import type { Metadata } from "next";
import LanternHome from "@/components/showcase/lantern-capital/Home";
import { IMG } from "@/lib/showcase/lantern-capital";
import { lcDisplay, lcText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./lc.css";

export const metadata: Metadata = {
  title: "LANTERN CAPITAL, a concept website by Zenith Dubai",
  description: "A fictional family office in the DIFC: services, how it works, an illustrative risk profile and a meeting request. Not a real firm and not advice. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/lantern-capital/icon.svg" },
  openGraph: { title: "LANTERN CAPITAL, a concept website by Zenith Dubai", description: "For the next generation, and the one after. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${lcDisplay.variable} ${lcText.variable}`}>
      <LanternHome />
    </div>
  );
}
