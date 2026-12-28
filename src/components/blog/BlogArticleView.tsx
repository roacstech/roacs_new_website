"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Render, type Data } from "@puckeditor/core";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import type {
  BlogBlock,
  BlogLayoutTemplate,
  BlogSection,
  BlogSidebarBlock,
} from "@/data/blogs";
import type { DbBlogPost } from "@/lib/content/blogs";
import { useLanguage } from "@/lib/i18n";
import {
  BLOGS_PAGE_TRANSLATIONS,
  localizeBlogCategory,
} from "@/lib/translations/blogsPage";
import { BlogShareMenu } from "@/components/blog/BlogShareMenu";
import { roacsPuckConfig } from "@/components/puck/puckConfig";
import { BlogLiveChromeContext } from "@/components/puck/puckBlocksPrimitives";
import "./BlogArticleView.css";

function toEmbedUrl(raw: string): string | null {
  const url = raw.trim();
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}

function CopyCodeBlock({ label, code }: { label: string; code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="bav-code-block" dir="ltr">
      <div className="bav-code-header">
        <span className="bav-code-label">{label}</span>
        <button
          type="button"
          className="bav-code-copy"
          onClick={() => {
            navigator.clipboard?.writeText(code).catch(() => {});
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

interface BlogArticleViewProps {
  post: DbBlogPost;
  prevPost: DbBlogPost;
  nextPost: DbBlogPost;
}

export function BlogArticleView({ post, prevPost, nextPost }: BlogArticleViewProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLDivElement>(null);
  const { locale, isRTL } = useLanguage();
  const t = BLOGS_PAGE_TRANSLATIONS[locale].articleView;
  const exactPostTr = post.translations?.[locale];
  const dbPostTr = exactPostTr ?? post.translations?.en;
  const dbPrevTr = prevPost.translations?.[locale] ?? prevPost.translations?.en;
  const dbNextTr = nextPost.translations?.[locale] ?? nextPost.translations?.en;
  const hasExactLocale = Boolean(exactPostTr);

  const localizedPost = {
    ...post,
    category: exactPostTr?.category
      ? localizeBlogCategory(exactPostTr.category, locale, post.category)
      : localizeBlogCategory(post.category, locale),
    title: dbPostTr?.title || post.title,
    excerpt: dbPostTr?.excerpt || post.excerpt,
    readTime: dbPostTr?.readTime || post.readTime,
    date: dbPostTr?.date || post.date,
    author: dbPostTr?.author || post.author,
    authorRole: dbPostTr?.authorRole || post.authorRole,
    tags: dbPostTr?.tags && dbPostTr.tags.length > 0 ? dbPostTr.tags : post.tags,
  };
  const localizedPrev = { ...prevPost, title: dbPrevTr?.title || prevPost.title };
  const localizedNext = { ...nextPost, title: dbNextTr?.title || nextPost.title };

  const localizedPuckData = dbPostTr?.puckData ?? post.puckData;
  const localizedSections: BlogSection[] =
    dbPostTr && dbPostTr.sections.length > 0 ? dbPostTr.sections : post.sections;
  const localizedBlocks: BlogBlock[] | undefined =
    dbPostTr && dbPostTr.blocks && dbPostTr.blocks.length > 0
      ? dbPostTr.blocks
      : post.blocks;
  const localizedSidebarBlocks: BlogSidebarBlock[] =
    dbPostTr?.sidebarBlocks && dbPostTr.sidebarBlocks.length > 0
      ? dbPostTr.sidebarBlocks
      : post.sidebarBlocks ?? [];
  const layout: BlogLayoutTemplate =
    dbPostTr?.layout || post.layout || "classic";
  const localizedTakeaways =
    dbPostTr && dbPostTr.keyTakeaways.length > 0
      ? dbPostTr.keyTakeaways
      : post.keyTakeaways;

  const preparedPuckData = useMemo<Data | null>(() => {
    if (!localizedPuckData) return null;
    const effectiveLocale = hasExactLocale ? locale : "en";
    return {
      ...localizedPuckData,
      root: {
        ...localizedPuckData.root,
        props: {
          ...(localizedPuckData.root?.props ?? {}),
          layout,
          locale: effectiveLocale,
          category: localizedPost.category,
          title: localizedPost.title,
          excerpt: localizedPost.excerpt,
          readTime: localizedPost.readTime,
          date: localizedPost.date,
          author: localizedPost.author,
          authorRole: localizedPost.authorRole,
          tagsCsv: localizedPost.tags.join(", "),
          coverImage: post.image,
          coverWidth: post.coverWidth ?? 100,
          coverAlign: post.coverAlign ?? "left",
        },
      },
    };
  }, [
    localizedPuckData,
    hasExactLocale,
    locale,
    layout,
    localizedPost.category,
    localizedPost.title,
    localizedPost.excerpt,
    localizedPost.readTime,
    localizedPost.date,
    localizedPost.author,
    localizedPost.authorRole,
    localizedPost.tags,
    post.image,
    post.coverWidth,
    post.coverAlign,
  ]);

  const tocHeadings: { id: string; text: string }[] = (
    localizedBlocks && localizedBlocks.length > 0
      ? localizedBlocks
          .map((b) =>
            "heading" in b && b.heading
              ? { id: `blk-${b.id}`, text: b.heading }
              : null
          )
          .filter((x): x is { id: string; text: string } => x !== null)
      : localizedSections
          .map((s, idx) =>
            s.heading ? { id: `sec-${idx}`, text: s.heading } : null
          )
          .filter((x): x is { id: string; text: string } => x !== null)
  );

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

      if (!preparedPuckData) {
        gsap.from(".bav-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
      }
    }, articleRef);

    return () => ctx.revert();
  }, [preparedPuckData]);

  const isSplitHero = layout === "split-hero";
  const isSidebarLayout = layout === "classic" || layout === "left-sidebar";
  const isLeftSidebar = layout === "left-sidebar";

  const backLinkNode = (
    <Link href="/blog#all-articles" className="bav-back">
      <ArrowLeft
        size={16}
        aria-hidden="true"
        style={isRTL ? { transform: "scaleX(-1)" } : undefined}
      />
      <span>{t.backToBlog}</span>
    </Link>
  );

  const shareMenuNode = (
    <BlogShareMenu
      url={`https://www.roacs.com/blog/${post.slug}`}
      title={localizedPost.title}
      summary={localizedPost.excerpt}
      buttonLabel={t.shareArticle}
      instagramHint={t.instagramHint}
    />
  );

  const bottomNavNode = (
    <nav className="bav-nav" aria-label={t.moreArticlesAriaLabel}>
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
  );

  const progressBarNode = (
    <div className="bav-progress" aria-hidden="true">
      <div ref={progressRef} className="bav-progress-bar" />
    </div>
  );

  if (preparedPuckData) {
    return (
      <div ref={articleRef}>
        <BlogLiveChromeContext.Provider
          value={{
            progressSlot: progressBarNode,
            topBackSlot: backLinkNode,
            shareSlot: shareMenuNode,
            bottomNavSlot: bottomNavNode,
          }}
        >
          <Render config={roacsPuckConfig} data={preparedPuckData} />
        </BlogLiveChromeContext.Provider>
      </div>
    );
  }

  return (
    <div ref={articleRef}>
    <article className={`bav-page bav-layout-${layout}`}>
      {progressBarNode}
      <div className="bav-wrap">
        <div className={isSplitHero ? "bav-split-hero-wrap" : undefined}>
          <header className="bav-header">
            {backLinkNode}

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
                <p className="bav-author-name">{localizedPost.author}</p>
                <p className="bav-author-role">{localizedPost.authorRole}</p>
              </div>

              <div className="bav-tags-share">
                <div className="bav-tags">
                  {localizedPost.tags.map((tag) => (
                    <span key={tag} className="bav-tag" dir="ltr" style={{ unicodeBidi: "isolate" }}>
                      #{tag}
                    </span>
                  ))}
                </div>
                <BlogShareMenu
                  url={`https://www.roacs.com/blog/${post.slug}`}
                  title={localizedPost.title}
                  summary={localizedPost.excerpt}
                  buttonLabel={t.shareArticle}
                  instagramHint={t.instagramHint}
                />
              </div>
            </div>
          </header>

          <div
            style={
              typeof post.coverWidth === "number" &&
              post.coverWidth >= 30 &&
              post.coverWidth < 100
                ? {
                    display: "flex",
                    justifyContent:
                      post.coverAlign === "center"
                        ? "center"
                        : post.coverAlign === "right"
                          ? "flex-end"
                          : "flex-start",
                    width: "100%",
                  }
                : undefined
            }
          >
            <div
              className="bav-hero-media bav-reveal"
              style={
                typeof post.coverWidth === "number" &&
                post.coverWidth >= 30 &&
                post.coverWidth < 100
                  ? { width: `${post.coverWidth}%`, marginLeft: 0, marginRight: 0 }
                  : undefined
              }
            >
              <img src={post.image} alt={localizedPost.title} />
            </div>
          </div>
        </div>

        <div
          className={
            isLeftSidebar
              ? "bav-body-grid is-left-sidebar"
              : isSidebarLayout
                ? "bav-body-grid"
                : "bav-body-single"
          }
        >
          <div className="bav-content">
            {localizedBlocks && localizedBlocks.length > 0 ? (
              localizedBlocks.map((block) => {
                const wrapSized = (node: React.ReactNode) => {
                  const bw = "blockWidth" in block ? block.blockWidth : undefined;
                  const ba = "blockAlign" in block ? block.blockAlign : undefined;
                  if (typeof bw === "number" && bw > 0 && bw < 100) {
                    const justifyContent =
                      ba === "center"
                        ? "center"
                        : ba === "right"
                          ? "flex-end"
                          : "flex-start";
                    return (
                      <div
                        key={block.id}
                        style={{ display: "flex", justifyContent, width: "100%" }}
                      >
                        <div style={{ width: `${bw}%`, maxWidth: "100%", minWidth: 0 }}>
                          {node}
                        </div>
                      </div>
                    );
                  }
                  return node;
                };

                if (block.type === "section") {
                  const HeadingTag = block.headingLevel === "h3" ? "h3" : "h2";
                  return wrapSized(
                    <section key={block.id} id={`blk-${block.id}`} className="bav-section">
                      {block.heading ? (
                        <HeadingTag className={block.headingLevel === "h3" ? "bav-h3" : "bav-h2"}>
                          {block.heading}
                        </HeadingTag>
                      ) : null}
                      {block.image ? (
                        <div style={{ margin: "16px 0 20px" }}>
                          <img
                            src={block.image}
                            alt={block.heading || "Article section"}
                            className="bav-block-img"
                          />
                        </div>
                      ) : null}
                      {block.html ? (
                        <div
                          className="bav-p"
                          dangerouslySetInnerHTML={{ __html: block.html }}
                        />
                      ) : null}
                      {block.codeSnippet ? (
                        <CopyCodeBlock
                          label={block.codeSnippet.label}
                          code={block.codeSnippet.code}
                        />
                      ) : null}
                    </section>
                  );
                }

                if (block.type === "image") {
                  const imgEl = (
                    <img
                      src={block.image}
                      alt={block.caption || localizedPost.title}
                      className="bav-block-img"
                    />
                  );
                  return wrapSized(
                    <figure
                      key={block.id}
                      className={`bav-figure ${block.width === "wide" ? "is-wide" : ""}`}
                    >
                      {block.linkHref ? (
                        <a href={block.linkHref} target="_blank" rel="noreferrer">
                          {imgEl}
                        </a>
                      ) : (
                        imgEl
                      )}
                      {block.caption ? (
                        <figcaption className="bav-figcaption">{block.caption}</figcaption>
                      ) : null}
                    </figure>
                  );
                }

                if (block.type === "gallery") {
                  return wrapSized(
                    <section key={block.id} id={`blk-${block.id}`} className="bav-gallery-wrap">
                      {block.heading ? <h2 className="bav-h2">{block.heading}</h2> : null}
                      <div
                        className={`bav-gallery-grid ${
                          block.columns === 3 ? "cols-3" : "cols-2"
                        }`}
                      >
                        {block.images.map((item, gIdx) => (
                          <figure key={gIdx} className="bav-gallery-item">
                            <img
                              src={item.image}
                              alt={item.caption || `${localizedPost.title} ${gIdx + 1}`}
                              className="bav-block-img"
                            />
                            {item.caption ? (
                              <figcaption className="bav-figcaption">{item.caption}</figcaption>
                            ) : null}
                          </figure>
                        ))}
                      </div>
                    </section>
                  );
                }

                if (block.type === "video") {
                  const embed = toEmbedUrl(block.url);
                  return wrapSized(
                    <section key={block.id} className="bav-video-wrap">
                      {block.title ? <h2 className="bav-h2">{block.title}</h2> : null}
                      <div className="bav-video-frame">
                        {embed ? (
                          <iframe
                            src={embed}
                            title={block.title || "Article video"}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <video src={block.url} controls />
                        )}
                      </div>
                      {block.caption ? (
                        <p className="bav-figcaption">{block.caption}</p>
                      ) : null}
                    </section>
                  );
                }

                if (block.type === "split") {
                  const mw =
                    typeof block.mediaWidth === "number" &&
                    block.mediaWidth >= 25 &&
                    block.mediaWidth <= 75
                      ? block.mediaWidth
                      : 50;
                  const splitCols =
                    block.imagePosition === "right"
                      ? `${100 - mw}fr ${mw}fr`
                      : `${mw}fr ${100 - mw}fr`;
                  return wrapSized(
                    <section
                      key={block.id}
                      id={`blk-${block.id}`}
                      className={`bav-split-block ${
                        block.imagePosition === "right" ? "is-img-right" : ""
                      }`}
                      style={mw !== 50 ? { gridTemplateColumns: splitCols } : undefined}
                    >
                      {block.image ? (
                        <div className="bav-split-media">
                          <img
                            src={block.image}
                            alt={block.heading || localizedPost.title}
                            className="bav-block-img"
                          />
                        </div>
                      ) : null}
                      <div className="bav-split-copy">
                        {block.heading ? <h2 className="bav-h2">{block.heading}</h2> : null}
                        {block.html ? (
                          <div
                            className="bav-p"
                            dangerouslySetInnerHTML={{ __html: block.html }}
                          />
                        ) : null}
                      </div>
                    </section>
                  );
                }

                if (block.type === "columns") {
                  const boxClass =
                    block.boxStyle === "plain"
                      ? "bav-p bav-column-box is-plain"
                      : block.boxStyle === "tinted"
                        ? "bav-p bav-column-box is-tinted"
                        : "bav-p bav-column-box";
                  const cellList =
                    block.columnsHtml && block.columnsHtml.length > 0
                      ? block.columnsHtml
                      : [block.leftHtml, block.rightHtml];
                  const colCount =
                    block.columnsCount && block.columnsCount >= 2 && block.columnsCount <= 6
                      ? block.columnsCount
                      : cellList.length;
                  const gridTemplate =
                    block.layoutMode === "grid" || colCount > 2
                      ? `repeat(${colCount}, minmax(0, 1fr))`
                      : block.ratio || undefined;
                  return wrapSized(
                    <section key={block.id} id={`blk-${block.id}`} className="bav-columns-wrap">
                      {block.heading ? <h2 className="bav-h2">{block.heading}</h2> : null}
                      <div
                        className="bav-columns-grid"
                        style={
                          {
                            ...(gridTemplate ? { "--bav-col-ratio": gridTemplate } : {}),
                            ...(block.gap ? { gap: block.gap } : {}),
                          } as React.CSSProperties
                        }
                      >
                        {cellList.map((cellHtml, idx) => (
                          <div
                            key={idx}
                            className={boxClass}
                            dangerouslySetInnerHTML={{ __html: cellHtml }}
                          />
                        ))}
                      </div>
                    </section>
                  );
                }

                if (block.type === "checklist") {
                  const ListTag = block.style === "numbered" ? "ol" : "ul";
                  return wrapSized(
                    <section key={block.id} id={`blk-${block.id}`} className="bav-checklist-wrap">
                      {block.heading ? <h2 className="bav-h2">{block.heading}</h2> : null}
                      <ListTag
                        className={
                          block.style === "numbered" ? "bav-steps-list" : "bav-list"
                        }
                      >
                        {block.items.map((it, cIdx) => (
                          <li key={cIdx}>{it}</li>
                        ))}
                      </ListTag>
                    </section>
                  );
                }

                if (block.type === "table") {
                  return wrapSized(
                    <section key={block.id} id={`blk-${block.id}`} className="bav-table-section">
                      {block.heading ? <h2 className="bav-h2">{block.heading}</h2> : null}
                      <div className="bav-table-scroll">
                        <table className="bav-table">
                          <thead>
                            <tr>
                              {block.headers.map((h, hIdx) => (
                                <th key={hIdx}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {block.headers.map((_, cIdx) => (
                                  <td key={cIdx}>{row[cIdx] ?? ""}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  );
                }

                if (block.type === "accordion") {
                  return wrapSized(
                    <section key={block.id} id={`blk-${block.id}`} className="bav-faq-wrap">
                      {block.heading ? <h2 className="bav-h2">{block.heading}</h2> : null}
                      <div className="bav-faq-list">
                        {block.items.map((qa, qIdx) => (
                          <details key={qIdx} className="bav-faq-item">
                            <summary className="bav-faq-q">{qa.question}</summary>
                            <div className="bav-faq-a">{qa.answer}</div>
                          </details>
                        ))}
                      </div>
                    </section>
                  );
                }

                if (block.type === "callout") {
                  return wrapSized(
                    <div
                      key={block.id}
                      className={`bav-callout bav-callout-${block.variant ?? "note"}`}
                    >
                      {block.title ? (
                        <div className="bav-callout-title">{block.title}</div>
                      ) : null}
                      <div>{block.text}</div>
                    </div>
                  );
                }

                if (block.type === "code") {
                  return wrapSized(
                    <CopyCodeBlock key={block.id} label={block.label} code={block.code} />
                  );
                }

                if (block.type === "stats") {
                  return wrapSized(
                    <section key={block.id} id={`blk-${block.id}`} className="bav-stats-wrap">
                      {block.heading ? <h2 className="bav-h2">{block.heading}</h2> : null}
                      <div className="bav-stats-grid">
                        {block.items.map((st, sIdx) => (
                          <div key={sIdx} className="bav-stat-card">
                            <div className="bav-stat-value" dir="ltr">
                              {st.value}
                            </div>
                            <div className="bav-stat-label">{st.label}</div>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                }

                if (block.type === "cta") {
                  return wrapSized(
                    <section
                      key={block.id}
                      className={`bav-cta-banner is-theme-${block.theme ?? "navy"}`}
                    >
                      <div>
                        <h3 className="bav-cta-title">{block.title}</h3>
                        {block.description ? (
                          <p className="bav-cta-desc">{block.description}</p>
                        ) : null}
                      </div>
                      <Link href={block.buttonHref || "/contact"} className="bav-cta-btn">
                        <span>{block.buttonText}</span>
                        <ArrowRight
                          size={15}
                          aria-hidden="true"
                          style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                        />
                      </Link>
                    </section>
                  );
                }

                if (block.type === "buttons") {
                  return wrapSized(
                    <div
                      key={block.id}
                      className={`bav-btn-group ${block.align === "center" ? "is-center" : ""}`}
                      style={
                        block.align === "right"
                          ? { justifyContent: "flex-end" }
                          : undefined
                      }
                    >
                      {block.items.map((btn, bIdx) => (
                        <Link
                          key={bIdx}
                          href={btn.href || "/contact"}
                          className={`bav-action-btn ${
                            btn.variant === "secondary" ? "is-secondary" : "is-primary"
                          }`}
                        >
                          {btn.label}
                        </Link>
                      ))}
                    </div>
                  );
                }

                return <hr key={block.id} className="bav-divider" />;
              })
            ) : (
              localizedSections.map((section, secIdx) => (
                <section key={section.heading || secIdx} id={`sec-${secIdx}`} className="bav-section">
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
                    <CopyCodeBlock
                      label={section.codeSnippet.label}
                      code={section.codeSnippet.code}
                    />
                  )}

                  {section.callout && <div className="bav-callout">{section.callout}</div>}
                </section>
              ))
            )}
          </div>

          {isSidebarLayout ? (
            <aside className="bav-side" aria-label={t.keyTakeaways}>
              {localizedTakeaways.length > 0 ? (
                <>
                  <h3 className="bav-side-title">{t.keyTakeaways}</h3>
                  <ul className="bav-takeaways">
                    {localizedTakeaways.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </>
              ) : null}

              {localizedSidebarBlocks.map((sb) => {
                if (sb.type === "toc") {
                  return tocHeadings.length > 0 ? (
                    <div key={sb.id} className="bav-sb-card">
                      <h4 className="bav-side-title">{sb.title}</h4>
                      <ul className="bav-sb-toc">
                        {tocHeadings.map((h) => (
                          <li key={h.id}>
                            <a href={`#${h.id}`}>{h.text}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null;
                }
                if (sb.type === "note") {
                  return (
                    <div key={sb.id} className="bav-sb-card">
                      {sb.title ? <h4 className="bav-side-title">{sb.title}</h4> : null}
                      <div
                        className="bav-sb-html"
                        dangerouslySetInnerHTML={{ __html: sb.html }}
                      />
                    </div>
                  );
                }
                if (sb.type === "image") {
                  const imgNode = (
                    <img
                      src={sb.image}
                      alt={sb.caption || localizedPost.title}
                      className="bav-block-img"
                    />
                  );
                  return (
                    <figure key={sb.id} className="bav-sb-card">
                      {sb.linkHref ? (
                        <a href={sb.linkHref} target="_blank" rel="noreferrer">
                          {imgNode}
                        </a>
                      ) : (
                        imgNode
                      )}
                      {sb.caption ? (
                        <figcaption className="bav-figcaption">{sb.caption}</figcaption>
                      ) : null}
                    </figure>
                  );
                }
                if (sb.type === "links") {
                  return (
                    <div key={sb.id} className="bav-sb-card">
                      <h4 className="bav-side-title">{sb.title}</h4>
                      <ul className="bav-sb-links">
                        {sb.items.map((l, idx) => (
                          <li key={idx}>
                            <Link href={l.href || "/"}>{l.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }
                if (sb.type === "stats") {
                  return (
                    <div key={sb.id} className="bav-sb-card">
                      {sb.title ? <h4 className="bav-side-title">{sb.title}</h4> : null}
                      <div className="bav-sb-stats">
                        {sb.items.map((st, idx) => (
                          <div key={idx} className="bav-sb-stat">
                            <span className="bav-sb-stat-val" dir="ltr">
                              {st.value}
                            </span>
                            <span className="bav-sb-stat-lbl">{st.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                return (
                  <div key={sb.id} className="bav-sb-cta-card">
                    <h4 className="bav-sb-cta-title">{sb.title}</h4>
                    {sb.description ? (
                      <p className="bav-sb-cta-desc">{sb.description}</p>
                    ) : null}
                    <Link href={sb.buttonHref || "/contact"} className="bav-side-cta">
                      <span>{sb.buttonText}</span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                      />
                    </Link>
                  </div>
                );
              })}

              {!localizedSidebarBlocks.some((sb) => sb.type === "cta") ? (
                <Link href="/contact" className="bav-side-cta">
                  <span>{t.discussCta}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                  />
                </Link>
              ) : null}
            </aside>
          ) : localizedTakeaways.length > 0 ? (
            <aside className="bav-takeaways-inline" aria-label={t.keyTakeaways}>
              <h3 className="bav-side-title">{t.keyTakeaways}</h3>
              <ul className="bav-takeaways">
                {localizedTakeaways.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>

        {bottomNavNode}
      </div>
    </article>
    </div>
  );
}
