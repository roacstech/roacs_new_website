import { Metadata } from "next";
import { Bona_Nova } from "next/font/google";
import { constructMetadata } from "@/lib/metadata";
import { BlogHeroSlider } from "@/components/blog/BlogHeroSlider";
import { BlogBentoMagazine } from "@/components/blog/BlogBentoMagazine";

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

export default function BlogPage() {
  return (
    <main
      className={bonaNova.variable}
      style={{
        fontFamily: "var(--font-bona-nova), serif",
        "--font-display": "var(--font-bona-nova)",
        "--font-body": "var(--font-bona-nova)",
      } as React.CSSProperties}
    >
      <BlogHeroSlider />
      <BlogBentoMagazine />
    </main>
  );
}
