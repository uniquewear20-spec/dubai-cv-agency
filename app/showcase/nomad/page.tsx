import type { Metadata } from "next";
import NomadHome from "@/components/showcase/nomad/Home";

export const metadata: Metadata = {
  title: { absolute: "NOMAD, a concept website by Zenith Dubai" },
  description: "More than clothing, it’s a mindset. NOMAD is a fictional performance-luxury label from the desert, designed and built as a concept by Zenith Dubai.",
};

export default function Page() {
  return <NomadHome />;
}
