import type { Metadata } from "next";
import { Checkout } from "@/components/showcase/nomad/Pages";

export const metadata: Metadata = { title: "Demo checkout", description: "A demonstration checkout: no payment is taken and no order is sent." };

export default function Page() {
  return <Checkout />;
}
