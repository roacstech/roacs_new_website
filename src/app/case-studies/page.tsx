import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { CaseStudiesExperience } from "@/components/projects/CaseStudiesExperience";

export const metadata: Metadata = constructMetadata({
  title: "Case Studies | Roacs Corporation",
  description:
    "Explore verified client case studies across modular housing, global trade, industrial safety, healthcare, and enterprise platforms.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <CaseStudiesExperience />
    </main>
  );
}
