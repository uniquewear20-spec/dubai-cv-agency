import MorePage from "@/components/site/pages/more";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/contact/", "Contact", "Ask a question or for a recommendation, by form, WhatsApp or email, in English, French or Arabic.");

export default function Page() {
  return <MorePage path="/contact/" />;
}
