import { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { constructMetadata } from "@/lib/metadata";
import { BlogHeroSlider } from "@/components/blog/BlogHeroSlider";
import { BlogBentoMagazine } from "@/components/blog/BlogBentoMagazine";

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

export const metadata: Metadata = constructMetadata({
  title: "Engineering Blog | Roacs Corporation",
  description:
    "Practical engineering guides, architecture notes, and developer perspectives from the Roacs Corporation engineering team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main
      className={`${display.variable} ${body.variable}`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <BlogHeroSlider />
      <BlogBentoMagazine />
    </main>
  );
}
