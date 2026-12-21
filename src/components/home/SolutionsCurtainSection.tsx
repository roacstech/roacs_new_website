"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const CARD_META = [
  {
    image: "/images/solutions/industries-v5.png",
    href: "/industries",
  },
  {
    image: "/images/solutions/services-real.png",
    href: "/services",
  },
  {
    image: "/images/solutions/platforms-pro.png",
    href: "/material-management",
  },
];

export function SolutionsStickyBg() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "sticky",
        top: 0,
        height: "100vh",
        marginBottom: "-100vh",
        overflow: "hidden",
        zIndex: 1,
        pointerEvents: "none",
      }}
    >
      <Image
        src="/images/home/building.webp"
        alt="Modern enterprise architecture background"
        fill
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 20, 36, 0.74) 0%, rgba(16, 29, 53, 0.68) 50%, rgba(11, 20, 36, 0.84) 100%)",
        }}
      />
    </div>
  );
}

export function SolutionsCurtainSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isCentered, setIsCentered] = useState(false);
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].solutionsCurtain;
  const SOLUTION_CARDS = t.cards.map((card, idx) => ({
    ...card,
    ...CARD_META[idx],
  }));

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest >= 0.35 && !isCentered) {
      setIsCentered(true);
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-label={t.ariaLabel}
      style={{
        position: "relative",
        zIndex: 2,
        backgroundColor: "transparent",
        color: "#FFFFFF",
      }}
    >
      {/* Scrolling Content & Cards Over Sticky Curtain */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "clamp(5rem, 10vh, 7.5rem) clamp(1.25rem, 4vw, 3rem)",
        }}
      >
        <motion.h2
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          animate={
            shouldReduceMotion || isCentered
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 28 }
          }
          transition={{ duration: 0.95, delay: 0.05, ease: EASE }}
          style={{
            fontFamily: 'var(--font-bona-nova), Georgia, serif',
            fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
            fontWeight: 400,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
            margin: "0 0 clamp(1.75rem, 3vw, 2.5rem) 0",
          }}
        >
          {t.heading}
        </motion.h2>

        <div className="sol-cards-grid">
          {SOLUTION_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 44 }
              }
              animate={
                shouldReduceMotion || isCentered
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 44 }
              }
              transition={{
                duration: 1.0,
                delay: 0.45 + idx * 0.35,
                ease: EASE,
              }}
              style={{ display: "flex" }}
            >
              <Link
                href={card.href}
                className="sol-card"
                style={{ textDecoration: "none", color: "#101D35" }}
              >
                <div className="sol-card-media">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 960px) 100vw, 32vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div className="sol-card-body">
                  <div>
                    <h3 className="sol-card-title">{card.title}</h3>
                    <p className="sol-card-desc">{card.description}</p>
                  </div>
                  <span className="sol-card-btn">
                    <span>{card.ctaLabel}</span>
                    <ArrowRight size={15} strokeWidth={1.75} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .sol-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(1.25rem, 2.2vw, 2rem);
          align-items: stretch;
        }

        .sol-card {
          display: flex;
          flex-direction: column;
          width: 100%;
          background-color: #ffffff;
          border: none;
          box-shadow: 0 22px 48px rgba(11, 20, 36, 0.28);
          overflow: hidden;
        }

        .sol-card-media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #0b1424;
        }

        .sol-card-media img {
          transform: scale(1.1);
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .sol-card:hover .sol-card-media img {
          transform: scale(1);
        }

        .sol-card-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: clamp(1.4rem, 2.2vw, 1.85rem);
          justify-content: space-between;
          gap: 1.5rem;
        }

        .sol-card-title {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(1.35rem, 1.9vw, 1.65rem);
          font-weight: 500;
          line-height: 1.25;
          letter-spacing: -0.015em;
          color: #101d35;
          margin: 0 0 0.5rem 0;
        }

        .sol-card-desc {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(0.86rem, 0.98vw, 0.94rem);
          line-height: 1.5;
          color: #475569;
          margin: 0;
        }

        .sol-card-btn {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          gap: 0.65rem;
          padding: 0.65rem 1.15rem;
          border: 1px solid #101d35;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 0.85rem;
          font-weight: 500;
          color: #101d35;
          background: transparent;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }

        .sol-card:hover .sol-card-btn {
          background-color: #101d35;
          border-color: #101d35;
          color: #ffffff;
        }

        .sol-card-btn svg {
          transition: transform 0.25s ease;
        }

        .sol-card:hover .sol-card-btn svg {
          transform: translateX(3px);
        }

        html[dir="rtl"] .sol-card-btn svg {
          transform: scaleX(-1);
        }

        html[dir="rtl"] .sol-card:hover .sol-card-btn svg {
          transform: scaleX(-1) translateX(3px);
        }

        @media (max-width: 960px) {
          .sol-cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
