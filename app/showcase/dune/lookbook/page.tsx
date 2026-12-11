import type { Metadata } from "next";
import { Lookbook } from "@/components/showcase/dune/Pages";

export const metadata: Metadata = { title: "Lookbook", description: "Six DUNE looks walking a dune ridge like a caravan, with every piece they wear. A concept by Zenith Dubai." };

export default function Page() {
  return <Lookbook />;
}
