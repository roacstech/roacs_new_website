"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { ProductsMncHero } from "@/components/products/ProductsMncHero";
import { ProductsCtaThree } from "@/components/products/ProductsCtaThree";
import { ProductsCatalogView } from "@/components/products/ProductsCatalogView";
import { useLanguage } from "@/lib/i18n";
import { PRODUCTS_TRANSLATIONS } from "@/lib/translations/productsPage";

export function ProductsPageClient() {
  const { locale, isRTL } = useLanguage();
  const pt = PRODUCTS_TRANSLATIONS[locale] || PRODUCTS_TRANSLATIONS.en;

  return (
    <div style={{ backgroundColor: "#FAF9F6" }}>
      {/* MNC Enterprise Hero (Three.js + GSAP + Motion) */}
      <ProductsMncHero />

      {/* Color-Block Product Mosaic Grid */}
      <section
        id="product-suite"
        style={{
          backgroundColor: "#FAF9F6",
          paddingTop: "clamp(3.75rem, 6vw, 5rem)",
          paddingBottom: "clamp(4.25rem, 7vw, 5.75rem)",
        }}
      >
        <Container wide>
          <div style={{ textAlign: "center", maxWidth: "860px", margin: "0 auto 2.75rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-heading), sans-serif",
                fontSize: "clamp(1.85rem, 3.3vw, 2.55rem)",
                fontWeight: 800,
                color: "#091E42",
                letterSpacing: isRTL ? "0" : "-0.02em",
                lineHeight: isRTL ? 1.32 : 1.2,
                margin: "0 0 0.75rem 0",
              }}
            >
              {pt.catalog.sectionTitle}
            </h2>
            <p
              style={{
                fontSize: "clamp(0.95rem, 1.15vw, 1.04rem)",
                color: "#475569",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              {pt.catalog.sectionSubtitle}
            </p>
          </div>

          <ProductsCatalogView />

          {/* Consultation CTA */}
          <ProductsCtaThree>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3.8vw, 2rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                marginBottom: "1rem",
                lineHeight: 1.28,
              }}
            >
              {pt.catalog.ctaHeading}
            </h2>
            <p
              style={{
                fontSize: "clamp(0.925rem, 2vw, 1.05rem)",
                color: "#E2E8F0",
                maxWidth: "680px",
                margin: "0 auto 2rem auto",
                lineHeight: 1.65,
              }}
            >
              {pt.catalog.ctaBody}
            </p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Button
                href="/contact"
                variant="primary"
                size="md"
                icon={
                  <ArrowRight
                    size={18}
                    style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                  />
                }
              >
                {pt.catalog.ctaButton}
              </Button>
            </div>
          </ProductsCtaThree>
        </Container>
      </section>
    </div>
  );
}
