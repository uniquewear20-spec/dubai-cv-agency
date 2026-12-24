import CareerPage from "@/components/site/pages/career";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/coaching/", "Career coaching", "Career strategy, your career narrative and interview practice: one to one with a specialist, and out loud with the interview coach.");

export default function Page() {
  return <CareerPage path="/coaching/" />;
}
