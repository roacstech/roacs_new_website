import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Space_Grotesk, Inter } from "next/font/google";
import { whitepapersData, getWhitepaperBySlug } from "@/data/whitepapers";
import { constructMetadata } from "@/lib/metadata";
import { WhitepaperReader } from "@/components/whitepapers/WhitepaperReader";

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

  return (
    <main
      className={`${display.variable} ${body.variable}`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <WhitepaperReader paper={paper} nextPaper={nextPaper} />
    </main>
  );
}
