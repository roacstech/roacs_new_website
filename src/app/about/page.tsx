import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { Counter } from "@/components/common/Counter";
import { constructMetadata } from "@/lib/metadata";
import { CoreValuesShowcase } from "@/components/about/CoreValuesShowcase";
import { LogoCloudSection } from "@/components/home/LogoCloudSection";
import { DeliveryPipeline } from "@/components/about/DeliveryPipeline";
import { LensWord } from "@/components/about/LensWord";
import { AboutImageScaleHero } from "@/components/about/AboutImageScaleHero";
import { ScrollFillStatement } from "@/components/about/ScrollFillStatement";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import "./about.css";
import { AboutCta } from "@/components/about/AboutCta";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = constructMetadata({
  title: "About Us | Roacs Corporation",
  description:
    "Roacs Corporation is a team of senior engineers delivering software engineering, cloud services, and IT consulting for enterprises in India, the United States, and worldwide.",
  path: "/about",
});

const stats = [
  { value: "50+", label: "Enterprise clients" },
  { value: "100+", label: "Production deployments" },
  { value: "40+", label: "Senior engineers" },
  { value: "99.9%", label: "System reliability" },
];

const principles = [
  {
    title: "Commercial focus",
    text: "Every engagement ties back to a business result: faster operations, lower cost, and a measurable return on your technology spend.",
    href: "/services",
    cta: "See industry solutions",
  },
  {
    title: "Built to scale",
    text: "We design modular systems that solve today's problem and keep working as your users, data, and teams grow.",
    href: "/services",
    cta: "See how we build",
  },
  {
    title: "Secure by default",
    text: "Security reviews, tested releases, and monitored infrastructure protect your uptime and your critical data.",
    href: "/services",
    cta: "See our standards",
  },
];

const story = [
  {
    title: "Our story",
    text: "We started with a simple goal: make complex technology accessible and scalable. Today Roacs is an international engineering partner for organizations that want to lead their markets.",
  },
  {
    title: "Governance",
    text: "Our approach rests on three commitments: people first, engineering confidence, and ethical digital governance.",
  },
  {
    title: "Engineering culture",
    text: "Peer code reviews, continuous learning, and honest problem-solving shape how our specialists build enterprise software.",
  },
];

export default function AboutPage() {
  return (
    <div className={`ab ${display.variable} ${body.variable}`}>
      <AboutImageScaleHero />

      <LogoCloudSection />

      {/* CURTAIN STACK: Sticky Full-Screen Image pinned behind Who We Are (A) & Delivery Pipeline (B) */}
      <div style={{ position: "relative", overflow: "clip" }}>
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
            src="/images/home/engineering-split.png"
            alt="Roacs engineering studio and collaborative workspace"
            fill
            quality={100}
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>

        {/* WHO WE ARE (opens curtain) */}
        <section className="ab-sec" style={{ position: "relative", zIndex: 3, backgroundColor: "#F6F5F1" }}>
        <Container wide>
          <div className="ab-pad">
            <div className="ab-who">
              <div>
                <p className="ab-kicker">Who we are</p>
                <ScrollFillStatement text="We are a software company that turns complex business problems into simple, dependable systems. Our team combines creativity, technology, and strategy to build products that are efficient, scalable, and easy to use, and we stay with them as they grow." />
              </div>

              <div className="ab-ledger" aria-label="Roacs in numbers">
                {stats.map((s, i) => (
                  <div className="ab-ledger-row" key={s.label}>
                    <span className="ab-ledger-n"><Counter value={s.value} duration={1.6} delay={i * 0.1} /></span>
                    <span className="ab-ledger-l">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ab-pano" style={{ display: "none" }} />
          </div>
        </Container>
      </section>

        <div style={{ position: "relative", zIndex: 2, height: "85vh", pointerEvents: "none" }} />

        {/* DELIVERY PIPELINE (interactive, closes curtain) */}
        <section
          className="ab-sec"
          style={{
            position: "relative",
            zIndex: 4,
            backgroundColor: "#F6F5F1",
            color: "#101D35",
          }}
        >
        <Container wide>
          <div className="ab-pad">
            <p className="ab-kicker">How we deliver</p>
            <h2 className="ab-h2" style={{ maxWidth: "18ch" }}>From first conversation to a system that scales.</h2>
            <p className="ab-body" style={{ marginTop: "1.5rem" }}>
  Every project follows the same five stages, led by senior engineers. Scroll to watch a system take shape.
</p>
            <DeliveryPipeline />
          </div>
        </Container>
      </section>
      </div>

      {/* PRINCIPLES */}
      <section className="ab-sec ab-paper">
        <Container wide>
          <div className="ab-pad">
            <p className="ab-kicker">What makes us different</p>
            <h2 className="ab-h2" style={{ maxWidth: "20ch" }}>Software that gives you an edge and keeps it.</h2>

            <div className="ab-acc">
              {principles.map((p, i) => (
                <details key={p.title} open={i === 0} {...({ name: "ab-principle" } as object)}>
                  <summary>
                    <h3>{p.title}</h3>
                    <span className="ab-plus" aria-hidden><Plus size={22} /></span>
                  </summary>
                  <div className="ab-acc-body">
                    <p>{p.text}</p>
                    <Link href={p.href} className="ab-textlink">
                      {p.cta} <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* MISSION & VISION */}
      <section className="ab-mv" aria-label="Mission and vision">
        <div className="ab-mv-col light">
          <LensWord text="Mission" fillColor="#0B1020" ringColor="rgba(11, 16, 32, 0.45)" />
          <h2 style={{ fontSize: "1.6rem" }}>Our mission</h2>
          <p className="lead">
            Empower businesses with technology that is scalable, reliable, and easy to use, so they work more
            efficiently, serve users better, and grow for the long term.
          </p>
          <ul>
            <li>Streamline business processes with custom automation</li>
            <li>Engineer modular systems built for continuous scale</li>
            <li>Deliver measurable return on technology investment</li>
          </ul>
        </div>
        <div className="ab-mv-col dark">
          <LensWord text="Vision" fillColor="#FFFFFF" ringColor="rgba(255, 255, 255, 0.55)" />
          <h2 style={{ fontSize: "1.6rem" }}>Our vision</h2>
          <p className="lead">
            Become a trusted global technology partner that helps businesses adapt, grow, and succeed in a
            fast-changing digital world.
          </p>
          <ul>
            <li>Be the preferred partner for complex digital architectures</li>
            <li>Set a global standard for transparent code delivery</li>
            <li>Drive digital transformation in emerging and established markets</li>
          </ul>
        </div>
      </section>

      {/* CORE VALUES (existing component) */}
      <CoreValuesShowcase />

      {/* STORY */}
      <section className="ab-sec">
        <Container wide>
          <div className="ab-story ab-pad">
            <div className="ab-story-stick">
              <p className="ab-kicker">Our commitment</p>
              <h2 className="ab-h2">Enterprise value through modern engineering.</h2>
              <p className="ab-body" style={{ marginTop: "1.5rem" }}>
                We build SaaS platforms, web applications, and enterprise systems that streamline operations, reduce
                technical debt, and scale efficiently. We work with enterprises and high-growth startups in India,
                the United States, and international markets.
              </p>
            </div>
            <div>
              {story.map((s) => (
                <div className="ab-story-row" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
     <AboutCta />
    </div>
  );
}