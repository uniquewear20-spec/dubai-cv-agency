import type { Metadata } from "next";
import StablesPage from "@/components/showcase/sahra-stables/StablesPage";
import { ssDisplay, ssText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../ss.css";

export const metadata: Metadata = {
  title: "The stables at SAHRA STABLES, a concept website by Zenith Dubai",
  description: "Put your horses in twelve boxes and see what a day with them takes. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/sahra-stables/icon.svg" },
};

export default function Page() {
  return (
    <div className={`${ssDisplay.variable} ${ssText.variable}`}>
      <StablesPage />
    </div>
  );
}
