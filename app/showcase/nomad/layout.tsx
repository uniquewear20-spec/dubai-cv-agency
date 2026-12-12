import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NomadShell } from "@/components/showcase/nomad/Chrome";
import { duDisplay, duSans, duSerif } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./nomad.css";

export const metadata: Metadata = {
  title: { default: "NOMAD, a concept website by Zenith Dubai", template: "%s | NOMAD, a concept by Zenith Dubai" },
  description: "NOMAD is a fictional performance-luxury label from the desert: heavyweight hoodies, tees, polos, a technical shell and travel pieces. A concept e-commerce website by Zenith Dubai; nothing here is for sale.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/nomad/icon.png", apple: "/showcase/nomad/apple-icon.png" },
};

export default function NomadLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${duDisplay.variable} ${duSerif.variable} ${duSans.variable}`}>
      <NomadShell>{children}</NomadShell>
    </div>
  );
}
