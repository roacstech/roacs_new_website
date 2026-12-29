"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowRight, FileText, BookOpen, TrendingUp, Download } from "lucide-react";
import { productsData } from "@/data/products";
import { ProductIcon } from "@/components/products/ProductIcon";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";
import { NAV_FOOTER_TRANSLATIONS } from "@/lib/translations/navFooter";
import { NAV_MENUS_TRANSLATIONS } from "@/lib/translations/navMenus";

interface NavigationProps {
  onMenuOpenChange?: (isOpen: boolean) => void;
}

type MenuKey = "services" | "products" | "industries" | "resources";

interface MegaMenuColumn {
  title: string;
  items: {
    label: string;
    href: string;
  }[];
}

const SERVICE_MEGA_COLUMNS: MegaMenuColumn[] = [
  {
    title: "AI & Data",
    items: [
      { label: "AI Consulting", href: "/services/ai-consulting" },
      { label: "AI & Intelligent Automation", href: "/services/ai-solutions" },
      { label: "Generative AI & LLM Systems", href: "/services/generative-ai-llm" },
      { label: "Domain RAG & Knowledge AI", href: "/services/domain-rag-knowledge-ai" },
      { label: "Private LLM Development", href: "/services/private-llm-development" },
      { label: "AI Automation Services", href: "/services/ai-automation" },
      { label: "Machine Learning & Analytics", href: "/services/machine-learning-analytics" },
      { label: "Computer Vision & OCR", href: "/services/computer-vision-ocr" },
    ],
  },
  {
    title: "Development",
    items: [
      { label: "Custom Software Development", href: "/services/custom-software-development" },
      { label: "Enterprise Software Development", href: "/services/enterprise-software-development" },
      { label: "Web Application Development", href: "/services/web-development" },
      { label: "Mobile App Development", href: "/services/mobile-development" },
      { label: "Flutter App Development", href: "/services/flutter-app-development" },
      { label: "Multilingual E-commerce", href: "/services/multilingual-ecommerce-development" },
      { label: "Multi-Tenant SaaS Platforms", href: "/services/multi-tenant-saas" },
      { label: "UI/UX & Product Design", href: "/services/ui-ux-design" },
      { label: "API & System Integration", href: "/services/api-system-integration" },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { label: "Cloud Architecture & Migration", href: "/services/cloud-devops" },
      { label: "DevOps & CI/CD Pipelines", href: "/services/devops-cicd" },
      { label: "Kubernetes & Containerization", href: "/services/kubernetes-containerization" },
      { label: "Infrastructure as Code (IaC)", href: "/services/infrastructure-as-code" },
      { label: "Cloud Security & Governance", href: "/services/cloud-security-governance" },
      { label: "24/7 SRE & Observability", href: "/services/sre-observability" },
    ],
  },
  {
    title: "Strategy & Consultation",
    items: [
      { label: "Strategic IT Consultancy", href: "/services/IT-consultancy" },
      { label: "Technology Architecture Review", href: "/services/technology-architecture-review" },
      { label: "Digital Transformation Roadmap", href: "/services/digital-transformation-roadmap" },
      { label: "Startup & MVP Consulting", href: "/services/startup-mvp-consulting" },
      { label: "Legacy System Modernization", href: "/services/legacy-system-modernization" },
      { label: "IT Staff Augmentation", href: "/services/staff-augmentation" },
      { label: "Hire Dedicated Developers", href: "/services/hire-full-stack-developers" },
      { label: "Travel & GDS Portals", href: "/services/travel-software-development" },
    ],
  },
];

const INDUSTRY_MEGA_COLUMNS = [
  {
    title: "Essential Sectors",
    items: [
      { label: "Healthcare & Wellness", desc: "Clinical portals, telemedicine & privacy-first workflows", href: "/industries/healthcare-wellness" },
      { label: "Healthcare AI Solutions", desc: "Clinical document AI & privacy-first triage", href: "/industries/healthcare-ai-solutions" },
      { label: "FinTech & Banking", desc: "Secure payment rails & compliance systems", href: "/industries/fintech-banking" },
      { label: "eCommerce & Retail", desc: "High-volume storefronts & omnichannel ERP", href: "/industries/ecommerce-retail" },
      { label: "Global Logistics", desc: "Fleet tracking & supply chain automation", href: "/industries/global-logistics" },
      { label: "E-Governance & Public Sector", desc: "Citizen portals, digital identity & regulatory workflows", href: "/industries/e-governance-public-sector" },
    ],
  },
  {
    title: "Industrial & Core",
    items: [
      { label: "Prefab & Smart Housing", desc: "Modular construction & digital configurators", href: "/industries/smart-housing" },
      { label: "Manufacturing & IoT", desc: "Predictive maintenance & plant dashboards", href: "/industries/manufacturing-iot" },
      { label: "Industrial Safety & EHS", desc: "AI PPE detection & incident reporting", href: "/industries/industrial-safety" },
      { label: "Construction Software", desc: "Jobsite material control & contractor safety", href: "/industries/construction-software-development" },
      { label: "Textile & Cotton Software", desc: "Ginning, lot traceability & trading workflows", href: "/industries/textile-cotton-software" },
      { label: "Global Trade", desc: "Cross-border commerce & customs portals", href: "/industries/global-trade" },
    ],
  },
  {
    title: "Innovation & Digital",
    items: [
      { label: "AI & Intelligent Systems", desc: "Private RAG assistants & OCR pipelines", href: "/industries/ai-intelligent-systems" },
      { label: "Travel & Hospitality", desc: "Real-time booking engines & itinerary apps", href: "/industries/travel-hospitality" },
      { label: "Travel & GDS Portals", desc: "Amadeus, Galileo & B2B flight booking systems", href: "/services/travel-software-development" },
      { label: "Digital Media & Streaming", desc: "Low-latency video & content platforms", href: "/industries/media-streaming" },
      { label: "Enterprise SaaS", desc: "Multi-tenant cloud platforms built to scale", href: "/industries/enterprise-saas" },
    ],
  },
];

const RESOURCE_COLUMNS = [
  {
    title: "BLOGS",
    icon: BookOpen,
    items: [
      {
        label: "Private Enterprise RAG Copilot",
        desc: "Architecture, chunking & RBAC for private LLMs.",
        href: "/blog/private-enterprise-rag-copilot-architecture",
      },
      {
        label: "Real-Time AI PPE Detection",
        desc: "Edge latency, RTSP streams & alert pipelines.",
        href: "/blog/real-time-ai-ppe-detection-at-the-edge",
      },
    ],
    ctaLabel: "All Blogs",
    ctaHref: "/blog",
  },
  {
    title: "CASE STUDIES",
    icon: TrendingUp,
    items: [
      {
        label: "Smart Modular Housing Platform",
        desc: "Modular commerce, specs & interactive configurator.",
        href: "/case-studies/cazanoo-prefab-smart-housing",
      },
      {
        label: "Clinical Posture Analytics",
        desc: "Alignment charts & encrypted clinician reporting.",
        href: "/case-studies/clinical-posture-analytics-healthtech",
      },
    ],
    ctaLabel: "All Case Studies",
    ctaHref: "/case-studies",
  },
  {
    title: "INSIGHTS",
    icon: FileText,
    items: [
      {
        label: "Custom Web Apps in 2026",
        desc: "Tailored workflows, speed & long-term scalability.",
        href: "/insights/why-your-business-needs-a-custom-web-application-in-2026",
      },
      {
        label: "Practical AI & LLM Integration",
        desc: "Connecting LLMs to existing databases & APIs.",
        href: "/insights/top-7-benefits-of-using-react-and-nodejs-for-scalable-apps",
      },
    ],
    ctaLabel: "All Insights",
    ctaHref: "/insights",
  },
  {
    title: "WHITEPAPERS",
    icon: Download,
    items: [
      {
        label: "Enterprise RAG Reference Architecture",
        desc: "Hybrid retrieval, RBAC & private LLM deployment.",
        href: "/whitepapers/enterprise-rag-private-llm-architecture",
      },
      {
        label: "Zero-Downtime Legacy Modernization",
        desc: "Strangler-fig roadmap, risk controls & cost model.",
        href: "/whitepapers/legacy-modernization-zero-downtime-blueprint",
      },
    ],
    ctaLabel: "All Whitepapers",
    ctaHref: "/whitepapers",
  },
];

function ColumnHeading({ title, accentColor = "#A81010" }: { title: string; accentColor?: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        fontSize: "0.98rem",
        fontWeight: 700,
        color: "#101D35",
        marginBottom: "0.75rem",
        letterSpacing: "-0.01em",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: "3px",
          height: "15px",
          backgroundColor: accentColor,
          borderRadius: "2px",
          display: "inline-block",
          flexShrink: 0,
        }}
      />
      <span>{title}</span>
    </div>
  );
}

export function Navigation({ onMenuOpenChange }: NavigationProps = {}) {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale];
  const nf = NAV_FOOTER_TRANSLATIONS[locale];
  const nm = NAV_MENUS_TRANSLATIONS[locale];
  const categoryTitleMap: Record<string, string> = {
    "AI & Data": t.megaCategories.aiData,
    "Development": t.megaCategories.development,
    "Cloud & DevOps": t.megaCategories.cloudDevOps,
    "Strategy & Consultation": t.megaCategories.strategyConsultation,
    "Essential Sectors": nf.industryColumns["Essential Sectors"],
    "Industrial & Core": nf.industryColumns["Industrial & Core"],
    "Innovation & Digital": nf.industryColumns["Innovation & Digital"],
    BLOGS: nf.resourceColumns.BLOGS.title,
    "CASE STUDIES": nf.resourceColumns["CASE STUDIES"].title,
    INSIGHTS: nf.resourceColumns.INSIGHTS.title,
    WHITEPAPERS: nf.resourceColumns.WHITEPAPERS.title,
  };
  const shouldReduceMotion = useReducedMotion();
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const closeTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    onMenuOpenChange?.(openMenu !== null);
  }, [openMenu, onMenuOpenChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimeout.current) clearTimeout(closeTimeout.current);
    };
  }, []);

  const cancelClose = () => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
  };

  const handleEnter = (menu: MenuKey) => {
    cancelClose();
    setOpenMenu(menu);
  };

  const handleLeave = () => {
    cancelClose();
    closeTimeout.current = setTimeout(() => setOpenMenu(null), 130);
  };

  const closeAll = () => {
    cancelClose();
    setOpenMenu(null);
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        gap: "2.15rem",
      }}
      aria-label="Main Navigation"
    >
      {/* What We Do */}
      <div
        onMouseEnter={() => handleEnter("services")}
        onMouseLeave={handleLeave}
        style={{ position: "relative", height: "70px", display: "flex", alignItems: "center" }}
      >
        <Link
          href="/services"
          onClick={closeAll}
          onFocus={() => handleEnter("services")}
          className={`nav-link ${pathname?.startsWith("/services") ? "active" : ""} ${openMenu === "services" ? "open" : ""}`}
          aria-expanded={openMenu === "services"}
          aria-haspopup="true"
        >
          <span className="nav-flip">
            <span>{t.header.whatWeDo}</span>
            <span aria-hidden="true">{t.header.whatWeDo}</span>
          </span>
          <ChevronDown
            size={15}
            strokeWidth={2.25}
            style={{
              transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
              transform: openMenu === "services" ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </Link>
      </div>

      {/* Products */}
      <div
        onMouseEnter={() => handleEnter("products")}
        onMouseLeave={handleLeave}
        style={{ position: "relative", height: "70px", display: "flex", alignItems: "center" }}
      >
        <Link
          href="/products"
          onClick={closeAll}
          onFocus={() => handleEnter("products")}
          className={`nav-link ${
            pathname?.startsWith("/products") || pathname === "/material-management" ? "active" : ""
          } ${openMenu === "products" ? "open" : ""}`}
          aria-expanded={openMenu === "products"}
          aria-haspopup="true"
        >
          <span className="nav-flip">
            <span>{t.header.products}</span>
            <span aria-hidden="true">{t.header.products}</span>
          </span>
          <ChevronDown
            size={15}
            strokeWidth={2.25}
            style={{
              transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
              transform: openMenu === "products" ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </Link>
      </div>

      {/* Industries */}
      <div
        onMouseEnter={() => handleEnter("industries")}
        onMouseLeave={handleLeave}
        style={{ position: "relative", height: "70px", display: "flex", alignItems: "center" }}
      >
        <Link
          href="/industries"
          onClick={closeAll}
          onFocus={() => handleEnter("industries")}
          className={`nav-link ${pathname?.startsWith("/industries") ? "active" : ""} ${openMenu === "industries" ? "open" : ""}`}
          aria-expanded={openMenu === "industries"}
          aria-haspopup="true"
        >
          <span className="nav-flip">
            <span>{t.header.industries}</span>
            <span aria-hidden="true">{t.header.industries}</span>
          </span>
          <ChevronDown
            size={15}
            strokeWidth={2.25}
            style={{
              transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
              transform: openMenu === "industries" ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </Link>
      </div>

      {/* Resources (Insights, Blogs, Case Studies, Whitepapers) */}
      <div
        onMouseEnter={() => handleEnter("resources")}
        onMouseLeave={handleLeave}
        style={{ position: "relative", height: "70px", display: "flex", alignItems: "center" }}
      >
        <button
          type="button"
          onClick={() => setOpenMenu((prev) => (prev === "resources" ? null : "resources"))}
          onFocus={() => handleEnter("resources")}
          className={`nav-link ${
            pathname?.startsWith("/insights") || pathname?.startsWith("/blog") || pathname?.startsWith("/case-studies")
              ? "active"
              : ""
          } ${openMenu === "resources" ? "open" : ""}`}
          aria-expanded={openMenu === "resources"}
          aria-haspopup="true"
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          <span className="nav-flip">
            <span>{t.header.resources}</span>
            <span aria-hidden="true">{t.header.resources}</span>
          </span>
          <ChevronDown
            size={15}
            strokeWidth={2.25}
            style={{
              transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
              transform: openMenu === "resources" ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </button>
      </div>

      {/* About Us */}
      <Link
        href="/about"
        className={`nav-link ${pathname === "/about" ? "active" : ""}`}
      >
        <span className="nav-flip">
          <span>{t.header.aboutUs}</span>
          <span aria-hidden="true">{t.header.aboutUs}</span>
        </span>
      </Link>

      {/* Unified Full-Screen Mega-Menu */}
      <AnimatePresence>
        {openMenu && (
          <div
            onMouseEnter={cancelClose}
            onMouseLeave={handleLeave}
            style={{
              position: "fixed",
              top: "70px",
              left: 0,
              right: 0,
              zIndex: 99998,
              pointerEvents: "auto",
            }}
          >
            <motion.div
              key="mega-menu-card"
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -6 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: "100%",
                backgroundColor: "#F6F5F1",
                borderTop: "1px solid rgba(16, 29, 53, 0.08)",
                borderBottom: "1px solid rgba(16, 29, 53, 0.1)",
                boxShadow: "0 18px 40px rgba(11, 20, 36, 0.1)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  maxWidth: "1360px",
                  margin: "0 auto",
                  padding: "2rem clamp(1.75rem, 4.5vw, 4.5rem) 2.25rem",
                }}
              >
              <AnimatePresence mode="wait" initial={false}>
                {openMenu === "services" && (
                  <motion.div
                    key="services-panel"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                      gap: "1.75rem",
                    }}
                  >
                    {SERVICE_MEGA_COLUMNS.map((col) => (
                      <div key={col.title}>
                        <ColumnHeading title={categoryTitleMap[col.title] ?? col.title} />
                        <ul
                          style={{
                            listStyle: "none",
                            margin: 0,
                            padding: 0,
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.3rem",
                          }}
                        >
                          {col.items.map((item) => (
                            <li key={item.label}>
                              <Link
                                href={item.href}
                                onClick={closeAll}
                                className="mega-menu-link"
                              >
                                {t.servicesNav[item.label] ?? item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </motion.div>
                )}

                {openMenu === "products" && (
                  <motion.div
                    key="products-panel"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "0.85rem",
                      }}
                    >
                      <ColumnHeading title={nm.productsMenu.heading} />
                      <Link
                        href="/products"
                        onClick={closeAll}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.4rem",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          color: "#A81010",
                          textDecoration: "none",
                        }}
                      >
                        <span>{nm.productsMenu.viewAll}</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                        gap: "0.35rem 1.25rem",
                      }}
                    >
                      {productsData.map((product) => (
                        <Link
                          key={product.slug}
                          href={product.href}
                          onClick={closeAll}
                          className="nav-dropdown-item"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.7rem",
                            padding: "0.5rem 0.7rem",
                            borderRadius: "8px",
                            textDecoration: "none",
                            color: "#101D35",
                          }}
                        >
                          <ProductIcon
                            name={product.icon}
                            size={18}
                            color="#A81010"
                            style={{ color: "#A81010", flexShrink: 0 }}
                          />
                          <div>
                            <div style={{ fontSize: "1.02rem", fontWeight: 400, color: "#101D35", lineHeight: 1.45 }}>
                              {nm.productsMenu.items[product.slug]?.name ?? product.shortName}
                            </div>
                            <div style={{ fontSize: "0.76rem", color: "#64748B", marginTop: "0.12rem", lineHeight: 1.35 }}>
                              {nm.productsMenu.items[product.slug]?.tagline ?? product.tagline}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "0.75rem 1.5rem",
                        marginTop: "0.85rem",
                        paddingTop: "0.75rem",
                        borderTop: "1px solid rgba(16, 29, 53, 0.08)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#64748B",
                        }}
                      >
                        Specialized Suites:
                      </span>
                      <Link
                        href="/products/towing-management-software"
                        onClick={closeAll}
                        style={{ fontSize: "0.86rem", fontWeight: 600, color: "#101D35", textDecoration: "none" }}
                      >
                        Towing Management Software →
                      </Link>
                      <Link
                        href="/products/ehs-ai-software"
                        onClick={closeAll}
                        style={{ fontSize: "0.86rem", fontWeight: 600, color: "#101D35", textDecoration: "none" }}
                      >
                        EHS AI Software →
                      </Link>
                    </div>
                  </motion.div>
                )}

                {openMenu === "industries" && (
                  <motion.div
                    key="industries-panel"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                        gap: "2rem",
                      }}
                    >
                      {INDUSTRY_MEGA_COLUMNS.map((col) => (
                        <div key={col.title}>
                          <ColumnHeading title={categoryTitleMap[col.title] ?? col.title} />
                          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                            {col.items.map((item) => (
                              <Link
                                key={item.label}
                                href={item.href}
                                onClick={closeAll}
                                style={{ textDecoration: "none" }}
                              >
                                <div style={{ fontSize: "1.02rem", fontWeight: 400, color: "#101D35", lineHeight: 1.45 }}>
                                  {nf.industryItems[item.label]?.label ?? item.label}
                                </div>
                                <div style={{ fontSize: "0.78rem", color: "#64748B", marginTop: "0.15rem" }}>
                                  {nf.industryItems[item.label]?.desc ?? item.desc}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}

                      {/* 4th Column: Tailored Solutions CTA */}
                      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <div>
                          <ColumnHeading title={nm.industriesTailored.heading} />
                          <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "#475569", margin: "0 0 1.25rem" }}>
                            {nm.industriesTailored.description}
                          </p>
                          <Link
                            href="/contact"
                            onClick={closeAll}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.4rem",
                              fontSize: "0.9rem",
                              fontWeight: 600,
                              color: "#101D35",
                              textDecoration: "none",
                            }}
                          >
                            <span>{nm.industriesTailored.contactUs}</span>
                            <ArrowRight size={15} />
                          </Link>
                        </div>

                        <Link
                          href="/industries"
                          onClick={closeAll}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            alignSelf: "flex-start",
                            gap: "0.45rem",
                            marginTop: "1.5rem",
                            padding: "0.55rem 1rem",
                            borderRadius: "8px",
                            backgroundColor: "rgba(16, 29, 53, 0.06)",
                            fontSize: "0.84rem",
                            fontWeight: 600,
                            color: "#101D35",
                            textDecoration: "none",
                          }}
                        >
                          <span>{nm.industriesTailored.exploreAll}</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "0.75rem 1.5rem",
                        marginTop: "0.85rem",
                        paddingTop: "0.75rem",
                        borderTop: "1px solid rgba(16, 29, 53, 0.08)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#64748B",
                        }}
                      >
                        Specialized Suites:
                      </span>
                      <Link
                        href="/products/towing-management-software"
                        onClick={closeAll}
                        style={{ fontSize: "0.86rem", fontWeight: 600, color: "#101D35", textDecoration: "none" }}
                      >
                        Towing Management Software →
                      </Link>
                      <Link
                        href="/products/ehs-ai-software"
                        onClick={closeAll}
                        style={{ fontSize: "0.86rem", fontWeight: 600, color: "#101D35", textDecoration: "none" }}
                      >
                        EHS AI Software →
                      </Link>
                    </div>
                  </motion.div>
                )}

                {openMenu === "resources" && (
                  <motion.div
                    key="resources-panel"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                      gap: "2rem",
                    }}
                  >
                    {RESOURCE_COLUMNS.map((col) => {
                      const Icon = col.icon;
                      return (
                        <div
                          key={col.title}
                          style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.25rem" }}
                        >
                          <div>
                            <ColumnHeading
                              title={categoryTitleMap[col.title] ?? col.title}
                              accentColor="#A81010"
                            />
                            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                              {col.items.map((item) => (
                                <Link
                                  key={item.label}
                                  href={item.href}
                                  onClick={closeAll}
                                  style={{
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: "0.65rem",
                                    textDecoration: "none",
                                  }}
                                >
                                  <Icon
                                    size={16}
                                    style={{ color: "#A81010", marginTop: "0.2rem", flexShrink: 0 }}
                                  />
                                  <div style={{ minWidth: 0 }}>
                                    <div
                                      style={{
                                        fontSize: "1.02rem",
                                        fontWeight: 400,
                                        color: "#101D35",
                                        lineHeight: 1.45,
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                      }}
                                    >
                                      {nm.resourceItems[item.label]?.label ?? item.label}
                                    </div>
                                    <div style={{ fontSize: "0.78rem", color: "#64748B", marginTop: "0.3rem", lineHeight: 1.55, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                      {nm.resourceItems[item.label]?.desc ?? item.desc}
                                    </div>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>

                          <Link
                            href={col.ctaHref}
                            onClick={closeAll}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              alignSelf: "flex-start",
                              width: "fit-content",
                              gap: "0.35rem",
                              fontSize: "0.84rem",
                              fontWeight: 600,
                              color: "#A81010",
                              textDecoration: "none",
                            }}
                          >
                            <span>{nf.resourceColumns[col.title]?.ctaLabel ?? col.ctaLabel}</span>
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                      );
                    })}

                    <div
                      style={{
                        gridColumn: "1 / -1",
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "0.65rem 1.5rem",
                        paddingTop: "0.85rem",
                        borderTop: "1px solid rgba(16, 29, 53, 0.08)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#64748B",
                        }}
                      >
                        Tools &amp; Calculators:
                      </span>
                      <Link
                        href="/tools/staff-augmentation-cost-calculator"
                        onClick={closeAll}
                        style={{ fontSize: "0.84rem", fontWeight: 600, color: "#101D35", textDecoration: "none" }}
                      >
                        Staff Augmentation Calculator →
                      </Link>
                      <Link
                        href="/tools/flutter-app-cost-calculator"
                        onClick={closeAll}
                        style={{ fontSize: "0.84rem", fontWeight: 600, color: "#101D35", textDecoration: "none" }}
                      >
                        Flutter Cost Calculator →
                      </Link>
                      <Link
                        href="/tools/gds-integration-checklist"
                        onClick={closeAll}
                        style={{ fontSize: "0.84rem", fontWeight: 600, color: "#101D35", textDecoration: "none" }}
                      >
                        GDS Integration Checklist →
                      </Link>
                      <Link
                        href="/tools/ehs-material-roi-calculator"
                        onClick={closeAll}
                        style={{ fontSize: "0.84rem", fontWeight: 600, color: "#101D35", textDecoration: "none" }}
                      >
                        EHS &amp; Material ROI Calculator →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
}
