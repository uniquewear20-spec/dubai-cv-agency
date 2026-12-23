import type { Metadata } from "next";
import PrivatePage from "@/components/showcase/mawqid/PrivatePage";
import { mqArDisplay, mqDisplay, mqMono, mqText } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../mq.css";

export const metadata: Metadata = {
  title: "The whole counter at MAWQID, a concept website by Zenith Dubai",
  description: "Lay out a private evening for up to fourteen around the fire. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/mawqid/icon.svg" },
};

export default function Page() {
  return (
    <div className={`${mqDisplay.variable} ${mqText.variable} ${mqArDisplay.variable} ${mqMono.variable}`}>
      <PrivatePage />
    </div>
  );
}
