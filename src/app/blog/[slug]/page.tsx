import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Space_Grotesk, Inter } from "next/font/google";
import { blogPostsData, getBlogBySlug } from "@/data/blogs";
import { constructMetadata } from "@/lib/metadata";
import { BlogArticleView } from "@/components/blog/BlogArticleView";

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
    return constructMetadata({ title: "Blog Not Found | Roacs Corporation", path: "/blog" });
  }
  return constructMetadata({
    title: `${post.title} | Roacs Engineering Blog`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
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

  return (
    <main
      className={`${display.variable} ${body.variable}`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <BlogArticleView post={post} prevPost={prevPost} nextPost={nextPost} />
    </main>
  );
}
