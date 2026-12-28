"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Check } from "lucide-react";
import type { DbInsightItem } from "@/lib/content/insights";
import { ReadingProgress } from "./ReadingProgress";
import { RecentPostsSidebar } from "./RecentPostsSidebar";
import { getArticleDetails } from "./articleContent";
import { useLanguage } from "@/lib/i18n";
import { INSIGHTS_PAGE_TRANSLATIONS } from "@/lib/translations/insightsPage";
import { INSIGHT_ARTICLES_BODY } from "@/lib/translations/insightArticlesBody";
import "./ArticleDetailView.css";

interface ArticleDetailViewProps {
  item: DbInsightItem;
  recentPosts: DbInsightItem[];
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
  const rootRef = useRef<HTMLDivElement>(null);
  const rawDetails = getArticleDetails(item.slug);
  const [quoteCopied, setQuoteCopied] = useState(false);
  const { locale, isRTL } = useLanguage();
  const t = INSIGHTS_PAGE_TRANSLATIONS[locale];
  const dbLoc = item.translations?.[locale];
  const staticLoc = t.items[item.slug];
  const localizedItem = {
    ...item,
    ...(staticLoc ?? {}),
    ...(locale === "en" && item.translations
      ? {
          title: item.title,
          excerpt: item.excerpt,
          category: item.category,
          readTime: item.readTime,
          publishedDate: item.publishedDate,
          author: item.author,
          authorRole: item.authorRole,
          tags: item.tags,
        }
      : {}),
    ...(dbLoc ?? {}),
  };
  const bodyOverride = locale === "en" ? undefined : INSIGHT_ARTICLES_BODY[item.slug]?.[locale];
  const dbDetails = dbLoc?.details ?? (locale === "en" ? item.translations?.en?.details : undefined);
  const details = dbDetails
    ? {
        ...rawDetails,
        ...(bodyOverride ?? {}),
        ...dbDetails,
        bullets:
          dbDetails.bullets.length > 0
            ? dbDetails.bullets
            : (bodyOverride?.bullets ?? rawDetails.bullets),
        sections:
          dbDetails.sections.length > 0
            ? dbDetails.sections
            : (bodyOverride?.sections ?? rawDetails.sections),
      }
    : bodyOverride
      ? { ...rawDetails, ...bodyOverride }
      : rawDetails;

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
      await navigator.clipboard.writeText(`“${details.takeawayText}” — ${localizedItem.title}, Roacs Insights\n${window.location.href.split("#")[0]}`);
      setQuoteCopied(true);
      window.setTimeout(() => setQuoteCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".ad-kicker", { y: 12, opacity: 0, duration: 0.45 })
        .fromTo(
          ".ad-title .ad-word",
          { yPercent: 115, skewY: 3 },
          { yPercent: 0, skewY: 0, duration: 0.85, stagger: 0.045 },
          "-=0.25"
        )
        .from(".ad-dek", { y: 16, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.55")
        .from(".ad-meta", { y: 14, opacity: 0, duration: 0.55, ease: "power3.out" }, "-=0.45");

      const heroMedia = root.querySelector<HTMLElement>(".ad-hero-media");
      const heroImg = root.querySelector<HTMLImageElement>(".ad-hero-media img");
      if (heroMedia) {
        gsap.fromTo(
          heroMedia,
          { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 1.0,
            ease: "expo.inOut",
          }
        );
      }
      if (heroMedia && heroImg) {
        gsap.fromTo(
          heroImg,
          { yPercent: -6, scale: 1.12 },
          {
            yPercent: 6,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: heroMedia,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }

      gsap.from(".ad-summary li", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ad-summary", start: "top 85%", once: true },
      });

      gsap.utils.toArray<HTMLElement>(".ad-article h2").forEach((h2) => {
        gsap.from(h2, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: h2, start: "top 88%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [item.slug, locale]);

  return (
    <div ref={rootRef} className="ad">
      <ReadingProgress />

      {/* ---------- HEADER ---------- */}
      <header className="ad-head">
        <div className="ad-wrap">
          <nav className="ad-crumb" aria-label="Breadcrumb">
            <Link href="/insights" className="ad-back">
              {isRTL ? <ArrowRight size={15} aria-hidden /> : <ArrowLeft size={15} aria-hidden />}
              {t.detail.backToInsights}
            </Link>
            <span aria-hidden>/</span>
            <Link href={`/insights#topic-${slugify(item.category)}`}>{localizedItem.category}</Link>
          </nav>

          <div className="ad-head-grid">
            <div>
              <p className="ad-kicker">{localizedItem.category}</p>
              <h1 className="ad-title">
                {localizedItem.title.split(" ").map((word, idx) => (
                  <span
                    key={idx}
                    style={{
                      display: "inline-block",
                      overflow: "hidden",
                      verticalAlign: "bottom",
                      marginInlineEnd: "0.26em",
                    }}
                  >
                    <span className="ad-word" style={{ display: "inline-block" }}>
                      {word}
                    </span>
                  </span>
                ))}
              </h1>
              <p className="ad-dek">{localizedItem.excerpt}</p>
            </div>

            <div className="ad-meta">
              <div className="ad-meta-author">
                <span className="ad-avatar" aria-hidden>
                  {initials(localizedItem.author)}
                </span>
                <div>
                  <p className="ad-meta-name">{localizedItem.author}</p>
                  {localizedItem.authorRole && <p className="ad-meta-role">{localizedItem.authorRole}</p>}
                </div>
              </div>
              <dl className="ad-meta-facts">
                <div>
                  <dt>{t.detail.publishedLabel}</dt>
                  <dd>{localizedItem.publishedDate}</dd>
                </div>
                {localizedItem.readTime && (
                  <div>
                    <dt>{t.detail.readingTimeLabel}</dt>
                    <dd>{localizedItem.readTime}</dd>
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
              src={item.heroImage || details.detailImage || "/images/services/web-app-development.jpg"}
              alt={localizedItem.title}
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
              {details.bullets.length > 0 && (
                <aside className="ad-summary" aria-labelledby="ad-summary-title">
                  <p id="ad-summary-title" className="ad-summary-title">
                    {t.detail.executiveSummary}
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
              )}

              {/* Sections */}
              {details.sections.map((section, sIdx) => (
                <Fragment key={`${sIdx}-${section.title}`}>
                  {section.title ? <h2>{section.title}</h2> : null}
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className={sIdx === 0 && pIdx === 0 ? "ad-dropcap" : undefined}>
                      {p}
                    </p>
                  ))}

                  {/* Supporting image after the first section */}
                  {sIdx === 0 && details.detailImage && (
                    <figure className="ad-figure">
                      <div className="ad-figure-media">
                        <Image src={details.detailImage} alt={details.imageCaption || item.title} fill sizes="(max-width: 1024px) 100vw, 760px" className="ad-img" />
                      </div>
                      {details.imageCaption ? <figcaption>{details.imageCaption}</figcaption> : null}
                    </figure>
                  )}

                  {/* Key takeaway */}
                  {sIdx === takeawayAfter && (details.takeawayTitle || details.takeawayText) && (
                    <blockquote className="ad-quote">
                      {details.takeawayTitle ? <p className="ad-quote-label">{details.takeawayTitle}</p> : null}
                      {details.takeawayText ? <p className="ad-quote-text">{details.takeawayText}</p> : null}
                      <button type="button" className="ad-quote-copy" onClick={copyQuote}>
                        {quoteCopied ? <Check size={15} aria-hidden /> : null}
                        {quoteCopied ? t.detail.quoteCopied : t.detail.copyQuote}
                      </button>
                    </blockquote>
                  )}
                </Fragment>
              ))}
            </div>

            {/* Tags */}
            {localizedItem.tags && localizedItem.tags.length > 0 && (
              <div className="ad-tags">
                <span className="ad-tags-label">{t.detail.topicsLabel}</span>
                <ul>
                  {localizedItem.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Author */}
            <div className="ad-author">
              <span className="ad-avatar is-lg" aria-hidden>
                {initials(localizedItem.author)}
              </span>
              <div>
                <p className="ad-author-kicker">{t.detail.writtenBy}</p>
                <p className="ad-author-name">{localizedItem.author}</p>
                {localizedItem.authorRole && <p className="ad-author-role">{localizedItem.authorRole}</p>}
                <p className="ad-author-bio">{t.detail.authorBio}</p>
              </div>
            </div>

            {/* Up next */}
            {nextPost && (() => {
              const nextDbLoc = nextPost.translations?.[locale];
              const nextStaticLoc = t.items[nextPost.slug];
              const locNext = {
                ...(nextStaticLoc ?? {}),
                ...(locale === "en" && nextPost.translations
                  ? { title: nextPost.title, category: nextPost.category }
                  : {}),
                ...(nextDbLoc ?? {}),
              };
              return (
                <article className="ad-next">
                  <div className="ad-next-media">
                    <Image src={nextPost.image || "/images/blog/blog-1.jpg"} alt={locNext?.title ?? nextPost.title} fill sizes="(max-width: 700px) 100vw, 280px" className="ad-img" />
                  </div>
                  <div className="ad-next-body">
                    <p className="ad-next-label">{t.detail.upNext}</p>
                    <p className="ad-next-cat">{locNext?.category ?? nextPost.category}</p>
                    <h2 className="ad-next-title">
                      <Link href={`/insights/${nextPost.slug}`} className="ad-stretch">
                        {locNext?.title ?? nextPost.title}
                      </Link>
                    </h2>
                    <span className="ad-next-link">
                      {t.detail.readNext}{" "}
                      {isRTL ? <ArrowLeft size={16} aria-hidden /> : <ArrowRight size={16} aria-hidden />}
                    </span>
                  </div>
                </article>
              );
            })()}

            {/* Architectural review CTA */}
            <section className="ad-cta" aria-labelledby="ad-cta-title">
              <div className="ad-cta-bg" aria-hidden />
              <div className="ad-cta-inner">
                <p className="ad-kicker is-dark">
                  <span aria-hidden />
                  {t.detail.ctaKicker}
                </p>
                <h2 id="ad-cta-title" className="ad-cta-title">
                  {t.detail.ctaTitle}
                </h2>
                <p className="ad-cta-text">{t.detail.ctaText}</p>
                <div className="ad-cta-actions">
                  <Link href="/contact" className="ad-btn ad-btn-primary">
                    {t.detail.ctaPrimary}{" "}
                    {isRTL ? <ArrowLeft size={18} aria-hidden /> : <ArrowRight size={18} aria-hidden />}
                  </Link>
                  <Link href="/services" className="ad-btn ad-btn-ghost">
                    {t.detail.ctaSecondary}{" "}
                    {isRTL ? <ArrowUpLeft size={18} aria-hidden /> : <ArrowUpRight size={18} aria-hidden />}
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
              shareTitle={localizedItem.title}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default ArticleDetailView;