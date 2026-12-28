"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Globe2, Cpu, ShieldCheck, Layers } from "lucide-react";
import { Button } from "@/components/common/Button";

const HEADLINE_LINES = [
  "Engineering the systems",
  "your business runs on.",
];

import { useLanguage } from "@/lib/i18n";

const HERO_BENTO_I18N: Record<
  string,
  {
    globalTag: string;
    clientsTitle: string;
    clientsDesc: string;
    scaleTag: string;
    deploymentsTitle: string;
    reliabilityTag: string;
    slaTitle: string;
  }
> = {
  en: {
    globalTag: "Global Delivery",
    clientsTitle: "Enterprise Clients",
    clientsDesc: "Trusted by organizations across India, North America, and Europe.",
    scaleTag: "Scale",
    deploymentsTitle: "Deployments",
    reliabilityTag: "Reliability",
    slaTitle: "Uptime SLA",
  },
  fr: {
    globalTag: "Livraison mondiale",
    clientsTitle: "Clients d'entreprise",
    clientsDesc: "La confiance d'organisations en Inde, Amérique du Nord et Europe.",
    scaleTag: "Échelle",
    deploymentsTitle: "Déploiements",
    reliabilityTag: "Fiabilité",
    slaTitle: "Disponibilité SLA",
  },
  es: {
    globalTag: "Entrega global",
    clientsTitle: "Clientes empresariales",
    clientsDesc: "Elegidos por organizaciones en India, Norteamérica y Europa.",
    scaleTag: "Escala",
    deploymentsTitle: "Despliegues",
    reliabilityTag: "Fiabilidad",
    slaTitle: "Disponibilidad SLA",
  },
  ar: {
    globalTag: "تسليم عالمي",
    clientsTitle: "عملاء المؤسسات",
    clientsDesc: "موثوق من مؤسسات في الهند وأمريكا الشمالية وأوروبا.",
    scaleTag: "النطاق",
    deploymentsTitle: "عملية نشر",
    reliabilityTag: "الموثوقية",
    slaTitle: "اتفاقية التوافر SLA",
  },
};

export function AboutHeroSection() {
  const { locale } = useLanguage();
  const bento = HERO_BENTO_I18N[locale] ?? HERO_BENTO_I18N.en;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-ab-eyebrow]",
        { opacity: 0, x: -16 },
        { opacity: 1, x: 0, duration: 0.55 }
      )
        .fromTo(
          "[data-ab-line]",
          { opacity: 0, yPercent: 105 },
          { opacity: 1, yPercent: 0, duration: 0.78, stagger: 0.1, ease: "power4.out" },
          "-=0.3"
        )
        .fromTo(
          "[data-ab-lead]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.45"
        )
        .fromTo(
          "[data-ab-actions]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55 },
          "-=0.4"
        )
        .fromTo(
          "[data-ab-bento]",
          { opacity: 0, y: 24, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.08, ease: "power3.out" },
          "-=0.5"
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="ab-newhero">
      <div className="ab-newhero-bg" aria-hidden="true" />

      <div className="ab-newhero-grid">
        {/* Left: Editorial Copy */}
        <div className="ab-newhero-left">
          <div className="ab-newhero-eyebrow" data-ab-eyebrow>
            <span className="ab-newhero-bar" aria-hidden="true" />
            <span>About Roacs Corporation</span>
          </div>

          <h1 className="ab-newhero-h1">
            {HEADLINE_LINES.map((line) => (
              <span key={line} className="ab-newhero-mask">
                <span className="ab-newhero-line" data-ab-line>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="ab-newhero-lead" data-ab-lead>
            A senior software engineering and IT consulting partner building resilient
            platforms, cloud infrastructure, and intelligent automation for enterprises
            in India, the United States, and beyond.
          </p>

          <div className="ab-newhero-actions" data-ab-actions>
            <Button href="/contact" variant="primary" icon={<ArrowRight size={16} />}>
              Talk to our team
            </Button>
            <Button href="/services" variant="secondary">
              Explore services
            </Button>
          </div>
        </div>

        {/* Right: Clean Asymmetric Bento Grid */}
        <div className="ab-bento">
          <div className="ab-bento-card ab-bento-wide" data-ab-bento>
            <div className="ab-bento-top">
              <span className="ab-bento-tag">{bento.globalTag}</span>
              <Globe2 size={18} className="ab-bento-ico" />
            </div>
            <div className="ab-bento-stat">50+</div>
            <div className="ab-bento-title">{bento.clientsTitle}</div>
            <p className="ab-bento-desc">
              {bento.clientsDesc}
            </p>
          </div>

          <div className="ab-bento-card" data-ab-bento>
            <div className="ab-bento-top">
              <span className="ab-bento-tag">{bento.scaleTag}</span>
              <Cpu size={18} className="ab-bento-ico" />
            </div>
            <div className="ab-bento-stat">120+</div>
            <div className="ab-bento-title">{bento.deploymentsTitle}</div>
          </div>

          <div className="ab-bento-card ab-bento-accent" data-ab-bento>
            <div className="ab-bento-top">
              <span className="ab-bento-tag">{bento.reliabilityTag}</span>
              <ShieldCheck size={18} className="ab-bento-ico" />
            </div>
            <div className="ab-bento-stat">99.98%</div>
            <div className="ab-bento-title">{bento.slaTitle}</div>
          </div>

          <div className="ab-bento-card ab-bento-wide ab-bento-footer" data-ab-bento>
            <div className="ab-bento-row">
              <div className="ab-bento-ico-box">
                <Layers size={18} />
              </div>
              <div>
                <div className="ab-bento-title">Full-Lifecycle Engineering</div>
                <div className="ab-bento-desc">Architecture, cloud migration, AI & managed ops</div>
              </div>
              <ArrowUpRight size={18} className="ab-bento-arrow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
