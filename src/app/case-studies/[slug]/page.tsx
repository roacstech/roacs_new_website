import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedCaseStudyBySlug } from "@/lib/content/caseStudies";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateArticleSchema,
  generateBreadcrumbSchema,
} from "@/lib/metadata";
import { CaseStudyDetailView } from "@/components/projects/CaseStudyDetailView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { study } = await getPublishedCaseStudyBySlug(slug);
  if (!study) {
    return constructMetadata({ title: "Case Study Not Found", path: "/case-studies", noIndex: true });
  }
  return constructMetadata({
    title: `${study.title} | Case Studies`,
    description: study.description,
    image: study.image,
    path: `/case-studies/${study.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { study, prevStudy, nextStudy } = await getPublishedCaseStudyBySlug(slug);
  if (!study || !prevStudy || !nextStudy) notFound();

  const jsonLd = [
    generateArticleSchema({
      type: "Article",
      headline: study.title,
      description: study.description,
      path: `/case-studies/${study.slug}`,
      image: study.image,
      dateModified: study.updatedAtIso,
      articleSection: study.industry,
      keywords: study.tags,
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
      { name: study.title, path: `/case-studies/${study.slug}` },
    ]),
  ];

  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <JsonLd data={jsonLd} />
      <CaseStudyDetailView study={study} prevStudy={prevStudy} nextStudy={nextStudy} />
    </main>
  );
}
