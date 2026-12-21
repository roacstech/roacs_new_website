import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedBlogBySlug } from "@/lib/content/blogs";
import { constructMetadata } from "@/lib/metadata";
import { BlogArticleView } from "@/components/blog/BlogArticleView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await getPublishedBlogBySlug(slug);
  if (!post) {
    return constructMetadata({
      title: "Blog Not Found",
      path: "/blog",
      noIndex: true,
    });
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
  const { post, prevPost, nextPost } = await getPublishedBlogBySlug(slug);
  if (!post || !prevPost || !nextPost) notFound();

  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <BlogArticleView post={post} prevPost={prevPost} nextPost={nextPost} />
    </main>
  );
}
