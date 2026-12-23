import type { Metadata } from "next";
import { Suspense } from "react";
import Shop from "@/components/showcase/nomad/Shop";

export const metadata: Metadata = { title: "Outdoor", description: "NOMAD outdoors: shells, grid fleece, trail footwear and packs. Proposed specifications for a concept brand. A concept store by Zenith Dubai." };

export default function Page() {
  return (
    <Suspense>
      <Shop
        preset={{ title: "Outdoor", line: "Shells, grid fleece, footwear for loose ground, and packs that close against the sand.", col: "outdoor", picture: "desert-away", focus: "50% 70%" }}
      />
    </Suspense>
  );
}
