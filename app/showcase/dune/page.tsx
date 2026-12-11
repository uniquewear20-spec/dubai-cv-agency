import type { Metadata } from "next";
import DuneHome from "@/components/showcase/dune/Home";

export const metadata: Metadata = {
  title: { absolute: "DUNE, a concept website by Zenith Dubai" },
  description: "More than clothing, it’s a mindset. DUNE is a fictional performance-luxury label from the desert, designed and built as a concept by Zenith Dubai.",
};

export default function Page() {
  return <DuneHome />;
}
