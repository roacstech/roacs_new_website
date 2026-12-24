import { Metadata } from "next";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateItemListSchema,
} from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";
import { getPublishedCaseStudies } from "@/lib/content/caseStudies";
import { CaseStudiesExperience } from "@/components/projects/CaseStudiesExperience";

export const dynamic = "force-dynamic";

export const metadata: Metadata = constructMetadata({
  title: "Case Studies — Delivered Enterprise Systems",
  description:
    "Explore verified client case studies across modular housing, global trade, industrial safety, healthcare, and enterprise platforms.",
  path: "/case-studies",
});

export default async function CaseStudiesPage() {
  const studies = await getPublishedCaseStudies();
  const jsonLd = [
    generateItemListSchema({
      name: "Roacs Client Case Studies",
      items: studies.map((s) => ({
        name: s.title,
        path: `/case-studies/${s.slug}`,
      })),
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ]),
  ];

  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <JsonLd data={jsonLd} />
      <CaseStudiesExperience studies={studies} />
    </main>
  );
}
