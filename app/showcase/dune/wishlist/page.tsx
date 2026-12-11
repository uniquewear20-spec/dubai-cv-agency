import type { Metadata } from "next";
import { Wishlist } from "@/components/showcase/dune/Pages";

export const metadata: Metadata = { title: "Wishlist", description: "The DUNE pieces you saved, kept in this browser." };

export default function Page() {
  return <Wishlist />;
}
