import type { Metadata } from "next";
import { Suspense } from "react";
import Shop from "@/components/showcase/dune/Shop";

export const metadata: Metadata = { title: "Shop", description: "Hoodies, tees, polos, a technical shell, cargo pants and accessories from DUNE, a fictional desert label. A concept store by Zenith Dubai." };

export default function Page() {
  return (
    <Suspense>
      <Shop />
    </Suspense>
  );
}
