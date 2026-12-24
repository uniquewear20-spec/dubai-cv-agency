import CareerPage from "@/components/site/pages/career";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/branding/", "Executive personal branding", "Your career narrative, your LinkedIn profile and your own website, brought to one clear position.");

export default function Page() {
  return <CareerPage path="/branding/" />;
}
