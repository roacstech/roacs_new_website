import { Hero } from "@/components/home/Hero";
import { ModernizeBusinessBanner } from "@/components/home/ModernizeBusinessBanner";
import { ServicesEditorialDial } from "@/components/home/ServicesEditorialDial";
import { ServicesHoverGrid } from "@/components/home/ServicesHoverGrid";
import { GlobalPresenceSection } from "@/components/home/GlobalPresenceSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { IndustriesShowcaseStrip } from "@/components/home/IndustriesShowcaseStrip";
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

      {/* 3. Editorial Capabilities Showcase ("What We Do") */}
      <SectionScrollCurtain
        prevBackground="linear-gradient(90deg, #E89D34 0%, #F4B34C 55%, #F8C66D 100%)"
        lineTheme="light"
        zIndex={3}
      >
        <ServicesEditorialDial />
      </SectionScrollCurtain>

      {/* 3b. 8-Service Full-Grid Hover Showcase */}
      <div style={{ position: "relative", zIndex: 3 }}>
        <ServicesHoverGrid />
      </div>

      {/* 3c. Global Presence World Map */}
      <div style={{ position: "relative", zIndex: 3 }}>
        <GlobalPresenceSection />
      </div>

      {/* 4. Industries We Work With */}
      <div style={{ position: "relative", zIndex: 4 }}>
        <IndustriesShowcaseStrip />
      </div>

      {/* 5. Case Studies ("Work That Moves Numbers") */}
      <div style={{ position: "relative", zIndex: 5 }}>
        <CaseStudiesSection />
      </div>

      {/* 5b. Why Choose Us + Testimonial Carousel + 2x2 Cards (Curtain Background) */}
      <div style={{ position: "relative", zIndex: 5 }}>
        <WhyChooseUsSection />
      </div>

      {/* 6. Latest Insights (Editorial Asymmetric Layout) */}
      <div style={{ position: "relative", zIndex: 6 }}>
        <HomeInsightsSection />
      </div>

      {/* 7. Bottom CTA Curtain Banner */}
      <div style={{ position: "relative", zIndex: 7 }}>
        <HomeCTACurtain />
      </div>
    </div>
  );
}
