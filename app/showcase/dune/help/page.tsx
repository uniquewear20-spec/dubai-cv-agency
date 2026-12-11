import type { Metadata } from "next";
import { Help } from "@/components/showcase/dune/Pages";

export const metadata: Metadata = { title: "Help", description: "Delivery, returns, sizing and questions about DUNE, a concept store by Zenith Dubai." };

export default function Page() {
  return <Help />;
}
