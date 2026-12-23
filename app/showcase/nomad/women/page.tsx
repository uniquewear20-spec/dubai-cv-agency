import type { Metadata } from "next";
import { Suspense } from "react";
import Shop from "@/components/showcase/nomad/Shop";

export const metadata: Metadata = { title: "Women", description: "NOMAD for women: the cropped hoodie, the wide cargo and every unisex piece. A concept store by Zenith Dubai." };

export default function Page() {
  return (
    <Suspense>
      <Shop
        preset={{ title: "Women", line: "Every piece she can wear, the unisex ones included.", wearer: "women", picture: "campaign-crest", focus: "50% 26%" }}
      />
    </Suspense>
  );
}
