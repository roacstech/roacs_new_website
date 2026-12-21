"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { blogPostsData } from "@/data/blogs";
import "./BlogEditorialIndex.css";

const ALL_CATEGORY = "All";

export function BlogEditorialIndex() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);
  const quickRotate = useRef<gsap.QuickToFunc | null>(null);
  const lastMouseX = useRef(0);

  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const categories = useMemo(
    () => [ALL_CATEGORY, ...Array.from(new Set(blogPostsData.map((p) => p.category)))],
    []
  );

  const filteredPosts = useMemo(
    () =>
      activeCategory === ALL_CATEGORY
        ? blogPostsData
        : blogPostsData.filter((post) => post.category === activeCategory),
    [activeCategory]
  );

  // Floating preview cursor tracking with GSAP quickTo
  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;

    quickX.current = gsap.quickTo(preview, "x", { duration: 0.45, ease: "power3.out" });
    quickY.current = gsap.quickTo(preview, "y", { duration: 0.45, ease: "power3.out" });
    quickRotate.current = gsap.quickTo(preview, "rotation", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - lastMouseX.current;
      lastMouseX.current = e.clientX;
      const tilt = gsap.utils.clamp(-6, 6, dx * 0.16);

      quickX.current?.(e.clientX + 24);
      quickY.current?.(e.clientY - 24);
      quickRotate.current?.(tilt);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Show/hide floating preview smoothly
  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;

    if (hoveredId) {
      gsap.to(preview, {
        opacity: 1,
        scale: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    } else {
      gsap.to(preview, {
        opacity: 0,
        scale: 0.72,
        rotation: 0,
        duration: 0.25,
        ease: "power2.in",
        overwrite: "auto",
      });
    }
  }, [hoveredId]);

  // ScrollTrigger kinetic heading & row reveals
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelector(".bei-heading");
      if (heading) {
        gsap.fromTo(
          heading,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      const rows = gsap.utils.toArray<HTMLElement>(".bei-row");
      rows.forEach((row, i) => {
        gsap.fromTo(
          row,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: i * 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 92%",
              once: true,
            },
          }
        );

        const rule = row.querySelector(".bei-rule");
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.85,
              ease: "expo.out",
              scrollTrigger: {
                trigger: row,
                start: "top 92%",
                once: true,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      ref={sectionRef}
      id="all-articles"
      className="bei-section"
      aria-labelledby="bei-heading"
    >
      <div className="bei-wrap">
        <header className="bei-head">
          <div>
            <p className="bei-kicker">
              <span className="bei-kicker-dot" aria-hidden="true" />
              <span>Engineering Journal</span>
            </p>
            <div className="bei-title-mask">
              <h2 id="bei-heading" className="bei-heading">
                Built &amp; Written
                <br />
                in Production.
              </h2>
            </div>
          </div>

          <p className="bei-lead">
            Hover any entry to preview. Click to read the full architecture note, code snippets, and deployment checklist authored by our engineering teams.
          </p>
        </header>

        <div className="bei-filter-bar">
          <div className="bei-tabs" role="toolbar" aria-label="Filter articles by topic">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setHoveredId(null);
                  setActiveCategory(cat);
                }}
                className={`bei-tab${activeCategory === cat ? " is-active" : ""}`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="bei-count" aria-live="polite">
            {String(filteredPosts.length).padStart(2, "0")} Entries
          </p>
        </div>

        <div
          className={`bei-list${hoveredId ? " has-hover" : ""}`}
          onMouseLeave={() => setHoveredId(null)}
        >
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className={`bei-row${hoveredId === post.id ? " is-hovered" : ""}`}
              onMouseEnter={() => setHoveredId(post.id)}
              onFocus={() => setHoveredId(post.id)}
              onBlur={() => setHoveredId(null)}
            >
              <span className="bei-num">{post.num}</span>

              <div className="bei-main">
                <img
                  src={post.image}
                  alt={post.title}
                  className="bei-mobile-thumb"
                  loading="lazy"
                />
                <h3 className="bei-row-title">{post.title}</h3>
                <p className="bei-row-excerpt">{post.excerpt}</p>
              </div>

              <div className="bei-right">
                <div className="bei-meta">
                  <span className="bei-cat">{post.category}</span>
                  <span className="bei-date">
                    {post.date} · {post.readTime}
                  </span>
                </div>
                <span className="bei-circle" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </div>

              <span className="bei-rule" aria-hidden="true" />
              <span className="bei-rule-active" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>

      {/* Mouse-following floating preview card */}
      <div ref={previewRef} className="bei-preview" aria-hidden="true">
        {blogPostsData.map((post) => (
          <img
            key={post.id}
            src={post.image}
            alt={post.title}
            className={hoveredId === post.id ? "is-active" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
