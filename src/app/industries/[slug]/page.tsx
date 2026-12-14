import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Hanken_Grotesk } from "next/font/google";
import { industriesData } from "@/data/industries";
import { constructMetadata } from "@/lib/metadata";
import { ArrowRight, ShieldCheck, Zap, Layers } from "lucide-react";
import { Reveal, Counter, Parallax, SubNav, type Phase } from "@/components/industries/IndustryEffects";
import DeliveryJourney from "@/components/industries/DeliveryJourney";
import "./industry-detail.css";
import "./delivery-journey.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-sans", weight: ["400", "500", "600", "700"] });

interface IndustryDetailPageProps {
  params: Promise<{ slug: string }>;
}

const sections = [
  { id: "capabilities", label: "Capabilities" },
  { id: "platform", label: "Platform" },
  { id: "delivery", label: "Delivery" },
  { id: "industries", label: "Industries" },
];

const pillars = [
  { icon: ShieldCheck, title: "Enterprise Security", desc: "Role-based access, encrypted data pipelines, and audit-ready compliance." },
  { icon: Zap, title: "High Availability", desc: "Cloud-native architecture engineered for 99.98% uptime under load." },
  { icon: Layers, title: "Modular Scale", desc: "Clean APIs and microservices that evolve with your business." },
];

const steps: Phase[] = [
  { title: "Discover", duration: "1–2 weeks", text: "We map workflows, users and regulatory limits before any code is written, so the build starts on solid ground.",
    points: ["Stakeholder and domain workshops", "Risk and compliance review", "Scoped roadmap and milestones"],
    outputs: ["Requirements brief", "Risk register", "Delivery roadmap"], team: ["Solution architect", "Business analyst"] },
  { title: "Design", duration: "2–3 weeks", text: "Architecture and interface are shaped together so the system fits how your teams actually work.",
    points: ["Reference architecture", "Clickable prototypes tested with users", "Security and access design"],
    outputs: ["Architecture blueprint", "Validated prototype", "Security model"], team: ["Architect", "UX lead", "Security engineer"] },
  { title: "Build", duration: "Iterative sprints", text: "Short release cycles with automated testing keep quality visible at every step.",
    points: ["Cloud-native services and APIs", "Continuous integration and delivery", "Regular demos with your team"],
    outputs: ["Working release every sprint", "Automated test suite", "Release documentation"], team: ["Engineering", "QA", "DevOps"] },
  { title: "Scale", duration: "Ongoing", text: "After launch we monitor, tune and extend the platform as your business grows.",
    points: ["Observability and incident response", "Performance and cost tuning", "Roadmap for new modules"],
    outputs: ["Monitoring dashboards", "Runbooks and SLAs", "Growth roadmap"], team: ["Platform engineers", "Support"] },
];

export async function generateStaticParams() {
  return industriesData.map((ind) => ({ slug: ind.id }));
}

export async function generateMetadata({ params }: IndustryDetailPageProps) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.id === slug);
  if (!industry) return {};
  return constructMetadata({
    title: `${industry.name} Software & Engineering | Roacs Corporation`,
    description: industry.shortDescription,
    path: `/industries/${industry.id}`,
  });
}

export default async function IndustryDetailPage({ params }: IndustryDetailPageProps) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.id === slug);
  if (!industry) notFound();

  return (
    <div className={`x-page ${sans.variable}`}>
      {/* Hero */}
      <section className="x-hero">
        <div className="x-hero-l">
          <nav aria-label="Breadcrumb" className="x-crumbs x-up">
            <Link href="/industries">Industries</Link>
            <span aria-hidden="true">/</span>
            <span>{industry.name}</span>
          </nav>
          <h1 className="x-h1 x-up" style={{ ["--d" as string]: 1 }}>{industry.name}</h1>
          <p className="x-lede x-up" style={{ ["--d" as string]: 2 }}>{industry.shortDescription}</p>
          <div className="x-actions x-up" style={{ ["--d" as string]: 3 }}>
            <Link href="/contact" className="x-btn">Discuss sector requirements <ArrowRight size={16} /></Link>
            <Link href="/industries" className="x-btn ghost">All industries</Link>
          </div>
        </div>

        <div className="x-hero-r">
          <Parallax src={industry.coverImage} alt={industry.name} />
          <div className="x-glance">
            <b><Counter to={industry.focusAreas.length} /></b>
            <span>Focus areas in {industry.name}</span>
            <hr />
            <b><Counter to={99.98} decimals={2} suffix="%" /></b>
            <span>Target uptime under load</span>
          </div>
        </div>
      </section>

      <SubNav sections={sections} title={industry.name} />

      {/* Facts */}
      <section>
        <div className="x-wrap">
          <Reveal>
            <div className="x-facts">
              <div className="x-fact"><b><Counter to={industry.focusAreas.length} /></b><span>Focus areas we engineer for in {industry.name}</span></div>
              <div className="x-fact"><b><Counter to={industriesData.length} /></b><span>Industries served under one engineering standard</span></div>
              <div className="x-fact"><b><Counter to={steps.length} /></b><span>Delivery phases, from discovery to scale</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="x-sec" style={{ paddingTop: "clamp(2rem,4vw,3rem)" }}>
        <div className="x-wrap x-split">
          <div className="x-sticky">
            <Reveal>
              <div className="x-label">Sector capabilities</div>
              <h2 className="x-h2">Engineered for {industry.name}</h2>
              <p className="x-p">
                Roacs Corporation builds resilient, production-grade software tailored to the operational,
                regulatory, and scalability demands of {industry.name}.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="x-grid">
              {industry.focusAreas.map((area, idx) => {
                const currentIdx = industriesData.findIndex((i) => i.id === industry.id);
                const imgSrc =
                  industry.capabilityImages?.[idx] ||
                  industriesData[(currentIdx + idx) % industriesData.length]?.coverImage ||
                  industry.coverImage;
                return (
                  <div
                    key={area}
                    className="x-cap"
                    style={{ "--cap-bg": `url(${imgSrc})` } as React.CSSProperties}
                  >
                    <i />
                    <h3>{area}</h3>
                    <em aria-hidden="true">↗</em>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Platform */}
      <section id="platform" className="x-sec" style={{ paddingTop: 0 }}>
        <div className="x-wrap">
          <Reveal>
            <div className="x-label">Platform foundations</div>
            <h2 className="x-h2" style={{ marginBottom: "clamp(1.8rem,3vw,2.6rem)" }}>Built to stay secure, available and scalable</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="x-mnc-plat">
              <div className="x-mnc-lead">
                <div className="x-mnc-metric">
                  <div className="x-mnc-num">
                    <Counter to={99.98} decimals={2} suffix="%" />
                  </div>
                  <div className="x-mnc-cap">Target production uptime</div>
                </div>
                <p className="x-mnc-desc">
                  Multi-zone cloud architecture engineered with automatic failover, zero-downtime deployments, and continuous 24/7 observability.
                </p>
                <div className="x-mnc-tags">
                  <span>Multi-Region Failover</span>
                  <span>Zero-Trust Security</span>
                  <span>24/7 Telemetry</span>
                </div>
              </div>

              <div className="x-mnc-list">
                {pillars.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div className="x-mnc-item" key={p.title}>
                      <div className="x-mnc-ico">
                        <Icon size={18} strokeWidth={1.75} />
                      </div>
                      <div className="x-mnc-body">
                        <h3>{p.title}</h3>
                        <p>{p.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      
{/* Delivery */}
<section id="delivery" className="dj-sec">
  <div className="x-wrap">
    <Reveal>
      <div className="x-label">How we deliver</div>
      <h2 className="x-h2">From first workshop to production scale</h2>
      <p className="x-p">Four phases, each with clear outputs you can review before we move on.</p>
    </Reveal>
    <DeliveryJourney steps={steps} />
  </div>
</section>

      {/* Industries */}
      <section id="industries" className="x-sec">
        <div className="x-wrap">
          <Reveal>
            <div className="x-label">Explore more</div>
            <h2 className="x-h2">Other industries we serve</h2>
          </Reveal>
          <div className="x-ind-grid">
            {industriesData.map((item, i) => (
              <Reveal key={item.id} delay={(i % 4) * 70}>
                <Link href={`/industries/${item.id}`} className={`x-ind ${item.id === industry.id ? "cur" : ""}`}>
                  <Parallax src={item.coverImage} />
                  <div className="x-ind-t"><span>{item.name}</span><em aria-hidden="true">→</em></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingBottom: "clamp(3.5rem,7vw,6rem)" }}>
        <div className="x-wrap">
          <Reveal>
            <div className="x-cta">
              <div>
                <h2>Building in {industry.name}? Let’s scope it together.</h2>
                <p>Tell us about your product, your users and your constraints. We will come back with a plan.</p>
              </div>
              <Link href="/contact" className="x-btn">Start a conversation <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}