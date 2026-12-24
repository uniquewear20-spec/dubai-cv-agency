// app/page.tsx — the homepage.
import type { Metadata } from "next";
import HomePage from "@/components/site/pages/HomePage";
import { ICONS } from "@/lib/offer/meta";

export const metadata: Metadata = { icons: ICONS };

export default function Page() {
  return <HomePage />;
}
