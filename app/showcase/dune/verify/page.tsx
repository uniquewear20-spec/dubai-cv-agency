import type { Metadata } from "next";
import Verify from "@/components/showcase/dune/Verify";

export const metadata: Metadata = { title: "Review: originals and recreations", robots: { index: false, follow: false } };

export default function Page() {
  return <Verify />;
}
