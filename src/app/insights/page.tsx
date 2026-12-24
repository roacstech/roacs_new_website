import { Metadata } from "next";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateItemListSchema,
} from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";
import { getPublishedInsights } from "@/lib/content/insights";
import { InsightsBroadsheet } from "@/components/insights/InsightsBroadsheet";

export const dynamic = "force-dynamic";

export const metadata: Metadata = constructMetadata({
  title: "Engineering Insights & Executive Research",
  description:
    "Executive briefings and engineering viewpoints on distributed systems, cloud economics, security, and enterprise AI.",
  path: "/insights",
});

export default async function InsightsPage() {
  const items = await getPublishedInsights();
  const jsonLd = [
    generateItemListSchema({
      name: "Roacs Engineering Insights",
      items: items.map((i) => ({
        name: i.title,
        path: `/insights/${i.slug}`,
      })),
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Insights", path: "/insights" },
    ]),
  ];

  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <JsonLd data={jsonLd} />
      <InsightsBroadsheet items={items} />
    </main>
  );
}
