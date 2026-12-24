import MorePage from "@/components/site/pages/more";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/cv-examples/", "CV examples", "Forty-two example CVs in ATS-friendly and executive designs, by industry and language. The people in them are fictional.");

export default function Page() {
  return <MorePage path="/cv-examples/" />;
}
