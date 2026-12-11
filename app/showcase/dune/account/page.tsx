import type { Metadata } from "next";
import { Account } from "@/components/showcase/dune/Pages";

export const metadata: Metadata = { title: "Account", description: "Your DUNE account: a demonstration in this concept store." };

export default function Page() {
  return <Account />;
}
