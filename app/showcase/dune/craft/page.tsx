import type { Metadata } from "next";
import { Craft } from "@/components/showcase/dune/Pages";

export const metadata: Metadata = { title: "Craft and heritage", description: "How DUNE's camel emblem is embroidered the same way on every piece, and what each garment is proposed to be made of." };

export default function Page() {
  return <Craft />;
}
