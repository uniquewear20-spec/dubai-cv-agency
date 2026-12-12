import type { Metadata } from "next";
import { CollectionPage } from "@/components/showcase/nomad/Collections";

export const metadata: Metadata = { title: "Accessories", description: "NOMAD caps, knits, bags, scarf, gloves, socks and belt. A concept by Zenith Dubai." };

export default function Page() {
  return <CollectionPage id="accessories" />;
}
