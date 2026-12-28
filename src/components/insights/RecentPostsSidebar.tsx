"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Check, Link2, Mail } from "lucide-react";
import type { DbInsightItem } from "@/lib/content/insights";
import { useLanguage } from "@/lib/i18n";
import {
  INSIGHTS_PAGE_TRANSLATIONS,
  translateInsightCategory,
} from "@/lib/translations/insightsPage";
import "./RecentPostsSidebar.css";

interface RecentPostsSidebarProps {
  recentPosts: DbInsightItem[];
  categories: { name: string; count: number }[];
  currentSlug?: string;
  /** CSS selector for the article body. Add data-article-body to your content wrapper. */
  contentSelector?: string;
  /** Title used when sharing. Defaults to the page title. */
  shareTitle?: string;
}

type Heading = { id: string; text: string; level: 2 | 3 };

const WORDS_PER_MIN = 230;
const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60) || "section";

export function RecentPostsSidebar({
  recentPosts,
  categories,
  currentSlug,
  contentSelector = "[data-article-body]",
  shareTitle,
}: RecentPostsSidebarProps) {
  const asideRef = useRef<HTMLElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const contentRef = useRef<HTMLElement | null>(null);

  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [percent, setPercent] = useState(0);
  const [totalMin, setTotalMin] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [title, setTitle] = useState(shareTitle ?? "");
  const { locale, isRTL } = useLanguage();
  const t = INSIGHTS_PAGE_TRANSLATIONS[locale];

  const postsToShow = recentPosts.filter((p) => p.slug !== currentSlug).slice(0, 4);

  /* Find the article body, build the table of contents, and estimate reading time */
  useEffect(() => {
    const el =
      document.querySelector<HTMLElement>(contentSelector) ??
      Array.from(document.querySelectorAll<HTMLElement>("article")).find((a) => !asideRef.current?.contains(a)) ??
      null;
    contentRef.current = el;

    const frame = window.requestAnimationFrame(() => {
      setShareUrl(window.location.href.split("#")[0]);
      if (!shareTitle) setTitle(document.title);
      if (!el) return;

      const words = (el.innerText || "").trim().split(/\s+/).filter(Boolean).length;
      setTotalMin(Math.max(1, Math.round(words / WORDS_PER_MIN)));

      const used = new Set<string>();
      const found: Heading[] = Array.from(el.querySelectorAll<HTMLElement>("h2, h3"))
        .filter((h) => h.innerText.trim())
        .map((h) => {
          if (!h.id) {
            let id = slugify(h.innerText);
            while (used.has(id) || document.getElementById(id)) id = `${id}-x`;
            h.id = id;
          }
          used.add(h.id);
          h.style.scrollMarginTop = "6.5rem";
          return { id: h.id, text: h.innerText.trim(), level: h.tagName === "H3" ? 3 : 2 };
        });
      setHeadings(found);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [contentSelector, shareTitle]);

  /* Highlight the section currently being read */
  useEffect(() => {
    if (headings.length === 0) return;
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [headings]);

  /* Reading progress (ring is updated directly; the % label only when it changes) */
  useEffect(() => {
    let raf = 0;
    const C = 2 * Math.PI * 22;
    const measure = () => {
      raf = 0;
      const el = contentRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max(1, r.height - vh * 0.6);
      const p = Math.min(1, Math.max(0, (vh * 0.4 - r.top) / span));
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(C * (1 - p));
      setPercent((prev) => {
        const next = Math.round(p * 100);
        return prev === next ? prev : next;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [headings]);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl || window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard blocked: fall back to the address bar */
    }
  }, [shareUrl]);

  const minLeft = totalMin ? Math.max(0, Math.ceil(totalMin * (1 - percent / 100))) : 0;
  const status =
    percent >= 99
      ? t.sidebar.finished
      : totalMin
      ? `${minLeft} ${t.sidebar.minLeftSuffix}`
      : t.sidebar.reading;
  const enc = encodeURIComponent;

  return (
    <aside ref={asideRef} className="rs" aria-label="Article tools and related reading">
      {/* 1. PROGRESS + TABLE OF CONTENTS */}
      <section className="rs-block rs-progress-block">
        <div className="rs-progress">
          <svg viewBox="0 0 52 52" className="rs-ring" aria-hidden>
            <circle cx="26" cy="26" r="22" className="rs-ring-track" />
            <circle ref={ringRef} cx="26" cy="26" r="22" className="rs-ring-fill" />
          </svg>
          <span className="rs-ring-pct">{percent}%</span>
          <div>
            <p className="rs-progress-status">{status}</p>
            {totalMin > 0 && (
              <p className="rs-progress-sub">
                {totalMin} {t.sidebar.minReadSuffix}
              </p>
            )}
          </div>
        </div>

        {headings.length > 1 && (
          <nav className="rs-toc" aria-label={t.sidebar.onThisPage}>
            <p className="rs-label">{t.sidebar.onThisPage}</p>
            <ol>
              {headings.map((h) => (
                <li key={h.id} className={h.level === 3 ? "is-sub" : undefined}>
                  <a href={`#${h.id}`} aria-current={activeId === h.id ? "location" : undefined}>
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </section>

      {/* 2. SHARE */}
      <section className="rs-block">
        <p className="rs-label">{t.sidebar.shareArticle}</p>
        <div className="rs-share">
          <button type="button" onClick={copyLink} className={copied ? "is-done" : undefined}>
            {copied ? <Check size={16} aria-hidden /> : <Link2 size={16} aria-hidden />}
            <span>{copied ? t.sidebar.copied : t.sidebar.copyLink}</span>
          </button>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path
                fill="currentColor"
                d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm7 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.96 1.3-1.96 2.66v5.14H10v-11Z"
              />
            </svg>
          </a>
          <a
            href={`https://twitter.com/intent/tweet?url=${enc(shareUrl)}&text=${enc(title)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on X"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden>
              <path
                fill="currentColor"
                d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47Z"
              />
            </svg>
          </a>
          <a href={`mailto:?subject=${enc(title)}&body=${enc(shareUrl)}`} aria-label="Share by email">
            <Mail size={16} aria-hidden />
          </a>
        </div>
      </section>

      {/* 3. RECENT INSIGHTS */}
      {postsToShow.length > 0 && (
        <section className="rs-block">
          <div className="rs-head">
            <p className="rs-label">{t.sidebar.recentInsights}</p>
            <Link href="/insights" className="rs-all">
              {t.sidebar.viewAll}{" "}
              {isRTL ? <ArrowLeft size={14} aria-hidden /> : <ArrowRight size={14} aria-hidden />}
            </Link>
          </div>
          <ol className="rs-posts">
            {postsToShow.map((post, i) => {
              const dbLoc = post.translations?.[locale];
              const staticLoc = t.items[post.slug];
              const loc = {
                ...(staticLoc ?? {}),
                ...(locale === "en" && post.translations
                  ? {
                      title: post.title,
                      category: post.category,
                      publishedDate: post.publishedDate,
                    }
                  : {}),
                ...(dbLoc ?? {}),
              };
              return (
                <li key={post.id || post.slug}>
                  <Link href={`/insights/${post.slug}`} className="rs-post">
                    <span className="rs-post-n" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="rs-post-body">
                      <span className="rs-post-cat">{loc?.category ?? post.category}</span>
                      <span className="rs-post-title">{loc?.title ?? post.title}</span>
                      <span className="rs-post-date">{loc?.publishedDate ?? post.publishedDate}</span>
                    </span>
                    <span className="rs-thumb">
                      <Image src={post.image || "/images/blog/blog-1.jpg"} alt={loc?.title ?? post.title} fill sizes="64px" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* 4. TOPICS (match the #topic- links on the insights page) */}
      {categories.length > 0 && (
        <section className="rs-block">
          <p className="rs-label">{t.sidebar.exploreTopics}</p>
          <ul className="rs-topics">
            {categories.map((cat) => {
              const matched = recentPosts.find((p) => p.category === cat.name);
              const matchedSlug = matched?.slug;
              const localizedCat =
                matched?.translations?.[locale]?.category ||
                (locale === "en" && matched?.translations ? matched.category : undefined) ||
                (matchedSlug && t.items[matchedSlug]?.category) ||
                translateInsightCategory(cat.name, locale);
              return (
                <li key={cat.name}>
                  <Link href={`/insights#topic-${slugify(cat.name)}`}>
                    <span>{localizedCat}</span>
                    <span className="rs-topic-n">{cat.count}</span>
                    {isRTL ? (
                      <ArrowUpLeft size={15} className="rs-topic-arrow" aria-hidden />
                    ) : (
                      <ArrowUpRight size={15} className="rs-topic-arrow" aria-hidden />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </aside>
  );
}

export default RecentPostsSidebar;