import type { Metadata } from "next";
import { Craft } from "@/components/showcase/nomad/Pages";

export const metadata: Metadata = { title: "The mark and materials", description: "How the camel is made into every NOMAD piece: stitched, transferred, pressed or woven. Hold a lamp over the cloth. A concept by Zenith Dubai." };

export default function Page() {
  return <Craft />;
}
