import type { Metadata } from "next";
import SeasonPage from "@/components/showcase/kai-8/SeasonPage";
import { k8Display, k8Text } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../k8.css";

export const metadata: Metadata = {
  title: "The season at KAI 8, a concept website by Zenith Dubai",
  description: "Which fish KAI 8 serves in each month, and the evening they make. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/kai-8/icon.svg" },
};

export default function Page() {
  return (
    <div className={`${k8Display.variable} ${k8Text.variable}`}>
      <SeasonPage />
    </div>
  );
}
