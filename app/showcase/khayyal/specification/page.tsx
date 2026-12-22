import type { Metadata } from "next";
import SpecPage from "@/components/showcase/khayyal/SpecPage";
import { khArabic, khDisplay, khText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../kh.css";

export const metadata: Metadata = {
  title: "The specification of KHAYYAL, a concept website by Zenith Dubai",
  description: "The figures of an invented grand tourer, read as road signs on a night drive. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/khayyal/icon.svg" },
};

export default function Page() {
  return (
    <div className={`${khDisplay.variable} ${khText.variable} ${khArabic.variable}`}>
      <SpecPage />
    </div>
  );
}
