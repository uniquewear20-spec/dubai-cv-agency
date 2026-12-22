import type { Metadata } from "next";
import WalkPage from "@/components/showcase/shoreline/WalkPage";
import { shAr, shHead, shText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../sh.css";

export const metadata: Metadata = {
  title: "From the gate to the sea, SHORELINE NO. 9, a concept website by Zenith Dubai",
  description: "Walk a fictional beachfront house from its gate to the water, one step at a time. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/shoreline-9/icon.svg" },
};

export default function Page() {
  return (
    <div className={`${shHead.variable} ${shText.variable} ${shAr.variable}`}>
      <WalkPage />
    </div>
  );
}
