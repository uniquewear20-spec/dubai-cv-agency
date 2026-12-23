import type { Metadata } from "next";
import MenuPage from "@/components/showcase/the-tide-table/MenuPage";
import { ttDisplay, ttText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../tt.css";

export const metadata: Metadata = {
  title: "The menu at The Tide Table, a concept website by Zenith Dubai",
  description: "Every dish at The Tide Table, with a table you can lay before you book. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/the-tide-table/icon.svg" },
};

export default function Page() {
  return (
    <div className={`${ttDisplay.variable} ${ttText.variable}`}>
      <MenuPage />
    </div>
  );
}
