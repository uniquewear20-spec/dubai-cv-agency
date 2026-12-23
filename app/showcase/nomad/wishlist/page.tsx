import type { Metadata } from "next";
import { Saved } from "@/components/showcase/nomad/Pages";

export const metadata: Metadata = { title: "Saved", description: "The NOMAD pieces you saved, kept in this browser." };

export default function Page() {
  return <Saved />;
}
