import PortfoliosPage from "@/components/portfolios/PortfoliosPage";
import { pageMeta } from "@/lib/offer/meta";

export const metadata = pageMeta("/portfolios/", "Personal portfolio websites", "Thirty-one websites, each designed around one person: chefs, doctors, artists, engineers and executives. Meet them, open them, and ask for yours.");

export default function Page() {
  return <PortfoliosPage />;
}
