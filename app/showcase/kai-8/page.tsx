import type { Metadata } from "next";
import Kai8Home from "@/components/showcase/kai-8/Home";
import { IMG } from "@/lib/showcase/kai-8";
import { k8Display, k8Text } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./k8.css";

export const metadata: Metadata = {
  title: "KAI 8, a concept website by Zenith Dubai",
  description: "A fictional eight-seat omakase counter in a side lane of DIFC: the sequence course by course, a tea pairing, and a seat you choose on a plan of the counter. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/kai-8/icon.svg" },
  openGraph: { title: "KAI 8, a concept website by Zenith Dubai", description: "Eight seats. One counter. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${k8Display.variable} ${k8Text.variable}`}>
      <Kai8Home />
    </div>
  );
}
