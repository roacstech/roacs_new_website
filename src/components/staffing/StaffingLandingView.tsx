import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import type { StaffingPageConfig } from "@/data/staffAugmentation";
import {
  generateBreadcrumbSchema,
  generateFaqSchema,
  generateServiceSchema,
  generateSoftwareApplicationSchema,
} from "@/lib/metadata";
import "./StaffingLandingView.css";

interface StaffingLandingViewProps {
  config: StaffingPageConfig;
  parentBreadcrumb?: { name: string; path: string };
}

export function StaffingLandingView({
  config,
  parentBreadcrumb = { name: "Staff Augmentation", path: "/staff-augmentation" },
}: StaffingLandingViewProps) {
  const homeLabel = config.homeBreadcrumbLabel ?? "Home";
  const breadcrumbs =
    config.path === parentBreadcrumb.path
      ? [
          { name: homeLabel, path: "/" },
          { name: config.h1, path: config.path },
        ]
      : [
          { name: homeLabel, path: "/" },
          parentBreadcrumb,
          { name: config.h1, path: config.path },
        ];

  const primarySchema =
    config.schemaType === "SoftwareApplication"
      ? generateSoftwareApplicationSchema({
          name: config.h1,
          description: config.metaDescription,
          path: config.path,
          category: config.schemaCategory ?? "BusinessApplication",
          features: config.stackGroups.flatMap((g) => g.items).slice(0, 8),
        })
      : generateServiceSchema({
          name: config.h1,
          description: config.metaDescription,
          path: config.path,
          features: config.stackGroups.flatMap((g) => g.items).slice(0, 8),
        });

  const jsonLd = [
    primarySchema,
    generateFaqSchema(config.faqs),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <div className="stf-page" dir={config.dir ?? "ltr"} lang={config.lang}>
      <JsonLd data={jsonLd} />

      <section className="stf-hero">
        <Container wide>
          <span className="stf-eyebrow">{config.eyebrow}</span>
          <h1 className="stf-h1">{config.h1}</h1>
          <p className="stf-lead">{config.lead}</p>
          <div className="stf-hero-actions">
            <Link href="/contact" className="stf-btn-primary">
              <span>{config.ctaLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/case-studies" className="stf-btn-ghost">
              <span>{config.secondaryCtaLabel ?? "See Client Outcomes"}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {config.isFlutterService && config.flutterSections && (
        <section className="stf-sec stf-sec-white">
          <Container wide>
            <span className="stf-sec-kicker">Architecture & Platform Choice</span>
            <h2 className="stf-h2">How We Engineer Production Flutter Apps</h2>
            <div className="stf-grid-3">
              {config.flutterSections.whenFlutterFits.map((item) => (
                <div key={item.title} className="stf-card">
                  <h3 className="stf-card-title">{item.title}</h3>
                  <p className="stf-card-desc">{item.desc}</p>
                </div>
              ))}
              {config.flutterSections.architecturePillars.map((item) => (
                <div key={item.title} className="stf-card">
                  <h3 className="stf-card-title">{item.title}</h3>
                  <p className="stf-card-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="stf-sec">
        <Container wide>
          <span className="stf-sec-kicker">{config.stackKicker ?? "Technical Capabilities"}</span>
          <h2 className="stf-h2">{config.stackTitle}</h2>
          <div className="stf-grid-4">
            {config.stackGroups.map((group) => (
              <div key={group.group} className="stf-card">
                <h3 className="stf-card-title">{group.group}</h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0.25rem 0 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        fontSize: "0.9rem",
                        color: "#334155",
                      }}
                    >
                      <CheckCircle2 size={15} color="#A81010" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="stf-sec stf-sec-white">
        <Container wide>
          <span className="stf-sec-kicker">{config.stepsKicker ?? "Vetting & Onboarding"}</span>
          <h2 className="stf-h2">{config.stepsTitle ?? "How We Screen & Onboard Engineers"}</h2>
          <div className="stf-grid-4">
            {config.screeningSteps.map((s) => (
              <div key={s.step} className="stf-card">
                <span className="stf-step-num">STEP {s.step}</span>
                <h3 className="stf-card-title">{s.title}</h3>
                <p className="stf-card-desc">{s.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="stf-sec">
        <Container wide>
          <span className="stf-sec-kicker">{config.engagementKicker ?? "Engagement Models"}</span>
          <h2 className="stf-h2">{config.engagementTitle ?? "Flexible Ways to Work With Roacs"}</h2>
          <div className="stf-grid-3">
            {config.engagementModels.map((model) => (
              <div key={model.title} className="stf-card">
                <h3 className="stf-card-title">{model.title}</h3>
                <p className="stf-card-desc" style={{ color: "#A81010", fontWeight: 600 }}>
                  {model.bestFor}
                </p>
                <p className="stf-card-desc">{model.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="stf-sec stf-sec-white">
        <Container wide>
          <span className="stf-sec-kicker">{config.profilesKicker ?? "Anonymized Sample Profiles"}</span>
          <h2 className="stf-h2">{config.profilesTitle ?? "Representative Engineering Experience"}</h2>
          <div className={config.sampleProfiles.length === 2 ? "stf-grid-2" : "stf-grid-3"}>
            {config.sampleProfiles.map((profile) => (
              <div key={profile.title} className="stf-card">
                <span className="stf-step-num">{profile.experience}</span>
                <h3 className="stf-card-title">{profile.title}</h3>
                <p className="stf-card-desc">{profile.highlights}</p>
                <div className="stf-tags">
                  {profile.coreStack.map((tech) => (
                    <span key={tech} className="stf-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="stf-sec" aria-labelledby="stf-faq-title">
        <Container wide>
          <span className="stf-sec-kicker">Frequently Asked Questions</span>
          <h2 id="stf-faq-title" className="stf-h2">
            {config.h1} — FAQ
          </h2>
          <div className="stf-faq-list">
            {config.faqs.map((item) => (
              <details key={item.question} className="stf-faq-item">
                <summary className="stf-faq-q">
                  <span>{item.question}</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <p className="stf-faq-a">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="stf-sec stf-sec-white" aria-label="Related services and roles">
        <Container wide>
          <span className="stf-sec-kicker">Explore Next</span>
          <h2 className="stf-h2">{config.relatedTitle ?? "Related Roles & Services"}</h2>
          <div className="stf-grid-3">
            {config.relatedLinks.map((link) => (
              <Link key={link.href} href={link.href} className="stf-rel-card">
                <div>
                  <span className="stf-rel-type">{link.type}</span>
                  <span>{link.label}</span>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
