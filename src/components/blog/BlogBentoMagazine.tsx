"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Search } from "lucide-react";
import type { DbBlogPost } from "@/lib/content/blogs";
import { useLanguage } from "@/lib/i18n";
import {
  BLOGS_PAGE_TRANSLATIONS,
  localizeBlogCategory,
} from "@/lib/translations/blogsPage";
import "./BlogBentoMagazine.css";

export function BlogBentoMagazine({ posts }: { posts: DbBlogPost[] }) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [showAll, setShowAll] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { locale, isRTL } = useLanguage();
  const t = BLOGS_PAGE_TRANSLATIONS[locale].magazine;
  const localizedPosts = posts.map((p) => {
    const locTr = p.translations?.[locale];
    const dbTr = locTr ?? p.translations?.en;
    return {
      ...p,
      category: locTr?.category
        ? localizeBlogCategory(locTr.category, locale, p.category)
        : localizeBlogCategory(p.category, locale),
      title: dbTr?.title || p.title,
      excerpt: dbTr?.excerpt || p.excerpt,
      readTime: dbTr?.readTime || p.readTime,
      date: dbTr?.date || p.date,
    };
  });
  const q = searchQuery.trim().toLowerCase();
  const filteredPosts = q
    ? localizedPosts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q)
      )
    : localizedPosts;
  const [featured, ...rest] = filteredPosts;
  const visibleRest = q || showAll ? rest : rest.slice(0, 6);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Header masked title rise + hairline draw
      gsap.fromTo(
        ".bbm-heading",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: ".bbm-head", start: "top 88%", once: true },
        }
      );

      gsap.fromTo(
        ".bbm-head-rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.05,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ".bbm-head", start: "top 88%", once: true },
        }
      );

      // 2. Featured image curtain wipe + scrubbed vertical parallax
      const featMedia = section.querySelector<HTMLElement>(".bbm-feat-media");
      const featImg = section.querySelector<HTMLImageElement>(".bbm-feat-media img");
      if (featMedia && featImg) {
        gsap.fromTo(
          featMedia,
          { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 1.15,
            ease: "expo.inOut",
            scrollTrigger: { trigger: featMedia, start: "top 88%", once: true },
          }
        );

        gsap.fromTo(
          featImg,
          { yPercent: -8, scale: 1.2 },
          {
            yPercent: 8,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: featMedia,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }

      gsap.from(".bbm-feat-copy > *", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".bbm-featured", start: "top 82%", once: true },
      });

      // 3. Every card: curtain wipe + scrubbed image parallax + hairline draw
      const cards = gsap.utils.toArray<HTMLElement>(".bbm-card");
      cards.forEach((card, i) => {
        const media = card.querySelector<HTMLElement>(".bbm-card-media");
        const img = card.querySelector<HTMLImageElement>(".bbm-card-media img");
        const rule = card.querySelector<HTMLElement>(".bbm-card-rule");
        const delay = (i % 3) * 0.09;

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
            {
              clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
              duration: 0.95,
              delay,
              ease: "expo.inOut",
              scrollTrigger: { trigger: card, start: "top 90%", once: true },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -10, scale: 1.22 },
            {
              yPercent: 10,
              scale: 1.1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        }

        gsap.from(card.querySelectorAll(".bbm-card-meta, .bbm-card-title, .bbm-card-excerpt"), {
          y: 24,
          opacity: 0,
          duration: 0.7,
          delay: delay + 0.12,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        });

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.85,
              delay: delay + 0.2,
              ease: "expo.inOut",
              scrollTrigger: { trigger: card, start: "top 90%", once: true },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    // 4. Subtle GSAP magnetic hover tilt on cards
    const cards = Array.from(section.querySelectorAll<HTMLElement>(".bbm-card"));
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power3.out" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power3.out" });
      gsap.set(card, { transformPerspective: 900 });

      const onMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        ry(px * 5);
        rx(-py * 5);
      };

      const onLeave = () => {
        rx(0);
        ry(0);
      };

      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="all-articles"
      className="bbm-section"
      aria-labelledby="bbm-heading"
    >
      <div className="bbm-wrap">
        <header className="bbm-head">
          <div>
            <p className="bbm-eyebrow">{t.eyebrow}</p>
            <div className="bbm-title-clip">
              <h2 id="bbm-heading" className="bbm-heading">
                {t.heading}
              </h2>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            {!q && rest.length > 6 ? (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                style={{
                  background: "#101d35",
                  color: "#ffffff",
                  border: "none",
                  padding: "9px 16px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                {showAll ? t.showLessLabel : t.allBlogsLabel}
              </button>
            ) : null}
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Search
                size={15}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  ...(isRTL ? { right: 11 } : { left: 11 }),
                  color: "#64748b",
                  pointerEvents: "none",
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchAriaLabel}
                style={{
                  padding: isRTL ? "8px 34px 8px 12px" : "8px 12px 8px 34px",
                  border: "1px solid #cbd5e1",
                  background: "#ffffff",
                  color: "#101d35",
                  fontSize: "0.85rem",
                  width: 220,
                  outline: "none",
                }}
              />
            </div>
          </div>
          <span className="bbm-head-rule" aria-hidden="true" />
        </header>

        {!featured ? (
          <p
            style={{
              padding: "48px 0",
              textAlign: "center",
              color: "#64748b",
              fontSize: "1rem",
            }}
          >
            {t.noResultsLabel}
          </p>
        ) : null}

        {featured && (
          <article className="bbm-featured">
            <Link href={`/blog/${featured.slug}`} className="bbm-feat-media">
              <img src={featured.image} alt={featured.title} />
            </Link>

            <div className="bbm-feat-copy">
              <div className="bbm-feat-meta">
                <span className="bbm-cat">{featured.category}</span>
                <span>·</span>
                <span>{featured.date}</span>
                <span>·</span>
                <span>{featured.readTime}</span>
              </div>

              <h3
                className="bbm-feat-title"
                onClick={() => router.push(`/blog/${featured.slug}`)}
                style={{ cursor: "pointer" }}
              >
                {featured.title}
              </h3>
              <p className="bbm-feat-excerpt">{featured.excerpt}</p>

              <Link href={`/blog/${featured.slug}`} className="bbm-read-link">
                <span>{t.readArticle}</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                />
              </Link>
            </div>
          </article>
        )}

        <div className="bbm-grid">
          {visibleRest.map((post) => (
            <article key={post.id} className="bbm-card">
              <Link href={`/blog/${post.slug}`} className="bbm-card-media">
                <img src={post.image} alt={post.title} loading="lazy" />
              </Link>

              <div className="bbm-card-meta">
                <span className="bbm-cat">{post.category}</span>
                <span>{post.date}</span>
              </div>

              <h3
                className="bbm-card-title"
                onClick={() => router.push(`/blog/${post.slug}`)}
                style={{ cursor: "pointer" }}
              >
                {post.title}
              </h3>
              <p className="bbm-card-excerpt">{post.excerpt}</p>

              <div className="bbm-card-foot">
                <span className="bbm-card-rule" aria-hidden="true" />
                <Link href={`/blog/${post.slug}`} className="bbm-read-link">
                  <span>{t.readArticle}</span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                  />
                </Link>
                <span className="bbm-readtime">{post.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
