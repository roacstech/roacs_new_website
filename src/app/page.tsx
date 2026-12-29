import type { Metadata } from "next";
import {
  constructMetadata,
  generateFaqSchema,
  generateItemListSchema,
  generateLocalBusinessSchema,
} from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";
import { servicesData } from "@/data/services";
import { Hero } from "@/components/home/Hero";
import { ModernizeBusinessBanner } from "@/components/home/ModernizeBusinessBanner";
import { LatestHighlightsSection } from "@/components/home/LatestHighlightsSection";
import {
  SolutionsCurtainSection,
  SolutionsStickyBg,
} from "@/components/home/SolutionsCurtainSection";
import { EngineeringSplitSection } from "@/components/home/EngineeringSplitSection";
import { GlobalPresenceSection } from "@/components/home/GlobalPresenceSection";
import { HOME_SEO_FAQS, HomeSeoFaqSection } from "@/components/home/HomeSeoFaqSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { HomeInsightsSection } from "@/components/home/HomeInsightsSection";
import { HomeCTACurtain } from "@/components/home/HomeCTACurtain";
import { SectionScrollCurtain } from "@/components/home/SectionScrollCurtain";
import { getPublishedInsights } from "@/lib/content/insights";
import { getPublishedCaseStudies } from "@/lib/content/caseStudies";

export const dynamic = "force-dynamic";

export const metadata: Metadata = constructMetadata({
  title: "Custom Software & AI Development Company | Roacs Corporation",
  description:
    "Roacs Corporation builds custom software, AI systems and Flutter apps for clients across the USA, Canada, Latin America, UAE, Africa, Singapore and Malaysia.",
  path: "/",
  keywords: [
    "Custom Software Development Company",
    "AI Development Company",
    "Enterprise AI Solutions",
    "Flutter App Development",
    "IT Staff Augmentation India",
    "Roacs Corporation",
  ],
});

export default async function HomePage() {
  const [insights, caseStudies] = await Promise.all([
    getPublishedInsights(),
    getPublishedCaseStudies(),
  ]);

  const homeJsonLd = generateItemListSchema({
    name: "Roacs Corporation Software Development & AI Services",
    items: servicesData.slice(0, 8).map((s) => ({
      name: s.title,
      path: `/services/${s.slug}`,
    })),
  });
  const professionalServiceJsonLd = generateLocalBusinessSchema();
  const homeFaqJsonLd = generateFaqSchema(HOME_SEO_FAQS);

  return (
    <div data-home-page="true" style={{ display: "contents" }}>
      <JsonLd data={homeJsonLd} />
      <JsonLd data={professionalServiceJsonLd} />
      <JsonLd data={homeFaqJsonLd} />
      {/* 1 & 2. Hero + AI Digital Modernization Banner */}
      <div style={{ position: "relative" }}>
        <Hero />
        <ModernizeBusinessBanner />
      </div>

      {/* 2b, 2c & 5. Curtain Stack: Latest Highlights opens sticky bg, cards scroll, Case Studies closes */}
      <div style={{ position: "relative", zIndex: 3 }}>
        <SolutionsStickyBg />

        <div style={{ position: "relative", zIndex: 3 }}>
          <SectionScrollCurtain
            prevBackground="linear-gradient(90deg, #E89D34 0%, #F4B34C 55%, #F8C66D 100%)"
            lineTheme="light"
            zIndex={3}
          >
            <LatestHighlightsSection />
          </SectionScrollCurtain>
        </div>

        <SolutionsCurtainSection />

        <div style={{ position: "relative", zIndex: 4 }}>
          <CaseStudiesSection studies={caseStudies} />
        </div>
      </div>

      {/* 5b. Why Choose Us + Testimonial Carousel + 2x2 Cards (Curtain Background) */}
      <div style={{ position: "relative", zIndex: 5 }}>
        <WhyChooseUsSection />
      </div>

      {/* 6. Latest Insights (Editorial Asymmetric Layout) */}
      <div style={{ position: "relative", zIndex: 6 }}>
        <HomeInsightsSection items={insights} />
      </div>

      {/* 6b. Engineering Split-Reveal Section */}
      <EngineeringSplitSection />

      {/* 6c. Global Presence World Map (scrolls up to open the sticky CTA curtain) */}
      <div
        style={{
          position: "relative",
          zIndex: 7,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 18px 45px rgba(10, 15, 28, 0.08)",
        }}
      >
        <GlobalPresenceSection />
        <HomeSeoFaqSection />
      </div>

      {/* 7. Bottom CTA Curtain (only image sticky, text scrolls normally, closed by Contact Us) */}
      <HomeCTACurtain />
    </div>
  );
}
