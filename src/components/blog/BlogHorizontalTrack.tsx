"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { blogPostsData } from "@/data/blogs";
import "./BlogHorizontalTrack.css";

export function BlogHorizontalTrack() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 70px",
          end: () => `+=${getScrollAmount() + 260}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress) {
              gsap.set(progress, { scaleX: self.progress });
            }
            const idx = Math.min(
              blogPostsData.length,
              Math.max(1, Math.round(self.progress * (blogPostsData.length - 1)) + 1)
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="all-articles"
      className="bht-section"
      aria-labelledby="bht-heading"
    >
      <div className="bht-viewport">
        <div className="bht-wrap">
          <div className="bht-top">
            <div className="bht-title-group">
              <h2 id="bht-heading" className="bht-heading">
                <span className="bht-sand-mark">Engineering</span>
                <span>Blog</span>
              </h2>
              <div className="bht-accent-bars" aria-hidden="true">
                <span className="bht-bar-sand" />
                <span className="bht-bar-navy" />
              </div>
            </div>

            <p className="bht-subcopy">
              Practical architecture notes, AI system playbooks, and cloud checklists authored by our engineering teams.
            </p>
          </div>
        </div>

        <div className="bht-track-outer">
          <div ref={trackRef} className="bht-track">
            {blogPostsData.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="bht-card">
                <div className="bht-card-media">
                  <span className="bht-card-num">{post.num}</span>
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>

                <div className="bht-card-body">
                  <div className="bht-card-meta">
                    <span className="bht-card-cat">{post.category}</span>
                    <span className="bht-card-date">
                      {post.date} · {post.readTime}
                    </span>
                  </div>

                  <h3 className="bht-card-title">{post.title}</h3>
                  <p className="bht-card-excerpt">{post.excerpt}</p>

                  <div className="bht-card-foot">
                    <span className="bht-read">Read article</span>
                    <span className="bht-read-circle" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="bht-wrap">
          <div className="bht-bottom">
            <span className="bht-hint">Scroll to explore</span>
            <div className="bht-progress-track">
              <div ref={progressRef} className="bht-progress-fill" />
            </div>
            <div className="bht-counter" aria-live="polite">
              {String(activeIndex).padStart(2, "0")}{" "}
              <span>/ {String(blogPostsData.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
