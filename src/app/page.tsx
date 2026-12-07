import { Hero } from "@/components/home/Hero";
import { ModernizeBusinessBanner } from "@/components/home/ModernizeBusinessBanner";
import { ServicesEditorialDial } from "@/components/home/ServicesEditorialDial";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { IndustriesShowcaseStrip } from "@/components/home/IndustriesShowcaseStrip";
import { HomeInsightsSection } from "@/components/home/HomeInsightsSection";
import { LocationSection } from "@/components/home/LocationSection";
import { SectionScrollCurtain } from "@/components/home/SectionScrollCurtain";
import { HomeSmoothScroll } from "@/components/home/HomeSmoothScroll";

export default function HomePage() {
  return (
    <div data-home-page="true" style={{ display: "contents" }}>
      <HomeSmoothScroll />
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

      {/* 4. Case Studies ("Work That Moves Numbers") */}
      <div style={{ position: "relative", zIndex: 4 }}>
        <CaseStudiesSection />
      </div>

      {/* 5. Industries We Work With (4-Panel Expanding Strip + Horizontal Scroll) */}
      <div style={{ position: "relative", zIndex: 5 }}>
        <IndustriesShowcaseStrip />
      </div>

      {/* 6. Latest Insights (Editorial Asymmetric Layout) */}
      <div style={{ position: "relative", zIndex: 6 }}>
        <HomeInsightsSection />
      </div>

      {/* 7. Our Location (Coimbatore - India) */}
      <div style={{ position: "relative", zIndex: 7 }}>
        <LocationSection />
      </div>
    </div>
  );
}
