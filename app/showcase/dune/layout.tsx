import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DuneShell } from "@/components/showcase/dune/Chrome";
import { duDisplay, duSans, duSerif } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./dune.css";

export const metadata: Metadata = {
  title: { default: "DUNE, a concept website by Zenith Dubai", template: "%s | DUNE, a concept by Zenith Dubai" },
  description: "DUNE is a fictional performance-luxury label from the desert: heavyweight hoodies, tees, polos, a technical shell and travel pieces. A concept e-commerce website by Zenith Dubai; nothing here is for sale.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/dune/icon.png", apple: "/showcase/dune/apple-icon.png" },
};

export default function DuneLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${duDisplay.variable} ${duSerif.variable} ${duSans.variable}`}>
      <DuneShell>{children}</DuneShell>
    </div>
  );
}
