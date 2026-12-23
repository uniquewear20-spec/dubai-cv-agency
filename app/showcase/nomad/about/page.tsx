import type { Metadata } from "next";
import { About } from "@/components/showcase/nomad/Pages";

export const metadata: Metadata = { title: "About", description: "Five climates in one day, and twenty-six pieces for them. NOMAD is a fictional brand and a concept website by Zenith Dubai." };

export default function Page() {
  return <About />;
}
