// app/showcase/page.tsx — the concept websites now live on their own landing page; this address leads there.
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function Page() {
  redirect("/websites/");
}
