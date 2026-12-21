import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ANONYMOUS_CASE_STUDIES, getAnonymousCaseStudy } from "@/data/caseStudiesMeta";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateArticleSchema,
  generateBreadcrumbSchema,
} from "@/lib/metadata";
import { CaseStudyDetailView } from "@/components/projects/CaseStudyDetailView";

export function generateStaticParams() {
  return ANONYMOUS_CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getAnonymousCaseStudy(slug);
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
  const index = ANONYMOUS_CASE_STUDIES.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();

  const study = ANONYMOUS_CASE_STUDIES[index];
  const prevStudy =
    ANONYMOUS_CASE_STUDIES[(index - 1 + ANONYMOUS_CASE_STUDIES.length) % ANONYMOUS_CASE_STUDIES.length];
  const nextStudy = ANONYMOUS_CASE_STUDIES[(index + 1) % ANONYMOUS_CASE_STUDIES.length];

  const jsonLd = [
    generateArticleSchema({
      type: "Article",
      headline: study.title,
      description: study.description,
      path: `/case-studies/${study.slug}`,
      image: study.image,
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
