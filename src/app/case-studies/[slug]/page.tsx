import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ANONYMOUS_CASE_STUDIES, getAnonymousCaseStudy } from "@/data/caseStudiesMeta";
import { constructMetadata } from "@/lib/metadata";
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
    return constructMetadata({ title: "Case Study Not Found | Roacs Corporation", path: "/case-studies" });
  }
  return constructMetadata({
    title: `${study.title} | Case Studies — Roacs Corporation`,
    description: study.description,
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

  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <CaseStudyDetailView study={study} prevStudy={prevStudy} nextStudy={nextStudy} />
    </main>
  );
}
