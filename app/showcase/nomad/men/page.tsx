import type { Metadata } from "next";
import { CollectionPage } from "@/components/showcase/nomad/Collections";

export const metadata: Metadata = { title: "Men", description: "NOMAD's men's collection: heavy fleece, technical shells, cargo, wool and footwear. A concept by Zenith Dubai." };

export default function Page() {
  return <CollectionPage id="men" />;
}
