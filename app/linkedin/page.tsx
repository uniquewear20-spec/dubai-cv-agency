import CareerPage from "@/components/site/pages/career";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/linkedin/", "LinkedIn optimisation", "Your LinkedIn headline, About section and experience rewritten with the words recruiters search for. Makeover or full transformation with personal branding.");

export default function Page() {
  return <CareerPage path="/linkedin/" />;
}
