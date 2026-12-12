import type { Metadata } from "next";
import { Wishlist } from "@/components/showcase/nomad/Pages";

export const metadata: Metadata = { title: "Wishlist", description: "The NOMAD pieces you saved, kept in this browser." };

export default function Page() {
  return <Wishlist />;
}
