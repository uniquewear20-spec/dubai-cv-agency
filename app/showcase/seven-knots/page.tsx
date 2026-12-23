import type { Metadata } from "next";
import SevenKnotsHome from "@/components/showcase/seven-knots/Home";
import { IMG } from "@/lib/showcase/seven-knots";
import { skDisplay, skText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./sk.css";

export const metadata: Metadata = {
  title: "SEVEN KNOTS, a concept website by Zenith Dubai",
  description: "A fictional yacht charter in the islands off Abu Dhabi: two yachts, a day planner that plots your stops on a chart and prices the charter, and overnight trips. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/seven-knots/icon.svg" },
  openGraph: { title: "SEVEN KNOTS, a concept website by Zenith Dubai", description: "The islands, at seven knots. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${skDisplay.variable} ${skText.variable}`}>
      <SevenKnotsHome />
    </div>
  );
}
