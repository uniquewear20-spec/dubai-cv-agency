import type { Metadata } from "next";
import { Suspense } from "react";
import Shop from "@/components/showcase/nomad/Shop";

export const metadata: Metadata = { title: "Unisex", description: "The NOMAD pieces cut for everyone, XS to XXL. A concept store by Zenith Dubai." };

export default function Page() {
  return (
    <Suspense>
      <Shop
        preset={{ title: "Unisex", line: "Cut for everyone, XS to XXL.", wearer: "unisex", picture: "campaign-road", focus: "50% 36%" }}
      />
    </Suspense>
  );
}
