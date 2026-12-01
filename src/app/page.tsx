import { Hero } from "@/components/home/Hero";
import { ServicesEditorialDial } from "@/components/home/ServicesEditorialDial";
import { LogoCloudSection } from "@/components/home/LogoCloudSection";

export default function HomePage() {
  return (
    <div data-home-page="true" style={{ display: "contents" }}>
      {/* 1. Hero Section with Full-Bleed Corporate Video */}
      <Hero />

      {/* 2. Client Logo Cloud */}
      <LogoCloudSection />

      {/* 3. Editorial Rotary Dial Capabilities Showcase */}
      <ServicesEditorialDial />
    </div>
  );
}
