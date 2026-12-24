import CareerPage from "@/components/site/pages/career";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/cover-letters/", "Cover letters", "One cover letter written for one job, from your experience and what the employer asks for, matched to your CV.");

export default function Page() {
  return <CareerPage path="/cover-letters/" />;
}
