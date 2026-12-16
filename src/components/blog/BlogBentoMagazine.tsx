"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { blogPostsData } from "@/data/blogs";
import { useLanguage } from "@/lib/i18n";
import { BLOGS_PAGE_TRANSLATIONS } from "@/lib/translations/blogsPage";
import "./BlogBentoMagazine.css";

export function BlogBentoMagazine() {
  const sectionRef = useRef<HTMLElement>(null);
  const { locale, isRTL } = useLanguage();
  const t = BLOGS_PAGE_TRANSLATIONS[locale].magazine;
  const postMeta = BLOGS_PAGE_TRANSLATIONS[locale].posts;
  const localizedPosts = blogPostsData.map((p) => ({
    ...p,
    ...(postMeta[p.slug] ?? {}),
  }));
  const [featured, ...rest] = localizedPosts;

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
          <p className="bbm-count">{localizedPosts.length} {t.articlesLabel}</p>
          <span className="bbm-head-rule" aria-hidden="true" />
        </header>

        {featured && (
          <Link href={`/blog/${featured.slug}`} className="bbm-featured">
            <div className="bbm-feat-media">
              <img src={featured.image} alt={featured.title} />
            </div>

            <div className="bbm-feat-copy">
              <div className="bbm-feat-meta">
                <span className="bbm-cat">{featured.category}</span>
                <span>·</span>
                <span>{featured.date}</span>
                <span>·</span>
                <span>{featured.readTime}</span>
              </div>

              <h3 className="bbm-feat-title">{featured.title}</h3>
              <p className="bbm-feat-excerpt">{featured.excerpt}</p>

              <span className="bbm-read-link">
                <span>{t.readArticle}</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                />
              </span>
            </div>
          </Link>
        )}

        <div className="bbm-grid">
          {rest.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="bbm-card">
              <div className="bbm-card-media">
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>

              <div className="bbm-card-meta">
                <span className="bbm-cat">{post.category}</span>
                <span>{post.date}</span>
              </div>

              <h3 className="bbm-card-title">{post.title}</h3>
              <p className="bbm-card-excerpt">{post.excerpt}</p>

              <div className="bbm-card-foot">
                <span className="bbm-card-rule" aria-hidden="true" />
                <span className="bbm-read-link">
                  <span>{t.readArticle}</span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                  />
                </span>
                <span className="bbm-readtime">{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
