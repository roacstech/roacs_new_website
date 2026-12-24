import { Metadata } from "next";
import { Bona_Nova } from "next/font/google";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateItemListSchema,
} from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";
import { getPublishedBlogs } from "@/lib/content/blogs";
import { BlogHeroSlider } from "@/components/blog/BlogHeroSlider";
import { BlogBentoMagazine } from "@/components/blog/BlogBentoMagazine";

export const dynamic = "force-dynamic";

const bonaNova = Bona_Nova({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-bona-nova",
  display: "swap",
});

export const metadata: Metadata = constructMetadata({
  title: "Engineering Blog — Architecture & AI",
  description:
    "Practical engineering guides, architecture notes, and developer perspectives from the Roacs Corporation engineering team.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPublishedBlogs();
  // Hero slider shows only the latest 5 published blogs
  const latestFive = posts.slice(0, 5);
  const jsonLd = [
    generateItemListSchema({
      name: "Roacs Engineering Blog",
      items: posts.slice(0, 20).map((p) => ({
        name: p.title,
        path: `/blog/${p.slug}`,
      })),
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ]),
  ];

  return (
    <main
      className={bonaNova.variable}
      style={
        {
          fontFamily: "var(--font-bona-nova), serif",
          "--font-display": "var(--font-bona-nova)",
          "--font-body": "var(--font-bona-nova)",
        } as React.CSSProperties
      }
    >
      <JsonLd data={jsonLd} />
      <BlogHeroSlider posts={latestFive} />
      <BlogBentoMagazine posts={posts} />
    </main>
  );
}
