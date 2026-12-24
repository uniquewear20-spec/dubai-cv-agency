import MorePage from "@/components/site/pages/more";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/faq/", "Questions and answers", "CVs, LinkedIn, packages, the AI job agent, websites, payment, delivery, refunds and privacy, answered plainly.");

export default function Page() {
  return <MorePage path="/faq/" />;
}
