"use client";

import React, { useState } from "react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { SITE_MISC_TRANSLATIONS } from "@/lib/translations/siteMisc";

export function FaqSection() {
  const { locale, isRTL } = useLanguage();
  const fp = SITE_MISC_TRANSLATIONS[locale].faqPage;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="section section-subtle" id="faq">
      <Container wide>
        <Reveal delay={0.1}>
          <SectionHeading
            eyebrow={fp.sectionEyebrow}
            eyebrowVariant="tech"
            title={fp.sectionTitle}
            description={fp.sectionDesc}
            align="center"
          />
        </Reveal>

        <div style={{ maxWidth: "880px", margin: "0 auto" }}>
          {/* Interactive Accordion */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {fp.items.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={idx} delay={0.1 + idx * 0.05}>
                  <div
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid",
                      borderColor: isOpen ? "var(--color-primary-navy)" : "var(--border-light)",
                      borderRadius: "var(--radius-md)",
                      boxShadow: isOpen ? "var(--shadow-md)" : "var(--shadow-sm)",
                      overflow: "hidden",
                      transition: "all var(--transition-fast)",
                    }}
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      style={{
                        width: "100%",
                        padding: "1.25rem 1.5rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "1rem",
                        textAlign: "start",
                        backgroundColor: "transparent",
                        cursor: "pointer",
                      }}
                      aria-expanded={isOpen}
                    >
                      <span
                        style={{
                          fontSize: "1.025rem",
                          fontWeight: 700,
                          color: isOpen ? "var(--color-brand-accent)" : "var(--color-primary-navy)",
                          lineHeight: 1.4,
                        }}
                      >
                        {faq.question}
                      </span>
                      <div
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          backgroundColor: isOpen ? "var(--color-brand-accent)" : "rgba(16, 29, 53, 0.06)",
                          color: isOpen ? "#FFFFFF" : "var(--color-primary-navy)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          transition: "all var(--transition-fast)",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        <ChevronDown size={16} />
                      </div>
                    </button>

                    {isOpen && (
                      <div
                        style={{
                          padding: "0 1.5rem 1.5rem 1.5rem",
                          fontSize: "0.95rem",
                          lineHeight: 1.65,
                          color: "var(--color-text-secondary)",
                          borderTop: "1px solid rgba(16, 29, 53, 0.06)",
                          paddingTop: "1rem",
                        }}
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Consultation CTA Banner */}
          <Reveal delay={0.3}>
            <div
              style={{
                backgroundColor: "var(--color-primary-navy)",
                color: "#FFFFFF",
                padding: "2rem 2.25rem",
                borderRadius: "var(--radius-md)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "var(--shadow-md)",
                marginTop: "2.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1.5rem",
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: "1 1 320px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <HelpCircle size={20} color="var(--color-brand-accent)" />
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#FFFFFF", margin: 0 }}>
                    {fp.bannerTitle}
                  </h4>
                </div>
                <p style={{ fontSize: "0.925rem", color: "var(--color-muted-blue)", lineHeight: 1.6, margin: 0 }}>
                  {fp.bannerDesc}
                </p>
              </div>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  backgroundColor: "var(--color-brand-accent)",
                  color: "#FFFFFF",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  padding: "0.75rem 1.5rem",
                  borderRadius: "var(--radius-sm)",
                  textDecoration: "none",
                  boxShadow: "0 4px 14px rgba(168, 16, 16, 0.3)",
                  whiteSpace: "nowrap",
                }}
                className="btn-primary"
              >
                <span>{fp.bannerBtn}</span>
                <ArrowRight size={16} style={isRTL ? { transform: "scaleX(-1)" } : undefined} />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
