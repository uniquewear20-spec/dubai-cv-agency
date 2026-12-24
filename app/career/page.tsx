import CareerPage from "@/components/site/pages/career";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/career/", "Career services", "CV writing and design, LinkedIn, cover letters, personal branding and coaching, one at a time or in a package.");

export default function Page() {
  return <CareerPage path="/career/" />;
}
