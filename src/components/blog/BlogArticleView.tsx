"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { BlogPost, BlogSection } from "@/data/blogs";
import type { DbBlogPost } from "@/lib/content/blogs";
import { useLanguage } from "@/lib/i18n";
import { BLOGS_PAGE_TRANSLATIONS } from "@/lib/translations/blogsPage";
import { BLOG_ARTICLES_BODY } from "@/lib/translations/blogArticlesBody";
import "./BlogArticleView.css";

interface BlogArticleViewProps {
  post: BlogPost | DbBlogPost;
  prevPost: BlogPost | DbBlogPost;
  nextPost: BlogPost | DbBlogPost;
}

export function BlogArticleView({ post, prevPost, nextPost }: BlogArticleViewProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const { locale, isRTL } = useLanguage();
  const t = BLOGS_PAGE_TRANSLATIONS[locale].articleView;
  const postMeta = BLOGS_PAGE_TRANSLATIONS[locale].posts;
  const dbPostTr = "translations" in post ? post.translations?.[locale] : undefined;
  const dbPrevTr = "translations" in prevPost ? prevPost.translations?.[locale] : undefined;
  const dbNextTr = "translations" in nextPost ? nextPost.translations?.[locale] : undefined;

  const localizedPost = dbPostTr
    ? {
        ...post,
        category: dbPostTr.category || post.category,
        title: dbPostTr.title || post.title,
        excerpt: dbPostTr.excerpt || post.excerpt,
        readTime: dbPostTr.readTime || post.readTime,
        date: dbPostTr.date || post.date,
      }
    : { ...post, ...(postMeta[post.slug] ?? {}) };
  const localizedPrev = dbPrevTr
    ? { ...prevPost, title: dbPrevTr.title || prevPost.title }
    : { ...prevPost, ...(postMeta[prevPost.slug] ?? {}) };
  const localizedNext = dbNextTr
    ? { ...nextPost, title: dbNextTr.title || nextPost.title }
    : { ...nextPost, ...(postMeta[nextPost.slug] ?? {}) };

  const bodyOverride = locale === "en" ? undefined : BLOG_ARTICLES_BODY[post.slug]?.[locale];
  const localizedSections: BlogSection[] =
    dbPostTr && dbPostTr.sections.length > 0
      ? dbPostTr.sections
      : bodyOverride
        ? bodyOverride.sections.map((sec, idx) => ({
            ...sec,
            codeSnippet: post.sections[idx]?.codeSnippet,
          }))
        : post.sections;
  const localizedTakeaways =
    dbPostTr && dbPostTr.keyTakeaways.length > 0
      ? dbPostTr.keyTakeaways
      : (bodyOverride?.keyTakeaways ?? post.keyTakeaways);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: articleRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      gsap.from(".bav-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, articleRef);

    return () => ctx.revert();
  }, []);

  return (
    <article ref={articleRef} className="bav-page">
      <div className="bav-progress" aria-hidden="true">
        <div ref={progressRef} className="bav-progress-bar" />
      </div>

      <div className="bav-wrap">
        <header className="bav-header">
          <Link href="/blog#all-articles" className="bav-back">
            <ArrowLeft
              size={16}
              aria-hidden="true"
              style={isRTL ? { transform: "scaleX(-1)" } : undefined}
            />
            <span>{t.backToBlog}</span>
          </Link>

          <div className="bav-meta-top bav-reveal">
            <span className="bav-cat">{localizedPost.category}</span>
            <span className="bav-dot" aria-hidden="true" />
            <span className="bav-meta-item">{localizedPost.date}</span>
            <span className="bav-dot" aria-hidden="true" />
            <span className="bav-meta-item">{localizedPost.readTime}</span>
          </div>

          <h1 className="bav-title bav-reveal">{localizedPost.title}</h1>
          <p className="bav-excerpt bav-reveal">{localizedPost.excerpt}</p>

          <div className="bav-author-row bav-reveal">
            <div>
              <p className="bav-author-name">{post.author}</p>
              <p className="bav-author-role">{post.authorRole}</p>
            </div>

            <div className="bav-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="bav-tag" dir="ltr" style={{ unicodeBidi: "isolate" }}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        <div className="bav-hero-media bav-reveal">
          <img src={post.image} alt={post.title} />
        </div>

        <div className="bav-body-grid">
          <div className="bav-content">
            {localizedSections.map((section, secIdx) => (
              <section key={section.heading || secIdx} className="bav-section">
                {section.heading ? (
                  <h2 className="bav-h2">{section.heading}</h2>
                ) : null}

                {section.image ? (
                  <div style={{ margin: "16px 0 20px" }}>
                    <img
                      src={section.image}
                      alt={section.heading || "Article section"}
                      style={{
                        width: "100%",
                        height: "auto",
                        display: "block",
                        border: "1px solid rgba(16, 29, 53, 0.1)",
                      }}
                    />
                  </div>
                ) : null}

                {section.html ? (
                  <div
                    className="bav-p"
                    dangerouslySetInnerHTML={{ __html: section.html }}
                  />
                ) : (
                  section.paragraphs.map((paragraph, i) => (
                    <p key={i} className="bav-p">
                      {paragraph}
                    </p>
                  ))
                )}

                {section.bullets && (
                  <ul className="bav-list">
                    {section.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.codeSnippet && (
                  <div className="bav-code-block" dir="ltr">
                    <div className="bav-code-label">{section.codeSnippet.label}</div>
                    <pre>
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}

                {section.callout && <div className="bav-callout">{section.callout}</div>}
              </section>
            ))}
          </div>

          <aside className="bav-side" aria-label={t.keyTakeaways}>
            <h3 className="bav-side-title">{t.keyTakeaways}</h3>
            <ul className="bav-takeaways">
              {localizedTakeaways.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <Link href="/contact" className="bav-side-cta">
              <span>{t.discussCta}</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                style={isRTL ? { transform: "scaleX(-1)" } : undefined}
              />
            </Link>
          </aside>
        </div>

        <nav className="bav-nav" aria-label="More blog articles">
          <Link href={`/blog/${prevPost.slug}`} className="bav-nav-link">
            <span className="bav-nav-label">
              <ArrowLeft
                size={14}
                aria-hidden="true"
                style={isRTL ? { transform: "scaleX(-1)" } : undefined}
              />
              <span>{t.prevArticle}</span>
            </span>
            <span className="bav-nav-title">{localizedPrev.title}</span>
          </Link>

          <Link href={`/blog/${nextPost.slug}`} className="bav-nav-link is-next">
            <span className="bav-nav-label">
              <span>{t.nextArticle}</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                style={isRTL ? { transform: "scaleX(-1)" } : undefined}
              />
            </span>
            <span className="bav-nav-title">{localizedNext.title}</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
