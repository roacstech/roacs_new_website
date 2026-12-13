import { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { ArrowRight } from "lucide-react";
import { insightsData } from "@/data/insights";
import { constructMetadata } from "@/lib/metadata";
import { InsightsExplorer, type InsightItem } from "@/components/insights/InsightsExplorer";
import { InsightsCta } from "@/components/insights/InsightsCta";
import "../insights/insights.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = constructMetadata({
  title: "Engineering Blog | Roacs Corporation",
  description:
    "Practical engineering guides, architecture notes, and developer perspectives from the Roacs Corporation engineering team.",
  path: "/blog",
});

const FALLBACK_IMG = "/images/blog/insight-2-hd.jpg";

const blogItems: InsightItem[] = insightsData
  .filter((item) => item.kind === "blog" || item.category === "Full Stack Engineering")
  .map((item) => ({
    id: String(item.id),
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    image: item.image || FALLBACK_IMG,
    category: item.category,
    date: item.publishedDate,
    tags: item.tags && item.tags.length > 0 ? item.tags : [item.category],
  }));

export default function BlogPage() {
  return (
    <div className={`in-page ${display.variable} ${body.variable}`}>
      <section className="in-hero" style={{ paddingBottom: "2.5rem" }}>
        <div className="in-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <p className="in-kicker">Engineering Blog</p>
              <h1 className="in-h1" style={{ marginBottom: "0.75rem" }}>
                Practical guides from our engineers.
              </h1>
              <p className="in-lead">
                Hands-on architecture notes, framework comparisons, and lessons learned building production software.
              </p>
            </div>
            <Link
              href="/insights"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.7rem 1.35rem",
                border: "1px solid #101D35",
                color: "#101D35",
                fontSize: "0.88rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <span>View Strategic Insights</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="in-sec">
        <div className="in-container">
          <InsightsExplorer
            items={blogItems}
            topics={Array.from(new Set(blogItems.map((i) => i.category)))}
          />
        </div>
      </section>

      <InsightsCta />
    </div>
  );
}
