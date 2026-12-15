"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { blogPostsData } from "@/data/blogs";
import "./BlogEditorialGrid.css";

const ALL_CATEGORY = "All";

export function BlogEditorialGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);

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

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".beg-card");

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 52, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );

        const img = card.querySelector<HTMLImageElement>(".beg-media img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.16 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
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
      className="beg-section"
      aria-labelledby="beg-heading"
    >
      <div className="beg-wrap">
        <header className="beg-header">
          <div>
            <p className="beg-kicker">
              <span className="beg-kicker-bar" aria-hidden="true" />
              <span>Engineering Journal</span>
            </p>
            <h2 id="beg-heading" className="beg-heading">
              Field notes from production.
            </h2>
          </div>

          <p className="beg-subcopy">
            Hands-on architecture guides, AI deployment playbooks, and cloud checklists written by the engineers shipping Roacs platforms.
          </p>
        </header>

        <div className="beg-filters">
          <div className="beg-pills" role="toolbar" aria-label="Filter articles by topic">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`beg-pill${activeCategory === cat ? " is-active" : ""}`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="beg-count" aria-live="polite">
            {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
          </p>
        </div>

        <div className="beg-grid">
          {filteredPosts.map((post, idx) => (
            <Link
              key={post.id}
              href={`/insights/${post.slug}`}
              className={`beg-card${idx % 2 === 1 ? " is-offset" : ""}`}
            >
              <div className="beg-media">
                <span className="beg-num">{post.num}</span>
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>

              <div className="beg-meta">
                <span className="beg-cat">{post.category}</span>
                <span className="beg-date">{post.date}</span>
              </div>

              <h3 className="beg-title">{post.title}</h3>
              <p className="beg-excerpt">{post.excerpt}</p>

              <div className="beg-foot">
                <span className="beg-read">
                  <span>Read article</span>
                  <ArrowUpRight size={15} className="beg-read-arrow" aria-hidden="true" />
                </span>
                <span className="beg-readtime">{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
