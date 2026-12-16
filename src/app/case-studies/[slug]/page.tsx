import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Space_Grotesk, Inter } from "next/font/google";
import { ANONYMOUS_CASE_STUDIES, getAnonymousCaseStudy } from "@/data/caseStudiesMeta";
import { constructMetadata } from "@/lib/metadata";
import { CaseStudyDetailView } from "@/components/projects/CaseStudyDetailView";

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
    <main
      className={`${display.variable} ${body.variable}`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <CaseStudyDetailView study={study} prevStudy={prevStudy} nextStudy={nextStudy} />
    </main>
  );
}
