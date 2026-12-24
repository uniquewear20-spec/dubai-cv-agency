// app/agent/page.tsx — the Zenith AI job-application agent.
import type { Metadata } from "next";
import { ICONS } from "@/lib/offer/meta";
import AgentApp from "@/components/agent/AgentApp";
import "./agent.css";
import "./interview.css";
import "../x-ray/xray.css";

export const metadata: Metadata = {
  icons: ICONS,
  title: "AI job agent",
  description:
    "Search public job sources, rank every listing against your CV, prepare tailored applications you approve, and track them to the offer. Your CV stays in your browser.",
  alternates: { canonical: "/agent/" },
};

export default function AgentPage() {
  return <AgentApp />;
}
