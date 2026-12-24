import MorePage from "@/components/site/pages/more";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/ai-tools/", "AI career tools", "A free CV X-Ray, a free job search that ranks listings against your CV, and AI applications and interview practice with a package.");

export default function Page() {
  return <MorePage path="/ai-tools/" />;
}
