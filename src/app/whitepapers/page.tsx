import { Metadata } from "next";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateItemListSchema,
} from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";
import { getPublishedWhitepapers } from "@/lib/content/whitepapers";
import { WhitepapersLibrary } from "@/components/whitepapers/WhitepapersLibrary";

export const dynamic = "force-dynamic";

export const metadata: Metadata = constructMetadata({
  title: "Whitepapers & Technical Blueprints",
  description:
    "In-depth architecture whitepapers, security standards, and modernization playbooks for CTOs, architects, and enterprise delivery teams.",
  path: "/whitepapers",
});

export default async function WhitepapersPage() {
  const papers = await getPublishedWhitepapers();
  const jsonLd = [
    generateItemListSchema({
      name: "Roacs Technical Whitepapers",
      items: papers.map((w) => ({
        name: w.title,
        path: `/whitepapers/${w.slug}`,
      })),
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Whitepapers", path: "/whitepapers" },
    ]),
  ];

  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <JsonLd data={jsonLd} />
      <WhitepapersLibrary papers={papers} />
    </main>
  );
}
