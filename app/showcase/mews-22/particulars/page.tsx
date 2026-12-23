import type { Metadata } from "next";
import ParticularsPage from "@/components/showcase/mews-22/ParticularsPage";
import { mwDisplay, mwText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../mw.css";

export const metadata: Metadata = {
  title: "The particulars of Mews 22, a concept website by Zenith Dubai",
  description: "The sale particulars of a fictional mews house in Mayfair, on a card that unfolds. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/mews-22/icon.svg" },
};

export default function Page() {
  return (
    <div className={`${mwDisplay.variable} ${mwText.variable}`}>
      <ParticularsPage />
    </div>
  );
}
