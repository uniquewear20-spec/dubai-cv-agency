import type { Metadata } from "next";
import { CollectionPage } from "@/components/showcase/nomad/Collections";

export const metadata: Metadata = { title: "Women", description: "NOMAD's women's collection: the cropped hoodie, the wide cargo and every unisex piece. A concept by Zenith Dubai." };

export default function Page() {
  return <CollectionPage id="women" />;
}
