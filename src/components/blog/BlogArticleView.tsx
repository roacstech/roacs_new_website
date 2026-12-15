"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { BlogPost } from "@/data/blogs";
import "./BlogArticleView.css";

interface BlogArticleViewProps {
  post: BlogPost;
  prevPost: BlogPost;
  nextPost: BlogPost;
}

export function BlogArticleView({ post, prevPost, nextPost }: BlogArticleViewProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);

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
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Engineering Blog</span>
          </Link>

          <div className="bav-meta-top bav-reveal">
            <span className="bav-cat">{post.category}</span>
            <span className="bav-dot" aria-hidden="true" />
            <span className="bav-meta-item">{post.date}</span>
            <span className="bav-dot" aria-hidden="true" />
            <span className="bav-meta-item">{post.readTime}</span>
          </div>

          <h1 className="bav-title bav-reveal">{post.title}</h1>
          <p className="bav-excerpt bav-reveal">{post.excerpt}</p>

          <div className="bav-author-row bav-reveal">
            <div>
              <p className="bav-author-name">{post.author}</p>
              <p className="bav-author-role">{post.authorRole}</p>
            </div>

            <div className="bav-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="bav-tag">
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
            {post.sections.map((section) => (
              <section key={section.heading} className="bav-section">
                <h2 className="bav-h2">{section.heading}</h2>

                {section.paragraphs.map((paragraph, i) => (
                  <p key={i} className="bav-p">
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="bav-list">
                    {section.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.codeSnippet && (
                  <div className="bav-code-block">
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

          <aside className="bav-side" aria-label="Key Takeaways">
            <h3 className="bav-side-title">Key Takeaways</h3>
            <ul className="bav-takeaways">
              {post.keyTakeaways.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <Link href="/contact" className="bav-side-cta">
              <span>Discuss this architecture</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </aside>
        </div>

        <nav className="bav-nav" aria-label="More blog articles">
          <Link href={`/blog/${prevPost.slug}`} className="bav-nav-link">
            <span className="bav-nav-label">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Previous Article</span>
            </span>
            <span className="bav-nav-title">{prevPost.title}</span>
          </Link>

          <Link href={`/blog/${nextPost.slug}`} className="bav-nav-link is-next">
            <span className="bav-nav-label">
              <span>Next Article</span>
              <ArrowRight size={14} aria-hidden="true" />
            </span>
            <span className="bav-nav-title">{nextPost.title}</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
