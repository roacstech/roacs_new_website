"use client";

import React from "react";
import Image from "next/image";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { Counter } from "@/components/common/Counter";
import { 
  ArrowRight, 
  CheckCircle2, 
  Award
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const ABOUT_PREVIEW_COPY: Record<
  string,
  {
    clientsLabel: string;
    clientsSub: string;
    eyebrow: string;
    title: string;
    description: string;
    highlights: { title: string; desc: string }[];
  }
> = {
  en: {
    clientsLabel: "Clients",
    clientsSub: "Global Enterprise Deployments & Production Support",
    eyebrow: "About Roacs Corporation",
    title: "We Strive To Offer Intelligent Business Solutions.",
    description:
      "At Roacs Corporation, we deliver intelligent software solutions tailored to your business needs, ensuring quality, scalability, and seamless user experiences across every digital touchpoint.",
    highlights: [
      { title: "Technology Consultancy", desc: "Expert technical roadmaps, architectural evaluation, and vendor selection." },
      { title: "120+ Successful Deployments", desc: "Proven track record delivering mission-critical web, mobile, and SaaS platforms." },
      { title: "Elite Engineering Talent", desc: "Senior full-stack developers, cloud architects, and UX specialists." },
      { title: "Continuous Maintenance & SLAs", desc: "Proactive uptime monitoring, security patching, and ongoing feature evolution." },
    ],
  },
  fr: {
    clientsLabel: "Clients",
    clientsSub: "Déploiements mondiaux et support en production",
    eyebrow: "À propos de Roacs Corporation",
    title: "Des solutions logicielles intelligentes pour votre entreprise.",
    description:
      "Chez Roacs Corporation, nous concevons des logiciels sur mesure alliant qualité, évolutivité et expérience utilisateur fluide sur chaque point de contact.",
    highlights: [
      { title: "Conseil technologique", desc: "Feuilles de route techniques, audits d'architecture et choix technologiques." },
      { title: "120+ déploiements réussis", desc: "Expérience éprouvée sur des plateformes web, mobiles et SaaS critiques." },
      { title: "Ingénieurs seniors dédiés", desc: "Développeurs full-stack, architectes cloud et spécialistes UX." },
      { title: "Maintenance & SLA continus", desc: "Surveillance proactive, correctifs de sécurité et évolution produit." },
    ],
  },
  es: {
    clientsLabel: "Clientes",
    clientsSub: "Despliegues empresariales globales y soporte en producción",
    eyebrow: "Sobre Roacs Corporation",
    title: "Soluciones tecnológicas inteligentes para su negocio.",
    description:
      "En Roacs Corporation desarrollamos software inteligente a medida, garantizando calidad, escalabilidad y experiencias digitales fluidas.",
    highlights: [
      { title: "Consultoría tecnológica", desc: "Hojas de ruta técnicas, evaluación arquitectónica y selección tecnológica." },
      { title: "120+ despliegues exitosos", desc: "Trayectoria probada entregando plataformas web, móviles y SaaS críticas." },
      { title: "Talento de ingeniería senior", desc: "Desarrolladores full-stack, arquitectos cloud y especialistas UX." },
      { title: "Mantenimiento y SLA continuos", desc: "Monitoreo proactivo, parches de seguridad y evolución continua." },
    ],
  },
  ar: {
    clientsLabel: "عميل",
    clientsSub: "عمليات نشر عالمية ودعم مستمر في بيئة الإنتاج",
    eyebrow: "عن Roacs Corporation",
    title: "نسعى لتقديم حلول برمجية ذكية للأعمال.",
    description:
      "في Roacs Corporation نقدم حلولاً برمجية ذكية مصممة خصيصاً لاحتياجات عملك مع ضمان الجودة وقابلية التوسع وتجربة مستخدم سلسة.",
    highlights: [
      { title: "الاستشارات التقنية", desc: "خرائط طريق تقنية دقيقة وتقييم المعمارية واختيار التقنيات." },
      { title: "+120 عملية نشر ناجحة", desc: "سجل مثبت في تسليم منصات الويب والجوال و SaaS الحيوية." },
      { title: "كفاءات هندسية متقدمة", desc: "مطورون متكاملون ومهندسو سحابة ومختصو تجربة المستخدم." },
      { title: "صيانة مستمرة واتفاقيات SLA", desc: "مراقبة استباقية للتشغيل وتحديثات أمنية وتطوير مستمر." },
    ],
  },
};

export function AboutPreview() {
  const { locale } = useLanguage();
  const copy = ABOUT_PREVIEW_COPY[locale] ?? ABOUT_PREVIEW_COPY.en;
  const highlights = copy.highlights;

  return (
    <section className="section section-light" id="about">
      <Container wide>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3.5rem",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Left Column: Authentic Brand Image & Floating Metric Card */}
          <div style={{ position: "relative", width: "100%", maxWidth: "100%" }}>
            <Reveal delay={0.1}>
              <div
                className="about-image-card"
                style={{
                  position: "relative",
                  width: "100%",
                  height: "480px",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-xl)",
                  backgroundColor: "#E2E8F0",
                  border: "1px solid var(--border-light)",
                }}
              >
                <Image
                  src="/images/about/ai-cloud-solutions.jpg"
                  alt="Roacs Intelligent Software Solutions & AI Cloud Architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                  priority
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(16, 29, 53, 0.45) 0%, transparent 60%)",
                  }}
                />
              </div>

              {/* Floating Stat Badge */}
              <div
                className="about-floating-badge"
                style={{
                  position: "absolute",
                  bottom: "-25px",
                  right: "25px",
                  backgroundColor: "var(--color-primary-navy)",
                  color: "#FFFFFF",
                  padding: "1.5rem 1.75rem",
                  borderRadius: "var(--radius-md)",
                  boxShadow: "0 18px 40px rgba(16, 29, 53, 0.3)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  maxWidth: "260px",
                  overflow: "hidden",
                  contain: "paint",
                  isolation: "isolate",
                }}
              >
                {/* Ambient Soft Glow Behind Content */}
                <div
                  className="floating-badge-ambient-glow"
                  style={{
                    position: "absolute",
                    top: "-20%",
                    right: "-20%",
                    width: "140px",
                    height: "140px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(168, 16, 16, 0.15) 50%, transparent 70%)",
                    filter: "blur(20px)",
                    pointerEvents: "none",
                    opacity: 0.6,
                    transition: "opacity 0.3s ease, transform 0.3s ease",
                  }}
                />

                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
                    <Award size={22} color="var(--color-brand-accent)" className="floating-award-icon" />
                    <span
                      style={{
                        fontSize: "2rem",
                        fontWeight: 800,
                        color: "#FFFFFF",
                        lineHeight: 1,
                      }}
                    >
                      <Counter value="50+" /> <span style={{ fontSize: "1.1rem", color: "var(--color-brand-accent)" }}>{copy.clientsLabel}</span>
                    </span>
                  </div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--color-muted-blue)", lineHeight: 1.35 }}>
                    {copy.clientsSub}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Narrative, Strengths & CTA */}
          <div style={{ width: "100%", maxWidth: "100%" }}>
            <Reveal delay={0.2}>
              <SectionHeading
                eyebrow={copy.eyebrow}
                eyebrowVariant="accent"
                title={copy.title}
                description={copy.description}
              />
            </Reveal>

            {/* Feature Bullets Grid with Staggered Entrance & Interactive Hover Animations */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                gap: "1.25rem",
                marginBottom: "2.5rem",
                width: "100%",
              }}
            >
              {highlights.map((item, idx) => (
                <Reveal key={idx} delay={0.25 + idx * 0.08} yOffset={16}>
                  <div className="about-feature-card">
                    <CheckCircle2
                      size={20}
                      className="feature-icon"
                    />
                    <div>
                      <h4 className="feature-title">
                        {item.title}
                      </h4>
                      <p className="feature-desc">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.4}>
              <div
                className="about-buttons-wrapper"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  flexWrap: "wrap",
                  width: "100%",
                }}
              >
                <Button
                  href="/about"
                  variant="primary"
                  icon={<ArrowRight size={16} />}
                >
                  Discover More About Us
                </Button>
                <Button
                  href="/case-studies"
                  variant="outline-navy"
                >
                  View More
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
