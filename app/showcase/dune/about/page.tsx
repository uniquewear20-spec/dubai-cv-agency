import type { Metadata } from "next";
import { About } from "@/components/showcase/dune/Pages";

export const metadata: Metadata = { title: "About", description: "DUNE makes clothes for people who would rather be outside. A fictional brand and a concept website by Zenith Dubai." };

export default function Page() {
  return <About />;
}
