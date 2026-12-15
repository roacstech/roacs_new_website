import { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { constructMetadata } from "@/lib/metadata";
import { InsightsBroadsheet } from "@/components/insights/InsightsBroadsheet";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = constructMetadata({
  title: "Insights & Research | Roacs Corporation",
  description:
    "Executive briefings and engineering viewpoints on distributed systems, cloud economics, security, and enterprise AI.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <main
      className={`${display.variable} ${body.variable}`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <InsightsBroadsheet />
    </main>
  );
}
