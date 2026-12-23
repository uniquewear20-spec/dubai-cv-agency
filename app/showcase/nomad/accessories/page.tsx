import type { Metadata } from "next";
import { Suspense } from "react";
import Shop from "@/components/showcase/nomad/Shop";

export const metadata: Metadata = { title: "Caps, beanies and bags", description: "NOMAD caps, beanies, the scarf and five bags. A concept store by Zenith Dubai." };

export default function Page() {
  return (
    <Suspense>
      <Shop
        preset={{ title: "Caps, beanies and bags", line: "What goes on top and what goes on your back.", cats: ["headwear", "bags"], picture: "campaign-fire", focus: "50% 72%" }}
      />
    </Suspense>
  );
}
