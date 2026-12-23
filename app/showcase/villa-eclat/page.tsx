import type { Metadata } from "next";
import VillaEclat from "@/components/showcase/villa-eclat/Home";
import { IMG } from "@/lib/showcase/villa-eclat";
import { veDeco, veSans, veSerif } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./ve.css";

export const metadata: Metadata = {
  title: "Villa Éclat, a concept website by Zenith Dubai",
  description: "A fictional beachfront villa on the Dubai coast, opened by a drone film that flies around the house and through it room by room, then the residence, its design, availability and services. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/villa-eclat/icon.svg" },
  openGraph: { title: "Villa Éclat, a concept website by Zenith Dubai", description: "A fictional beachfront villa on the Dubai coast. A concept website by Zenith Dubai.", images: IMG.day ? [{ url: IMG.day }] : undefined },
};

export default function Page() {
  return (
    <div className={`${veDeco.variable} ${veSerif.variable} ${veSans.variable}`}>
      <VillaEclat />
    </div>
  );
}
