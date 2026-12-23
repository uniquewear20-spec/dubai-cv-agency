import type { Metadata } from "next";
import Home from "@/components/showcase/nomad/Home";
import { glimpse } from "@/lib/showcase/nomad/make";

export const metadata: Metadata = {
  title: { absolute: "NOMAD, a concept website by Zenith Dubai" },
  description: "Clothes for one whole day in the desert: twenty-six pieces, from the cold at first light to the wind after dark. NOMAD is a fictional label, designed and built as a concept by Zenith Dubai.",
};

export default async function Page() {
  return <Home wide={await glimpse("desert-crest")} tall={await glimpse("desert-crest-tall")} />;
}
