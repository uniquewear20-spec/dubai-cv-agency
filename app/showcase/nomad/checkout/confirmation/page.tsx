import type { Metadata } from "next";
import { Suspense } from "react";
import { Confirmation } from "@/components/showcase/nomad/Pages";

export const metadata: Metadata = { title: "Demo order", robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <Confirmation />
    </Suspense>
  );
}
