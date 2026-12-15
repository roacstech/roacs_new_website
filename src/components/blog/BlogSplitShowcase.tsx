"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { blogPostsData } from "@/data/blogs";
import "./BlogSplitShowcase.css";

export function BlogSplitShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeIdxRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);

  const transitionTo = useCallback((nextIdx: number) => {
    const prevIdx = activeIdxRef.current;
    if (nextIdx === prevIdx) return;

    const prevEl = slideRefs.current[prevIdx];
    const nextEl = slideRefs.current[nextIdx];
    if (!nextEl) return;

    const goingDown = nextIdx > prevIdx;
    activeIdxRef.current = nextIdx;
    setActiveIdx(nextIdx);

    gsap.killTweensOf([prevEl, nextEl]);

    gsap.set(nextEl, {
      zIndex: 3,
      opacity: 1,
      clipPath: goingDown
        ? "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
        : "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
    });

    const nextImg = nextEl.querySelector("img");
    if (nextImg) {
      gsap.fromTo(
        nextImg,
        { scale: 1.12 },
        { scale: 1.02, duration: 0.95, ease: "expo.out" }
      );
    }

    gsap.to(nextEl, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 0.85,
      ease: "expo.inOut",
      onComplete: () => {
        slideRefs.current.forEach((el, idx) => {
          if (!el) return;
          if (idx === nextIdx) {
            gsap.set(el, { zIndex: 2, opacity: 1 });
          } else {
            gsap.set(el, { zIndex: 1, opacity: 0 });
          }
        });
      },
    });
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray<HTMLElement>(".bss-chapter");
      chapters.forEach((chapter, idx) => {
        ScrollTrigger.create({
          trigger: chapter,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => transitionTo(idx),
          onEnterBack: () => transitionTo(idx),
        });
      });

      gsap.from(".bss-mast-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [transitionTo]);

  const activePost = blogPostsData[activeIdx] ?? blogPostsData[0];

  const scrollToChapter = (idx: number) => {
    const el = document.getElementById(`blog-chapter-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    transitionTo(idx);
  };

  return (
    <section
      ref={sectionRef}
      id="all-articles"
      className="bss-section"
      aria-labelledby="bss-heading"
    >
      <div className="bss-wrap">
        <header className="bss-mast">
          <div className="bss-mast-reveal">
            <h2 id="bss-heading" className="bss-heading">
              <span className="bss-sand-mark">Engineering</span>
              <span>Journal</span>
            </h2>
            <div className="bss-accent-bars" aria-hidden="true">
              <span className="bss-bar-sand" />
              <span className="bss-bar-navy" />
            </div>
          </div>

          <p className="bss-mast-note bss-mast-reveal">
            Scroll through our seven core engineering dispatches. Each piece pairs real architecture decisions with working code and checklists.
          </p>
        </header>

        <div className="bss-grid">
          {/* Left Sticky Image Stage */}
          <div className="bss-stage-col">
            <div className="bss-stage">
              {blogPostsData.map((post, idx) => (
                <div
                  key={post.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className={`bss-stage-slide${idx === 0 ? " is-initial" : ""}`}
                >
                  <img src={post.image} alt={post.title} />
                </div>
              ))}
            </div>

            <div className="bss-stage-bar">
              <div className="bss-stage-counter">
                {activePost.num}
                <span>/ {String(blogPostsData.length).padStart(2, "0")}</span>
              </div>
              <span className="bss-stage-cat">{activePost.category}</span>
            </div>

            <div className="bss-dots" aria-label="Jump to article">
              {blogPostsData.map((post, idx) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  className={`bss-dot-btn${activeIdx === idx ? " is-active" : ""}`}
                  aria-label={`View article ${post.num}: ${post.category}`}
                />
              ))}
            </div>
          </div>

          {/* Right Scrollable Article Chapters */}
          <div className="bss-chapters">
            {blogPostsData.map((post, idx) => (
              <article
                key={post.id}
                id={`blog-chapter-${idx}`}
                className={`bss-chapter${activeIdx === idx ? " is-active" : ""}`}
                onMouseEnter={() => transitionTo(idx)}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="bss-mobile-img"
                  loading="lazy"
                />

                <div className="bss-chapter-top">
                  <span className="bss-chapter-num">
                    {post.num} — {post.category}
                  </span>
                  <span className="bss-chapter-meta">
                    {post.date} · {post.readTime}
                  </span>
                </div>

                <h3 className="bss-chapter-title">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="bss-chapter-excerpt">{post.excerpt}</p>

                <div className="bss-chapter-foot">
                  <div className="bss-tags">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="bss-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link href={`/blog/${post.slug}`} className="bss-read-btn">
                    <span>Read full article</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
