import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { InsightsBroadsheet } from "@/components/insights/InsightsBroadsheet";

export const metadata: Metadata = constructMetadata({
  title: "Insights & Research | Roacs Corporation",
  description:
    "Executive briefings and engineering viewpoints on distributed systems, cloud economics, security, and enterprise AI.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <InsightsBroadsheet />
    </main>
  );
}
