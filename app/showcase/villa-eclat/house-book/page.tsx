import type { Metadata } from "next";
import HouseBook from "@/components/showcase/villa-eclat/HouseBook";
import { veDeco, veSans, veSerif } from "../fonts";
import "@/components/showcase/kit/kit.css";
import "../ve.css";

export const metadata: Metadata = {
  title: "The house book of Villa Éclat, a concept website by Zenith Dubai",
  description: "Every room of a fictional beachfront villa: its levels, its light and its areas. A concept by Zenith Dubai.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/villa-eclat/icon.svg" },
};

export default function Page() {
  return (
    <div className={`${veDeco.variable} ${veSerif.variable} ${veSans.variable}`}>
      <HouseBook />
    </div>
  );
}
