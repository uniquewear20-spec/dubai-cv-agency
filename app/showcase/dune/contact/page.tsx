import type { Metadata } from "next";
import { Contact } from "@/components/showcase/dune/Pages";

export const metadata: Metadata = { title: "Contact", description: "Write to DUNE. Messages from this concept reach Zenith Dubai." };

export default function Page() {
  return <Contact />;
}
