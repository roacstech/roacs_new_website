import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedWhitepaperBySlug } from "@/lib/content/whitepapers";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateArticleSchema,
  generateBreadcrumbSchema,
} from "@/lib/metadata";
import { WhitepaperReader } from "@/components/whitepapers/WhitepaperReader";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { paper } = await getPublishedWhitepaperBySlug(slug);
  if (!paper) {
    return constructMetadata({
      title: "Whitepaper Not Found",
      path: "/whitepapers",
      noIndex: true,
    });
  }
  return constructMetadata({
    title: `${paper.title} | Whitepapers`,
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
  const { paper, nextPaper } = await getPublishedWhitepaperBySlug(slug);
  if (!paper || !nextPaper) notFound();

  const jsonLd = [
    generateArticleSchema({
      type: "TechArticle",
      headline: paper.title,
      description: paper.abstract,
      path: `/whitepapers/${paper.slug}`,
      dateModified: paper.updatedAtIso,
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
