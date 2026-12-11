import type { Metadata } from "next";
import AlignHome from "@/components/showcase/align/Home";
import { IMG } from "@/lib/showcase/align";
import { alDisplay, alText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./al.css";

export const metadata: Metadata = {
  title: "ALIGN, a concept website by Zenith Dubai",
  description: "A fictional physiotherapy and sports rehab clinic in Al Quoz: a pain finder that suggests the right first appointment and shows free times, treatments, the clinic and prices. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/align/icon.svg" },
  openGraph: { title: "ALIGN, a concept website by Zenith Dubai", description: "Back to what you do. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${alDisplay.variable} ${alText.variable}`}>
      <AlignHome />
    </div>
  );
}
