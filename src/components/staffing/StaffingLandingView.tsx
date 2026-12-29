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
  parentBreadcrumb = { name: "Staff Augmentation", path: "/services/staff-augmentation" },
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
          <div className="stf-hero-grid">
            <div>
              <span className="stf-eyebrow">{config.eyebrow}</span>
              <div className="stf-hero-title-wrap">
                <span className="stf-hero-bar" aria-hidden="true" />
                <h1 className="stf-h1">{config.h1}</h1>
              </div>
              <div className="stf-hero-tagline">
                <div className="stf-slash-top" aria-hidden="true" />
                <p className="stf-lead">{config.lead}</p>
                <div className="stf-slash-bot" aria-hidden="true" />
              </div>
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
            </div>

            <div className="stf-lifecycle-card">
              <svg
                viewBox="0 0 560 390"
                role="img"
                aria-label={`${config.h1} delivery lifecycle: Plan, Code, Build, Operate, Release, Monitor, Test, Deploy`}
                style={{ display: "block", width: "100%", height: "auto" }}
              >
                <line x1="40" y1="130" x2="135" y2="130" stroke="#101D35" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="165" y1="185" x2="225" y2="185" stroke="#101D35" strokeOpacity="0.3" strokeWidth="1.5" />
                <line x1="345" y1="185" x2="395" y2="185" stroke="#101D35" strokeOpacity="0.3" strokeWidth="1.5" />
                <line x1="170" y1="268" x2="240" y2="268" stroke="#101D35" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="455" y1="220" x2="455" y2="285" stroke="#101D35" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />

                <path d="M 145 112 Q 160 165 232 162" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.7" className="stf-flow-anim" />
                <path d="M 226 158 L 234 162 L 228 168" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.7" />
                <path d="M 332 88 Q 355 128 395 102" fill="none" stroke="#c8a27a" strokeWidth="1.8" className="stf-flow-anim" />
                <path d="M 388 99 L 396 101 L 392 109" fill="none" stroke="#c8a27a" strokeWidth="1.8" />
                <path d="M 435 66 Q 485 78 475 125" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.75" className="stf-flow-anim" />
                <path d="M 470 119 L 475 127 L 481 120" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.75" />
                <path d="M 495 190 Q 505 225 462 232" fill="none" stroke="#c8a27a" strokeWidth="1.8" className="stf-flow-anim" />
                <path d="M 468 227 L 460 232 L 468 237" fill="none" stroke="#c8a27a" strokeWidth="1.8" />
                <path d="M 410 325 Q 375 352 342 325" fill="none" stroke="#c8a27a" strokeWidth="1.6" className="stf-flow-anim" />
                <path d="M 318 292 Q 285 268 248 295" fill="none" stroke="#c8a27a" strokeWidth="1.8" className="stf-flow-anim" />
                <path d="M 255 296 L 246 296 L 250 288" fill="none" stroke="#c8a27a" strokeWidth="1.8" />
                <path d="M 135 322 Q 168 352 200 324" fill="none" stroke="#c8a27a" strokeWidth="1.8" className="stf-flow-anim" />
                <path d="M 92 222 Q 62 248 86 286" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.7" className="stf-flow-anim" />
                <path d="M 80 283 L 87 288 L 89 279" fill="none" stroke="#101D35" strokeWidth="1.6" strokeOpacity="0.7" />

                <circle cx="202" cy="70" r="6" fill="#c8a27a" opacity="0.65" />
                <circle cx="308" cy="134" r="5" fill="#101D35" opacity="0.35" />
                <circle cx="154" cy="312" r="9" fill="#c8a27a" opacity="0.5" />
                <circle cx="378" cy="316" r="6" fill="#101D35" opacity="0.28" />

                <text x="280" y="216" textAnchor="middle" fontFamily="inherit" letterSpacing="-0.04em">
                  <tspan fill="#c8a27a" fontSize="22" fontWeight="800" dy="-14">AI-</tspan>
                  <tspan fill="#101D35" fontSize="42" fontWeight="900" dy="14">Powered</tspan>
                  <tspan fill="#101D35" fontSize="18" fontWeight="700" dx="4">Systems</tspan>
                </text>

                <g className="stf-node d1">
                  <text x="82" y="82" textAnchor="end" fontSize="14" fontWeight="700" fill="#101D35">PLAN</text>
                  <circle cx="122" cy="76" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.6" strokeDasharray="4 3" />
                  <path d="M114 82l3-8 7-7 3 3-7 7-6 5z M122 69l3 3" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <g className="stf-node d2">
                  <text x="208" y="130" textAnchor="end" fontSize="14" fontWeight="700" fill="#101D35">CODE</text>
                  <circle cx="248" cy="122" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                  <path d="M242 117l-5 5 5 5 M254 117l5 5-5 5 M250 115l-4 14" stroke="#101D35" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <g className="stf-node d3">
                  <text x="345" y="76" textAnchor="end" fontSize="14" fontWeight="700" fill="#101D35">BUILD</text>
                  <circle cx="408" cy="60" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.6" strokeDasharray="4 3" />
                  <path d="M400 68h16 M403 68v-7l6-5 5 4 M412 60v4" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <g className="stf-node d4">
                  <text x="455" y="168" textAnchor="end" fontSize="14" fontWeight="700" fill="#101D35">OPERATE</text>
                  <circle cx="496" cy="160" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                  <path d="M492 165a6 6 0 1 1 8 0c-1 1-1.5 2-1.5 3h-5c0-1-.5-2-1.5-3z M493.5 170h5" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                </g>
                <g className="stf-node d1">
                  <text x="466" y="316" textAnchor="start" fontSize="14" fontWeight="700" fill="#101D35">RELEASE</text>
                  <circle cx="432" cy="310" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                  <path d="M432 299c3 3 4 7 4 11l-4 3-4-3c0-4 1-8 4-11z M428 310l-3 3 M436 310l3 3" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <g className="stf-node d2">
                  <text x="275" y="366" textAnchor="middle" fontSize="14" fontWeight="700" fill="#101D35">MONITOR</text>
                  <circle cx="332" cy="316" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.6" strokeDasharray="4 3" />
                  <rect x="322" y="308" width="20" height="13" rx="2" stroke="#101D35" strokeWidth="1.6" fill="none" />
                  <path d="M328 325h8 M332 321v4 M325 315l4-3 3 3 5-4" stroke="#101D35" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </g>
                <g className="stf-node d3">
                  <text x="172" y="348" textAnchor="middle" fontSize="14" fontWeight="700" fill="#101D35">TEST</text>
                  <circle cx="222" cy="312" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                  <path d="M219 304h6 M220 304v5l-5 8a1.5 1.5 0 0 0 1.3 2.2h11.4a1.5 1.5 0 0 0 1.3-2.2l-5-8v-5" stroke="#101D35" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <g className="stf-node d4">
                  <text x="92" y="362" textAnchor="middle" fontSize="14" fontWeight="700" fill="#101D35">DEPLOY</text>
                  <circle cx="96" cy="308" r="24" fill="#FFFFFF" stroke="#101D35" strokeWidth="1.7" />
                  <circle cx="96" cy="302" r="2.5" stroke="#101D35" strokeWidth="1.5" fill="none" />
                  <circle cx="90" cy="313" r="2.5" stroke="#101D35" strokeWidth="1.5" fill="none" />
                  <circle cx="102" cy="313" r="2.5" stroke="#101D35" strokeWidth="1.5" fill="none" />
                  <path d="M94.5 304l-3 7 M97.5 304l3 7 M92.5 313h7" stroke="#101D35" strokeWidth="1.4" fill="none" />
                </g>
              </svg>
            </div>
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
