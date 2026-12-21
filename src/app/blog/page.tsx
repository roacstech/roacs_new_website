import { Metadata } from "next";
import { Bona_Nova } from "next/font/google";
import { constructMetadata } from "@/lib/metadata";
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
  title: "Engineering Blog | Roacs Corporation",
  description:
    "Practical engineering guides, architecture notes, and developer perspectives from the Roacs Corporation engineering team.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPublishedBlogs();
  // Hero slider shows only the latest 5 published blogs
  const latestFive = posts.slice(0, 5);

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
      <BlogHeroSlider posts={latestFive} />
      <BlogBentoMagazine posts={posts} />
    </main>
  );
}
