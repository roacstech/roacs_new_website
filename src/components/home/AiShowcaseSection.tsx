"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { ABOUT_PAGE_TRANSLATIONS } from "@/lib/translations/aboutPage";
import "./AiShowcaseSection.css";

const CAPABILITY_HREFS = [
  "/services",
  "/services",
  "/services",
  "/services",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.28,
    },
  },
};

const textRevealVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const headingVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export function AiShowcaseSection() {
  const { locale, isRTL } = useLanguage();
  const s = ABOUT_PAGE_TRANSLATIONS[locale].showcase;

  return (
    <section className="ai-showcase" aria-labelledby="ai-showcase-heading">
      <div className="ai-showcase__watermark" aria-hidden="true">
        <span>{s.watermarkLine1}</span>
        <span>{s.watermarkLine2}</span>
      </div>

      <div className="ai-showcase__container">
        <motion.div
          key={locale}
          className="ai-showcase__content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          <motion.span
            className="ai-showcase__eyebrow"
            variants={textRevealVariants}
          >
            {s.eyebrow}
          </motion.span>
          <motion.h2
            id="ai-showcase-heading"
            className="ai-showcase__title"
            variants={headingVariants}
          >
            {s.titleWords.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                variants={textRevealVariants}
                style={{
                  display: "inline-block",
                  marginInlineEnd: idx < s.titleWords.length - 1 ? "0.28em" : 0,
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>
          <motion.p className="ai-showcase__text" variants={textRevealVariants}>
            {s.body}
          </motion.p>

          <div className="ai-showcase__capabilities">
            {s.capabilities.map((title, idx) => (
              <motion.div key={title} variants={textRevealVariants}>
                <Link href={CAPABILITY_HREFS[idx] ?? "/services"} className="ai-showcase__cap-item">
                  <span className="ai-showcase__cap-title">{title}</span>
                  <ArrowUpRight
                    className="ai-showcase__cap-icon"
                    size={18}
                    style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
