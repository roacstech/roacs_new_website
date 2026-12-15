"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { blogPostsData } from "@/data/blogs";
import "./BlogStackedDeck.css";

export function BlogStackedDeck() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      const slots = gsap.utils.toArray<HTMLElement>(".bsd-card-slot");

      slots.forEach((slot, idx) => {
        const card = slot.querySelector<HTMLElement>(".bsd-card");
        const nextSlot = slots[idx + 1];
        if (!card || !nextSlot) return;

        // Subtle physical depth scale & dim as the next card glides over this one
        gsap.to(card, {
          scale: 0.94,
          filter: "brightness(0.92)",
          ease: "none",
          scrollTrigger: {
            trigger: nextSlot,
            start: "top bottom",
            end: "top 180px",
            scrub: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="all-articles"
      className="bsd-section"
      aria-labelledby="bsd-heading"
    >
      <div className="bsd-wrap">
        <header className="bsd-head">
          <div>
            <h2 id="bsd-heading" className="bsd-heading">
              <span className="bsd-sand-mark">Engineering</span>
              <span>Blog</span>
            </h2>
            <div className="bsd-accent-bars" aria-hidden="true">
              <span className="bsd-bar-sand" />
              <span className="bsd-bar-navy" />
            </div>
          </div>

          <p className="bsd-subcopy">
            Seven hands-on engineering guides covering private AI, edge vision, cloud native CI/CD, SaaS architecture, and security.
          </p>
        </header>

        <div className="bsd-deck">
          {blogPostsData.map((post, idx) => (
            <div
              key={post.id}
              className="bsd-card-slot"
              style={{ ["--idx" as string]: idx } as CSSProperties}
            >
              <article className="bsd-card">
                <div className="bsd-media">
                  <span className="bsd-num-badge">{post.num}</span>
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>

                <div className="bsd-body">
                  <div>
                    <div className="bsd-meta">
                      <span className="bsd-cat">{post.category}</span>
                      <span className="bsd-date">
                        {post.date} · {post.readTime}
                      </span>
                    </div>

                    <h3 className="bsd-title">{post.title}</h3>
                    <p className="bsd-excerpt">{post.excerpt}</p>

                    <div className="bsd-tags">
                      {post.tags.map((tag) => (
                        <span key={tag} className="bsd-tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="bsd-cta">
                    <span>Read full article</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
