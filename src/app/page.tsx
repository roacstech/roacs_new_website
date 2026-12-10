import { Hero } from "@/components/home/Hero";
import { ModernizeBusinessBanner } from "@/components/home/ModernizeBusinessBanner";
import { LatestHighlightsSection } from "@/components/home/LatestHighlightsSection";
import {
  SolutionsCurtainSection,
  SolutionsStickyBg,
} from "@/components/home/SolutionsCurtainSection";
import { EngineeringSplitSection } from "@/components/home/EngineeringSplitSection";
import { GlobalPresenceSection } from "@/components/home/GlobalPresenceSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { HomeInsightsSection } from "@/components/home/HomeInsightsSection";
import { HomeCTACurtain } from "@/components/home/HomeCTACurtain";
import { SectionScrollCurtain } from "@/components/home/SectionScrollCurtain";

export default function HomePage() {
  return (
    <div data-home-page="true" style={{ display: "contents" }}>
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
          <CaseStudiesSection />
        </div>
      </div>

      {/* 5b. Why Choose Us + Testimonial Carousel + 2x2 Cards (Curtain Background) */}
      <div style={{ position: "relative", zIndex: 5 }}>
        <WhyChooseUsSection />
      </div>

      {/* 6. Latest Insights (Editorial Asymmetric Layout) */}
      <div style={{ position: "relative", zIndex: 6 }}>
        <HomeInsightsSection />
      </div>

      {/* 6b. Engineering Split-Reveal Section */}
      <EngineeringSplitSection />

      {/* 6c. Global Presence World Map */}
      <div style={{ position: "relative", zIndex: 6 }}>
        <GlobalPresenceSection />
      </div>

      {/* 7. Bottom CTA Curtain Banner */}
      <div style={{ position: "relative", zIndex: 7 }}>
        <HomeCTACurtain />
      </div>
    </div>
  );
}
