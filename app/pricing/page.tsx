// app/pricing/page.tsx — the packages and single services.
import PricingPage from "@/components/site/pages/PricingPage";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/pricing/", "Packages and prices", "Four career packages built around the Zenith AI job agent: a CV written by a specialist, and an agent that prepares a CV and cover letter for each job you choose. One payment, no subscription.");

export default function Page() {
  return <PricingPage />;
}
