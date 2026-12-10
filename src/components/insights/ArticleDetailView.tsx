"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { InsightItem } from "@/data/insights";
import { ReadingProgress } from "./ReadingProgress";
import { RecentPostsSidebar } from "./RecentPostsSidebar";
import { getArticleDetails } from "./articleContent";
import "./ArticleDetailView.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

interface ArticleDetailViewProps {
  item: InsightItem;
  recentPosts: InsightItem[];
  categories: { name: string; count: number }[];
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const initials = (name?: string) =>
  (name || "Roacs")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

export function ArticleDetailView({ item, recentPosts, categories }: ArticleDetailViewProps) {
  const details = getArticleDetails(item.slug);
  const [quoteCopied, setQuoteCopied] = useState(false);

  /* Next article: the one after this in the list, wrapping round; never this article */
  const nextPost = (() => {
    const n = recentPosts.length;
    const idx = recentPosts.findIndex((p) => p.slug === item.slug);
    if (idx < 0) return recentPosts[0];
    for (let k = 1; k < n; k++) {
      const candidate = recentPosts[(idx + k) % n];
      if (candidate.slug !== item.slug) return candidate;
    }
    return undefined;
  })();

  /* Place the takeaway after the second section (or last, if there are fewer) */
  const takeawayAfter = Math.min(1, details.sections.length - 1);

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(`“${details.takeawayText}” — ${item.title}, Roacs Insights\n${window.location.href.split("#")[0]}`);
      setQuoteCopied(true);
      window.setTimeout(() => setQuoteCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div className={`ad ${display.variable} ${body.variable}`}>
      <ReadingProgress />

      {/* ---------- HEADER ---------- */}
      <header className="ad-head">
        <div className="ad-wrap">
          <nav className="ad-crumb" aria-label="Breadcrumb">
            <Link href="/insights" className="ad-back">
              <ArrowLeft size={15} aria-hidden />
              Insights
            </Link>
            <span aria-hidden>/</span>
            <Link href={`/insights#topic-${slugify(item.category)}`}>{item.category}</Link>
          </nav>

          <div className="ad-head-grid">
            <div>
              <p className="ad-kicker">
                <span aria-hidden />
                {item.category}
              </p>
              <h1 className="ad-title">{item.title}</h1>
              <p className="ad-dek">{item.excerpt}</p>
            </div>

            <div className="ad-meta">
              <div className="ad-meta-author">
                <span className="ad-avatar" aria-hidden>
                  {initials(item.author)}
                </span>
                <div>
                  <p className="ad-meta-name">{item.author}</p>
                  {item.authorRole && <p className="ad-meta-role">{item.authorRole}</p>}
                </div>
              </div>
              <dl className="ad-meta-facts">
                <div>
                  <dt>Published</dt>
                  <dd>{item.publishedDate}</dd>
                </div>
                {item.readTime && (
                  <div>
                    <dt>Reading time</dt>
                    <dd>{item.readTime}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- HERO IMAGE ---------- */}
      <figure className="ad-hero">
        <div className="ad-wrap">
          <div className="ad-hero-media">
            <Image
              src={item.heroImage || details.detailImage}
              alt=""
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="ad-img"
            />
          </div>
        </div>
      </figure>

      {/* ---------- BODY ---------- */}
      <section className="ad-body">
        <div className="ad-wrap ad-grid">
          <main className="ad-main">
            <div data-article-body className="ad-article">
              {/* Executive summary */}
              <aside className="ad-summary" aria-labelledby="ad-summary-title">
                <p id="ad-summary-title" className="ad-summary-title">
                  Executive summary
                </p>
                <ol>
                  {details.bullets.map((b, i) => (
                    <li key={i}>
                      <span className="ad-summary-n" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ol>
              </aside>

              {/* Sections */}
              {details.sections.map((section, sIdx) => (
                <Fragment key={section.title}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className={sIdx === 0 && pIdx === 0 ? "ad-dropcap" : undefined}>
                      {p}
                    </p>
                  ))}

                  {/* Supporting image after the first section */}
                  {sIdx === 0 && (
                    <figure className="ad-figure">
                      <div className="ad-figure-media">
                        <Image src={details.detailImage} alt="" fill sizes="(max-width: 1024px) 100vw, 760px" className="ad-img" />
                      </div>
                      <figcaption>{details.imageCaption}</figcaption>
                    </figure>
                  )}

                  {/* Key takeaway */}
                  {sIdx === takeawayAfter && (
                    <blockquote className="ad-quote">
                      <p className="ad-quote-label">{details.takeawayTitle}</p>
                      <p className="ad-quote-text">{details.takeawayText}</p>
                      <button type="button" className="ad-quote-copy" onClick={copyQuote}>
                        {quoteCopied ? <Check size={15} aria-hidden /> : null}
                        {quoteCopied ? "Quote copied" : "Copy this quote"}
                      </button>
                    </blockquote>
                  )}
                </Fragment>
              ))}
            </div>

            {/* Tags */}
            {item.tags && item.tags.length > 0 && (
              <div className="ad-tags">
                <span className="ad-tags-label">Topics</span>
                <ul>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Author */}
            <div className="ad-author">
              <span className="ad-avatar is-lg" aria-hidden>
                {initials(item.author)}
              </span>
              <div>
                <p className="ad-author-kicker">Written by</p>
                <p className="ad-author-name">{item.author}</p>
                {item.authorRole && <p className="ad-author-role">{item.authorRole}</p>}
                <p className="ad-author-bio">
                  Specializing in custom software architecture, distributed systems, enterprise full-stack engineering,
                  and cloud platforms.
                </p>
              </div>
            </div>

            {/* Up next */}
            {nextPost && (
              <article className="ad-next">
                <div className="ad-next-media">
                  <Image src={nextPost.image || "/images/blog/blog-1.jpg"} alt="" fill sizes="(max-width: 700px) 100vw, 280px" className="ad-img" />
                </div>
                <div className="ad-next-body">
                  <p className="ad-next-label">Up next</p>
                  <p className="ad-next-cat">{nextPost.category}</p>
                  <h2 className="ad-next-title">
                    <Link href={`/insights/${nextPost.slug}`} className="ad-stretch">
                      {nextPost.title}
                    </Link>
                  </h2>
                  <span className="ad-next-link">
                    Read next <ArrowRight size={16} aria-hidden />
                  </span>
                </div>
              </article>
            )}

            {/* Architectural review CTA */}
            <section className="ad-cta" aria-labelledby="ad-cta-title">
              <div className="ad-cta-bg" aria-hidden />
              <div className="ad-cta-inner">
                <p className="ad-kicker is-dark">
                  <span aria-hidden />
                  Architectural review
                </p>
                <h2 id="ad-cta-title" className="ad-cta-title">
                  Need an architectural review for your software?
                </h2>
                <p className="ad-cta-text">
                  Improve your system&apos;s scalability, performance, and maintainability with a review from our senior
                  architects.
                </p>
                <div className="ad-cta-actions">
                  <Link href="/contact" className="ad-btn ad-btn-primary">
                    Consult our architects <ArrowRight size={18} aria-hidden />
                  </Link>
                  <Link href="/services" className="ad-btn ad-btn-ghost">
                    Explore services <ArrowUpRight size={18} aria-hidden />
                  </Link>
                </div>
              </div>
            </section>
          </main>

          <div className="ad-side">
            <RecentPostsSidebar
              recentPosts={recentPosts}
              categories={categories}
              currentSlug={item.slug}
              shareTitle={item.title}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default ArticleDetailView;