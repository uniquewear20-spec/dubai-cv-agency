import CareerPage from "@/components/site/pages/career";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/cv/", "CV writing and design", "Your CV rewritten from your real experience for the job you want: ATS-friendly, or in an executive design. First draft within 48 hours of your brief.");

export default function Page() {
  return <CareerPage path="/cv/" />;
}
