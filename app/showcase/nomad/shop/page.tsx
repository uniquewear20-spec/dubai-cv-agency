import type { Metadata } from "next";
import { Suspense } from "react";
import Shop from "@/components/showcase/nomad/Shop";

export const metadata: Metadata = { title: "Shop", description: "Twenty-six NOMAD pieces, from the cold at first light to the wind after dark: shells, fleece, knits, trousers, caps, shoes and bags. A concept store by Zenith Dubai." };

export default function Page() {
  return (
    <Suspense>
      <Shop />
    </Suspense>
  );
}
