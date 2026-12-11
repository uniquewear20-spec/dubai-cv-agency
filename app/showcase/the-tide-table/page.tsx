import type { Metadata } from "next";
import TideTableHome from "@/components/showcase/the-tide-table/Home";
import { IMG } from "@/lib/showcase/the-tide-table";
import { ttDisplay, ttText } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./tt.css";

export const metadata: Metadata = {
  title: "The Tide Table, a concept website by Zenith Dubai",
  description: "A fictional seafood restaurant at the end of a pier in Umm Suqeim: reserve a whole fish from the day's catch, read the menu, and book a table timed to the real sunset. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/the-tide-table/icon.svg" },
  openGraph: { title: "The Tide Table, a concept website by Zenith Dubai", description: "Dinner at the end of the pier. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${ttDisplay.variable} ${ttText.variable}`}>
      <TideTableHome />
    </div>
  );
}
