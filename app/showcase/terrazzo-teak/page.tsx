import type { Metadata } from "next";
import TerrazzoTeakHome from "@/components/showcase/terrazzo-teak/Home";
import { IMG } from "@/lib/showcase/terrazzo-teak";
import { tt2Display, tt2Text } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./tt2.css";

export const metadata: Metadata = {
  title: "TERRAZZO & TEAK, a concept website by Zenith Dubai",
  description: "A fictional interior design studio in Dubai: projects, a style quiz that composes a material board, a budget estimate and the project enquiry. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/terrazzo-teak/icon.svg" },
  openGraph: { title: "TERRAZZO & TEAK, a concept website by Zenith Dubai", description: "Rooms that age well. A concept website by Zenith Dubai.", images: [{ url: IMG.hero }] },
};

export default function Page() {
  return (
    <div className={`${tt2Display.variable} ${tt2Text.variable}`}>
      <TerrazzoTeakHome />
    </div>
  );
}
