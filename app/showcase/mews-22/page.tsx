import type { Metadata } from "next";
import Mews22Home from "@/components/showcase/mews-22/Home";
import { IMG } from "@/lib/showcase/mews-22";
import { mwDisplay, mwText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./mw.css";

export const metadata: Metadata = {
  title: "Mews 22, a concept website by Zenith Dubai",
  description: "A fictional mews house for sale in Mayfair: open each room from a drawing of the front of the house, test an offer on a real stamp duty calculator, and book a viewing. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/mews-22/icon.svg" },
  openGraph: { title: "Mews 22, a concept website by Zenith Dubai", description: "A house behind the wisteria. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${mwDisplay.variable} ${mwText.variable}`}>
      <Mews22Home />
    </div>
  );
}
