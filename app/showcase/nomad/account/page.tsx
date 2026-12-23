import type { Metadata } from "next";
import { Account } from "@/components/showcase/nomad/Pages";

export const metadata: Metadata = { title: "Account", description: "Your NOMAD account: a demonstration in this concept store." };

export default function Page() {
  return <Account />;
}
