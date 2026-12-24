import { notFound } from "next/navigation";
import { getPublishedInsightBySlug } from "@/lib/content/insights";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateArticleSchema,
  generateBreadcrumbSchema,
} from "@/lib/metadata";
import { ArticleDetailView } from "@/components/insights/ArticleDetailView";

export const dynamic = "force-dynamic";

interface InsightDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const { item } = await getPublishedInsightBySlug(slug);
  if (!item) return {};

  return constructMetadata({
    title: `${item.title} | Engineering Insights`,
    description: item.excerpt,
    image: item.image,
    path: `/insights/${item.slug}`,
    type: "article",
  });
}

export default async function InsightDetailPage({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const { item, recentPosts, categories } = await getPublishedInsightBySlug(slug);

  if (!item) {
    notFound();
  }

  const jsonLd = [
    generateArticleSchema({
      type: "TechArticle",
      headline: item.title,
      description: item.excerpt,
      path: `/insights/${item.slug}`,
      image: item.image,
      datePublished: item.publishedDate,
      dateModified: item.updatedAtIso,
      authorName: item.author,
      authorRole: item.authorRole,
      keywords: item.tags,
      articleSection: item.category,
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Insights", path: "/insights" },
      { name: item.title, path: `/insights/${item.slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ArticleDetailView
        item={item}
        recentPosts={recentPosts}
        categories={categories}
      />
    </>
  );
}
