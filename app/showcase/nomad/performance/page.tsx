import type { Metadata } from "next";
import { CollectionPage } from "@/components/showcase/nomad/Collections";

export const metadata: Metadata = { title: "Performance", description: "NOMAD performance: grid fleece, stretch shells, ripstop and the Dune Runner. Proposed specifications for a concept brand by Zenith Dubai." };

export default function Page() {
  return <CollectionPage id="performance" />;
}
