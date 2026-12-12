import type { Metadata } from "next";
import { CollectionPage } from "@/components/showcase/nomad/Collections";

export const metadata: Metadata = { title: "Unisex", description: "The NOMAD pieces cut for everyone, from XS to XXL. A concept by Zenith Dubai." };

export default function Page() {
  return <CollectionPage id="unisex" />;
}
