import { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPostsData, getBlogBySlug } from "@/data/blogs";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateArticleSchema,
  generateBreadcrumbSchema,
} from "@/lib/metadata";
import { BlogArticleView } from "@/components/blog/BlogArticleView";

export function generateStaticParams() {
  return blogPostsData.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return constructMetadata({ title: "Blog Not Found", path: "/blog", noIndex: true });
  }
  return constructMetadata({
    title: `${post.title} | Engineering Blog`,
    description: post.excerpt,
    image: post.image,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    keywords: post.tags,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = blogPostsData.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const post = blogPostsData[index];
  const prevPost = blogPostsData[(index - 1 + blogPostsData.length) % blogPostsData.length];
  const nextPost = blogPostsData[(index + 1) % blogPostsData.length];

  const jsonLd = [
    generateArticleSchema({
      type: "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      path: `/blog/${post.slug}`,
      image: post.image,
      datePublished: post.date,
      authorName: post.author,
      authorRole: post.authorRole,
      keywords: post.tags,
      articleSection: post.category,
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ];

  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <JsonLd data={jsonLd} />
      <BlogArticleView post={post} prevPost={prevPost} nextPost={nextPost} />
    </main>
  );
}
