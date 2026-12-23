import type { Metadata } from "next";
import { Suspense } from "react";
import Shop from "@/components/showcase/nomad/Shop";

export const metadata: Metadata = { title: "Men", description: "NOMAD for men: heavy fleece, shells, cargo, wool and footwear. A concept store by Zenith Dubai." };

export default function Page() {
  return (
    <Suspense>
      <Shop
        preset={{ title: "Men", line: "Every piece he can wear, the unisex ones included.", wearer: "men", picture: "campaign-storm", focus: "50% 38%" }}
      />
    </Suspense>
  );
}
