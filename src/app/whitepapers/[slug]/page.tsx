import { Metadata } from "next";
import { notFound } from "next/navigation";
import { whitepapersData, getWhitepaperBySlug } from "@/data/whitepapers";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateArticleSchema,
  generateBreadcrumbSchema,
} from "@/lib/metadata";
import { WhitepaperReader } from "@/components/whitepapers/WhitepaperReader";

export function generateStaticParams() {
  return whitepapersData.map((wp) => ({ slug: wp.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const paper = getWhitepaperBySlug(slug);
  if (!paper) {
    return constructMetadata({ title: "Whitepaper Not Found | Roacs Corporation", path: "/whitepapers" });
  }
  return constructMetadata({
    title: `${paper.title} | Whitepapers — Roacs Corporation`,
    description: paper.abstract,
    path: `/whitepapers/${paper.slug}`,
  });
}

export default async function WhitepaperDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = whitepapersData.findIndex((wp) => wp.slug === slug);
  if (index === -1) notFound();

  const paper = whitepapersData[index];
  const nextPaper = whitepapersData[(index + 1) % whitepapersData.length];

  const jsonLd = [
    generateArticleSchema({
      type: "TechArticle",
      headline: paper.title,
      description: paper.abstract,
      path: `/whitepapers/${paper.slug}`,
      articleSection: paper.category,
      keywords: [paper.category, paper.edition, "Whitepaper", "Roacs Corporation"],
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Whitepapers", path: "/whitepapers" },
      { name: paper.title, path: `/whitepapers/${paper.slug}` },
    ]),
  ];

  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <JsonLd data={jsonLd} />
      <WhitepaperReader paper={paper} nextPaper={nextPaper} />
    </main>
  );
}
