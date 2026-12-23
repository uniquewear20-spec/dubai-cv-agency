import type { Metadata } from "next";
import { Contact } from "@/components/showcase/nomad/Pages";

export const metadata: Metadata = { title: "Contact", description: "Write to NOMAD. Messages from this concept reach Zenith Dubai." };

export default function Page() {
  return <Contact />;
}
