import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { insightsData } from "@/data/insights";
import { constructMetadata } from "@/lib/metadata";
import { InsightsExplorer, type InsightItem } from "@/components/insights/InsightsExplorer";
import { InsightsCta } from "@/components/insights/InsightsCta";
import "./insights.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = constructMetadata({
  title: "Engineering Insights & Articles | Roacs Corporation",
  description:
    "Read technical articles and architecture perspectives from Roacs Corporation on modern web frameworks, cloud DevOps, and enterprise AI orchestration.",
  path: "/insights",
});

const FALLBACK_IMG = "/images/blog/blog-1.jpg";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* Normalise the data once, on the server */
const items: InsightItem[] = insightsData.map((item) => ({
  id: String(item.id),
  slug: item.slug,
  title: item.title,
  excerpt: item.excerpt,
  image: item.image || FALLBACK_IMG,
  category: item.category,
  date: item.publishedDate,
  tags: item.tags && item.tags.length > 0 ? item.tags : [item.category],
}));

const topics = Array.from(new Set(items.map((i) => i.category)));


export default function InsightsPage() {
  const [lead, ...rest] = items;
  const secondary = rest.slice(0, 2);

  return (
    <div className={`in ${display.variable} ${body.variable}`}>
      {/* MASTHEAD */}
      <header className="in-mast">
        <div className="in-wrap">
          <nav className="in-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">Insights</span>
          </nav>

          <div className="in-mast-grid">
            <div>
              <p className="in-kicker">
                <span aria-hidden />
                Roacs Insights
              </p>
              <h1 className="in-h1">Technical viewpoints on building software that scales.</h1>
              <p className="in-lead">
                Perspectives from our engineers on distributed architecture, database migrations, developer velocity,
                and pragmatic enterprise AI.
              </p>
            </div>

            <aside className="in-mast-side" aria-label="Browse by topic">
              <dl className="in-stats">
                <div>
                  <dt>Articles</dt>
                  <dd>{items.length}</dd>
                </div>
                <div>
                  <dt>Topics</dt>
                  <dd>{topics.length}</dd>
                </div>
              </dl>
              <p className="in-side-label">Browse by topic</p>
              <ul className="in-topic-links">
                {topics.map((t) => (
                  <li key={t}>
                    <a href={`#topic-${slugify(t)}`}>
                      {t}
                      <ArrowRight size={15} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </header>

      {/* FEATURED */}
      {lead && (
        <section className="in-featured" aria-labelledby="in-featured-title">
          <div className="in-wrap">
            <div className="in-sec-head">
              <h2 id="in-featured-title" className="in-sec-title">
                Featured
              </h2>
            </div>

            <div className={`in-feat-grid${secondary.length === 0 ? " is-single" : ""}`}>
              <article className="in-lead-story">
                <div className="in-media in-media-lead">
                  <Image
                    src={lead.image}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 960px) 100vw, 60vw"
                    className="in-img"
                  />
                </div>
                <div className="in-lead-body">
                  <p className="in-eyebrow">{lead.category}</p>
                  <h3 className="in-lead-title">
                    <Link href={`/insights/${lead.slug}`} className="in-stretch">
                      {lead.title}
                    </Link>
                  </h3>
                  <p className="in-lead-excerpt">{lead.excerpt}</p>
                  <div className="in-meta">
                    <span>{lead.date}</span>
                    <span className="in-readlink">
                      Read article <ArrowUpRight size={16} aria-hidden />
                    </span>
                  </div>
                </div>
              </article>

              {secondary.length > 0 && (
                <div className="in-secondary">
                  {secondary.map((s) => (
                    <article key={s.id} className="in-sec-story">
                      <div className="in-media in-media-sec">
                        <Image src={s.image} alt="" fill sizes="(max-width: 960px) 100vw, 30vw" className="in-img" />
                      </div>
                      <div>
                        <p className="in-eyebrow">{s.category}</p>
                        <h3 className="in-sec-story-title">
                          <Link href={`/insights/${s.slug}`} className="in-stretch">
                            {s.title}
                          </Link>
                        </h3>
                        <p className="in-date">{s.date}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ALL ARTICLES: search, topic filter, grid/list view */}
      <InsightsExplorer items={items} topics={topics} />

      {/* CLOSING CTA */}
      <InsightsCta />
    </div>
  );
}