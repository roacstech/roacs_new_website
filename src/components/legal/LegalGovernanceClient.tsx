"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { OPEN_PREFERENCES_EVENT } from "@/components/common/CookieConsent";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Check,
  Cookie,
  Eye,
  FileText,
  Link2,
  Lock,
  Printer,
  Scale,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import "./PrivacyPolicy.css";

export type LegalDocKey = "privacy" | "terms";

interface LegalSection {
  id: string;
  num: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "scope",
    num: "01",
    title: "Scope & Who We Are",
    summary: "Applies to roacs.com, inquiry forms, and digital platforms operated by Roacs Corporation.",
    paragraphs: [
      "Roacs Corporation (\"Roacs\", \"we\", \"our\", or \"us\") respects your privacy and is committed to protecting the personal and business information you share when visiting roacs.com or interacting with our digital platforms.",
      "This Privacy Policy explains what information we collect, why we collect it, how we safeguard it, and the choices available to you.",
    ],
  },
  {
    id: "information-collected",
    num: "02",
    title: "Information You Provide Directly",
    summary: "We only collect contact details you voluntarily submit via forms, demos, or newsletter signups.",
    paragraphs: [
      "When you submit an inquiry, request an architecture consultation, or subscribe to updates on our website, we collect the details you voluntarily enter:",
    ],
    bullets: [
      {
        label: "Contact & Consultation Forms",
        text: "Your name, business email address, company name, phone number, project subject, and message.",
      },
      {
        label: "Newsletter Subscriptions",
        text: "Your email address when you opt in to engineering insights and company updates.",
      },
      {
        label: "Direct Correspondence",
        text: "Any follow-up details you share with our engineering or solutions architecture teams via email.",
      },
    ],
  },
  {
    id: "ai-assistant",
    num: "03",
    title: "Roxy AI Assistant & Conversation History",
    summary: "Roxy stores session-scoped conversation history so you can browse past threads by date.",
    paragraphs: [
      "Our website features Roxy, an interactive AI assistant designed to help visitors explore Roacs platforms, services, and industry solutions.",
    ],
    bullets: [
      {
        label: "Conversation Content",
        text: "Questions you send to Roxy are processed to generate relevant responses about Roacs Corporation.",
      },
      {
        label: "Session Continuity",
        text: "We store a browser session identifier and conversation history so you can browse past threads by date and reopen conversations across page refreshes.",
      },
      {
        label: "Sensitive Data Notice",
        text: "Please avoid sharing confidential credentials, payment card numbers, or regulated personal records in chat messages.",
      },
    ],
  },
  {
    id: "cookies-analytics",
    num: "04",
    title: "Cookies, Analytics & Consent Controls",
    summary: "Google Analytics (G-NHK82VPPPV) stays disabled until you explicitly grant analytics consent.",
    paragraphs: [
      "We use essential browser storage to keep core site features—such as language selection, cookie preferences, and active chat sessions—working reliably.",
    ],
    bullets: [
      {
        label: "Essential Storage",
        text: "Required for site navigation, localization preferences, and storing your consent choices.",
      },
      {
        label: "Analytics (Optional)",
        text: "Google Analytics 4 (Measurement ID G-NHK82VPPPV) is only initialized after you explicitly grant analytics consent in our cookie banner or preferences panel.",
      },
      {
        label: "Updating Preferences",
        text: "You can review, grant, or withdraw analytics and marketing cookie consent at any time using the Cookie Preferences control.",
      },
    ],
  },
  {
    id: "how-we-use",
    num: "05",
    title: "How We Use Your Information",
    summary: "Used strictly to reply to inquiries, secure the platform, and measure consented analytics.",
    paragraphs: [
      "We process collected information strictly for legitimate business and operational purposes:",
    ],
    bullets: [
      {
        label: "Responding to Inquiries",
        text: "Evaluating project requirements, scheduling consultations, and replying to your messages.",
      },
      {
        label: "Platform Reliability & Security",
        text: "Monitoring performance, preventing spam or abuse (such as automated honeypot checks), and maintaining system integrity.",
      },
      {
        label: "Service Improvement",
        text: "Understanding aggregate traffic patterns when analytics consent is granted so we can improve content and navigation.",
      },
    ],
  },
  {
    id: "sharing",
    num: "06",
    title: "Data Sharing & Service Providers",
    summary: "We never sell your data; trusted processors are used only for mail delivery, AI, and consented analytics.",
    paragraphs: [
      "Roacs Corporation does not sell, rent, or trade your personal information to third parties. Information is only shared with trusted infrastructure and delivery providers strictly necessary to operate the website:",
    ],
    bullets: [
      {
        label: "Email & Inquiry Delivery",
        text: "Contact form submissions are transmitted securely to our internal mail infrastructure so our team can respond.",
      },
      {
        label: "AI & Cloud Infrastructure",
        text: "Hosting, AI inference, and consented analytics providers bound by confidentiality and data protection obligations.",
      },
      {
        label: "Legal Compliance",
        text: "Where required by applicable law, regulation, or valid legal process.",
      },
    ],
  },
  {
    id: "security-retention",
    num: "07",
    title: "Data Security & Retention",
    summary: "Protected with TLS encryption, strict validation, and minimal retention periods.",
    paragraphs: [
      "We apply industry-standard technical and organizational safeguards—including HTTPS/TLS transport encryption, input validation, least-privilege access controls, and secure server configurations—to protect your data against unauthorized access or disclosure.",
      "We retain inquiry records only for as long as needed to fulfill your request, maintain ongoing business correspondence, or meet legal obligations.",
    ],
  },
  {
    id: "your-rights",
    num: "08",
    title: "Your Privacy Rights",
    summary: "Request access, correction, or deletion anytime via info@roacs.com.",
    paragraphs: [
      "Depending on your jurisdiction, you may have the right to request access to, correction of, or deletion of personal information we hold about you, as well as the right to withdraw consent for optional cookies at any time.",
      "To exercise any of these rights, contact our team directly at info@roacs.com and we will respond promptly.",
    ],
  },
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    num: "01",
    title: "Acceptance of Terms",
    summary: "Using roacs.com means you agree to these Terms of Service and our Privacy Policy.",
    paragraphs: [
      "By accessing or using roacs.com (the \"Site\") operated by Roacs Corporation (\"Roacs\", \"we\", \"our\", or \"us\"), you agree to be bound by these Terms of Service and our Privacy Policy.",
      "If you are accessing the Site on behalf of an organization, you represent that you have authority to bind that organization to these terms.",
    ],
  },
  {
    id: "permitted-use",
    num: "02",
    title: "Permitted Use of the Website",
    summary: "Browse our solutions and contact us legitimately; automated scraping or abuse is prohibited.",
    paragraphs: [
      "You may use this Site to learn about Roacs Corporation's software engineering services, enterprise platforms, industry solutions, and to contact our team for business inquiries.",
    ],
    bullets: [
      {
        label: "Prohibited Conduct",
        text: "You agree not to attempt unauthorized access, scrape or overload our APIs, bypass security controls, or submit automated spam or malicious payloads.",
      },
      {
        label: "Accurate Information",
        text: "When submitting contact or consultation forms, you agree to provide accurate and truthful business contact details.",
      },
    ],
  },
  {
    id: "intellectual-property",
    num: "03",
    title: "Intellectual Property",
    summary: "All Roacs branding, architectures, and documentation remain Roacs Corporation IP unless agreed in an MSA.",
    paragraphs: [
      "All trademarks, logos, editorial content, product architectures, visual designs, source code, and documentation published on this Site are the intellectual property of Roacs Corporation or its licensors.",
      "You may not reproduce, redistribute, modify, or commercially exploit any Site content without prior written authorization from Roacs Corporation.",
    ],
  },
  {
    id: "ai-assistant-terms",
    num: "04",
    title: "Roxy AI Assistant & Informational Content",
    summary: "Roxy answers and website estimates are informational only; binding terms require a signed SOW/MSA.",
    paragraphs: [
      "The Site provides Roxy, an AI-powered assistant, along with case studies, technical articles, and calculators for general informational purposes.",
    ],
    bullets: [
      {
        label: "No Binding Commitments",
        text: "AI-generated responses, architectural estimates, and website summaries do not constitute binding quotes, SLAs, or contractual warranties.",
      },
      {
        label: "Official Proposals",
        text: "All project scopes, pricing, delivery timelines, and service-level commitments are governed exclusively by a mutually executed Master Services Agreement (MSA) or Statement of Work (SOW).",
      },
    ],
  },
  {
    id: "client-engagements",
    num: "05",
    title: "Enterprise Services & Client Agreements",
    summary: "Signed MSAs, SOWs, and product licenses always take precedence over general website terms.",
    paragraphs: [
      "Custom software development, AI system deployment, cloud engineering, and enterprise product licensing provided by Roacs Corporation are governed by separate written agreements executed between Roacs and the client.",
      "In the event of any conflict between these Terms of Service and an executed MSA, SOW, or license agreement, the executed client agreement controls.",
    ],
  },
  {
    id: "disclaimers",
    num: "06",
    title: "Disclaimers & Availability",
    summary: "Website content is provided \"as is\" and may be updated as our platforms evolve.",
    paragraphs: [
      "The Site and its informational content are provided on an \"as is\" and \"as available\" basis without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement.",
      "We strive to keep all technical descriptions and platform details up to date, but we reserve the right to update, modify, or discontinue any portion of the Site at any time without notice.",
    ],
  },
  {
    id: "limitation-liability",
    num: "07",
    title: "Limitation of Liability",
    summary: "Roacs is not liable for indirect or consequential damages arising from general website browsing.",
    paragraphs: [
      "To the maximum extent permitted by applicable law, Roacs Corporation and its officers, directors, engineers, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of, or inability to use, this Site.",
    ],
  },
  {
    id: "governing-law",
    num: "08",
    title: "Changes to Terms & Governing Law",
    summary: "Updates take effect when posted here with a revised effective date.",
    paragraphs: [
      "We may revise these Terms of Service from time to time by posting an updated version on this page with a new effective date. Continued use of the Site after changes are posted constitutes acceptance of the revised terms.",
      "These Terms are governed by applicable laws in the jurisdictions where Roacs Corporation operates, without regard to conflict-of-law principles.",
    ],
  },
];

export function LegalGovernanceClient({ initialDoc }: { initialDoc: LegalDocKey }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeDoc, setActiveDoc] = useState<LegalDocKey>(initialDoc);
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"full" | "summary">("full");
  const [activeId, setActiveId] = useState<string>(
    initialDoc === "privacy" ? PRIVACY_SECTIONS[0].id : TERMS_SECTIONS[0].id
  );
  const [progress, setProgress] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [consentState, setConsentState] = useState<{ analytics: boolean; marketing: boolean }>({
    analytics: false,
    marketing: false,
  });

  const isPrivacy = activeDoc === "privacy";
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;
  const contactSectionId = isPrivacy ? "contact-privacy" : "terms-contact";
  const docPath = isPrivacy ? "/privacy-policy" : "/terms-of-service";

  const switchDoc = (next: LegalDocKey) => {
    if (next === activeDoc) return;
    setActiveDoc(next);
    setQuery("");
    setActiveId(next === "privacy" ? PRIVACY_SECTIONS[0].id : TERMS_SECTIONS[0].id);
    const nextPath = next === "privacy" ? "/privacy-policy" : "/terms-of-service";
    const nextTitle =
      next === "privacy"
        ? "Privacy Policy | Roacs Corporation"
        : "Terms of Service | Roacs Corporation";
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", nextPath);
      document.title = nextTitle;
    }
  };

  useEffect(() => {
    const onPop = () => {
      const p = window.location.pathname;
      if (p.includes("terms-of-service")) setActiveDoc("terms");
      else if (p.includes("privacy-policy")) setActiveDoc("privacy");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const syncConsent = () => {
      try {
        const raw = localStorage.getItem("roacs_cookie_consent");
        if (!raw) {
          setConsentState({ analytics: false, marketing: false });
          return;
        }
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        setConsentState({
          analytics: parsed.analytics === true,
          marketing: parsed.marketing === true,
        });
      } catch {
        setConsentState({ analytics: false, marketing: false });
      }
    };
    syncConsent();
    window.addEventListener("roacs-consent-updated", syncConsent);
    window.addEventListener("storage", syncConsent);
    return () => {
      window.removeEventListener("roacs-consent-updated", syncConsent);
      window.removeEventListener("storage", syncConsent);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeDoc]);

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter((s) => {
      const haystack = [
        s.title,
        s.summary,
        ...s.paragraphs,
        ...(s.bullets?.map((b) => `${b.label} ${b.text}`) ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, sections]);

  useEffect(() => {
    const ids = [...filteredSections.map((s) => s.id), contactSectionId];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredSections, contactSectionId]);

  const copyClauseLink = async (id: string) => {
    try {
      const url = `${window.location.origin}${docPath}#${id}`;
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1800);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div className="pp-page">
      <div className="pp-progress-track" aria-hidden="true">
        <div className="pp-progress-bar" style={{ width: `${progress}%` }} />
      </div>

      {/* Editorial Hero */}
      <section className="pp-hero">
        <Container>
          <div className="pp-hero-top">
            <p className="pp-eyebrow">
              {isPrivacy ? "Legal & Data Governance" : "Legal & Governance"}
            </p>

            {/* Smooth Spring-Animated Document Switcher */}
            <div className="pp-doc-switch" role="tablist" aria-label="Legal documents">
              {(
                [
                  { key: "privacy", label: "Privacy Policy" },
                  { key: "terms", label: "Terms of Service" },
                ] as const
              ).map((tab) => {
                const current = activeDoc === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={current}
                    className={`pp-doc-tab${current ? " is-current" : ""}`}
                    onClick={() => switchDoc(tab.key)}
                  >
                    {current && (
                      <motion.span
                        layoutId="pp-doc-pill"
                        className="pp-doc-pill-bg"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                      />
                    )}
                    <span className="pp-doc-tab-label">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDoc}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="pp-h1">
                {isPrivacy ? "Privacy Policy" : "Terms of Service"}
                <span>.</span>
              </h1>
              <p className="pp-lead">
                {isPrivacy
                  ? "How Roacs Corporation collects, uses, and protects your information across our enterprise website, contact channels, and Roxy AI assistant."
                  : "The terms governing your access to roacs.com, our technical resources, contact channels, and the Roxy AI assistant."}
              </p>

              {/* 3-Pillar Strip */}
              {isPrivacy ? (
                <div className="pp-pillars">
                  <div className="pp-pillar">
                    <Lock size={18} className="pp-pillar-ic" />
                    <div>
                      <strong>Zero Data Selling</strong>
                      <span>
                        Your contact and project details are never sold or rented to third parties.
                      </span>
                    </div>
                  </div>
                  <div className="pp-pillar">
                    <Cookie size={18} className="pp-pillar-ic" />
                    <div>
                      <strong>Consent-First Analytics</strong>
                      <span>
                        GA4 tracking stays off until you explicitly opt in via Cookie Preferences.
                      </span>
                    </div>
                  </div>
                  <div className="pp-pillar">
                    <ShieldCheck size={18} className="pp-pillar-ic" />
                    <div>
                      <strong>Enterprise Security</strong>
                      <span>
                        Protected with TLS transport encryption and strict access controls.
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="pp-pillars">
                  <div className="pp-pillar">
                    <Briefcase size={18} className="pp-pillar-ic" />
                    <div>
                      <strong>Contract Clarity</strong>
                      <span>
                        Signed MSAs and SOWs always govern client IP, SLAs, and delivery terms.
                      </span>
                    </div>
                  </div>
                  <div className="pp-pillar">
                    <Bot size={18} className="pp-pillar-ic" />
                    <div>
                      <strong>AI Transparency</strong>
                      <span>
                        Roxy provides fast guidance; formal quotes come from our architects.
                      </span>
                    </div>
                  </div>
                  <div className="pp-pillar">
                    <Scale size={18} className="pp-pillar-ic" />
                    <div>
                      <strong>Enterprise Standards</strong>
                      <span>
                        Built for clear procurement, compliance, and responsible platform use.
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="pp-meta-row">
            <div className="pp-meta-items">
              <span>
                Effective Date: <strong>December 18, 2026</strong>
              </span>
              <span>
                {isPrivacy ? "Data Controller" : "Entity"}: <strong>Roacs Corporation</strong>
              </span>
              <span>
                {isPrivacy ? "Privacy" : "Legal"} Contact:{" "}
                <a href="mailto:info@roacs.com" className="pp-inline-link">
                  info@roacs.com
                </a>
              </span>
            </div>
            <button type="button" className="pp-print-btn" onClick={() => window.print()}>
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="pp-body">
        <Container>
          <div className="pp-toolbar">
            <div className="pp-search-wrap">
              <Search size={15} className="pp-search-ic" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isPrivacy
                    ? "Search clauses (e.g., cookies, Roxy, retention, rights)..."
                    : "Search terms (e.g., MSA, IP, Roxy, liability)..."
                }
                aria-label="Search legal clauses"
                className="pp-search-input"
              />
              {query && (
                <button
                  type="button"
                  className="pp-search-clear"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="pp-mode-group" role="group" aria-label="Reading mode">
              <button
                type="button"
                className={`pp-mode-btn${viewMode === "full" ? " is-active" : ""}`}
                onClick={() => setViewMode("full")}
              >
                <FileText size={13} />
                <span>Full Legal Text</span>
              </button>
              <button
                type="button"
                className={`pp-mode-btn${viewMode === "summary" ? " is-active" : ""}`}
                onClick={() => setViewMode("summary")}
              >
                <Eye size={13} />
                <span>At a Glance</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDoc}
              className="pp-layout"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Sticky Table of Contents */}
              <aside className="pp-rail" aria-label="Document sections">
                <p className="pp-rail-title">On This Page</p>
                <ul className="pp-toc">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className={activeId === s.id ? "is-active" : undefined}>
                        <span className="pp-toc-num">{s.num}</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={`#${contactSectionId}`}
                      className={activeId === contactSectionId ? "is-active" : undefined}
                    >
                      <span className="pp-toc-num">09</span>
                      <span>
                        {isPrivacy ? "Policy Updates & Contact" : "Questions & Contact"}
                      </span>
                    </a>
                  </li>
                </ul>

                {isPrivacy ? (
                  <>
                    <div className="pp-consent-status">
                      <div className="pp-consent-status-title">
                        <Cookie size={13} color="#A81010" />
                        <span>Your Current Consent</span>
                      </div>
                      <div className="pp-consent-pills">
                        <span className="pp-status-pill is-granted">Essential: Active</span>
                        <span
                          className={`pp-status-pill${consentState.analytics ? " is-granted" : ""}`}
                        >
                          Analytics: {consentState.analytics ? "Granted" : "Denied"}
                        </span>
                        <span
                          className={`pp-status-pill${consentState.marketing ? " is-granted" : ""}`}
                        >
                          Marketing: {consentState.marketing ? "Granted" : "Denied"}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="pp-cookie-btn"
                      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
                    >
                      <SlidersHorizontal size={14} />
                      <span>Manage Cookie Preferences</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="pp-cookie-btn"
                    onClick={() => switchDoc("privacy")}
                  >
                    <ShieldCheck size={14} />
                    <span>View Privacy Policy</span>
                  </button>
                )}
              </aside>

              {/* Clauses */}
              <div className="pp-sections">
                {filteredSections.length === 0 ? (
                  <div className="pp-empty">
                    <p>No clauses matched &ldquo;{query}&rdquo;.</p>
                  </div>
                ) : (
                  filteredSections.map((section) => (
                    <article key={section.id} id={section.id} className="pp-card">
                      <div className="pp-card-head">
                        <div className="pp-card-title-group">
                          <span className="pp-num">{section.num}</span>
                          <h2>{section.title}</h2>
                        </div>
                        <button
                          type="button"
                          className="pp-copy-link"
                          onClick={() => copyClauseLink(section.id)}
                          title="Copy link to clause"
                        >
                          {copiedId === section.id ? <Check size={12} /> : <Link2 size={12} />}
                          <span>{copiedId === section.id ? "Copied" : "Link"}</span>
                        </button>
                      </div>

                      <div className="pp-tldr">
                        <span className="pp-tldr-tag">Key Takeaway</span>
                        {section.summary}
                      </div>

                      {viewMode === "full" && (
                        <>
                          {section.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                          {section.bullets && (
                            <ul className="pp-list">
                              {section.bullets.map((b) => (
                                <li key={b.label}>
                                  <strong>{b.label}:</strong> {b.text}
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      )}
                    </article>
                  ))
                )}

                <article id={contactSectionId} className="pp-card">
                  <div className="pp-card-head">
                    <div className="pp-card-title-group">
                      <span className="pp-num">09</span>
                      <h2>{isPrivacy ? "Policy Updates & Contact Details" : "Questions & Contact"}</h2>
                    </div>
                    <button
                      type="button"
                      className="pp-copy-link"
                      onClick={() => copyClauseLink(contactSectionId)}
                      title="Copy link to clause"
                    >
                      {copiedId === contactSectionId ? <Check size={12} /> : <Link2 size={12} />}
                      <span>{copiedId === contactSectionId ? "Copied" : "Link"}</span>
                    </button>
                  </div>
                  <p>
                    {isPrivacy
                      ? "We may update this Privacy Policy periodically to reflect changes in our platforms, legal requirements, or data practices. Any updates will be posted on this page with a revised effective date."
                      : "If you have questions regarding these Terms of Service or require formal enterprise procurement terms, please contact our team:"}
                  </p>
                  <div className="pp-contact-box">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontWeight: 700,
                      }}
                    >
                      {isPrivacy ? (
                        <ShieldCheck size={17} color="#A81010" />
                      ) : (
                        <FileText size={17} color="#A81010" />
                      )}
                      <span>
                        {isPrivacy
                          ? "Roacs Corporation — Privacy & Compliance"
                          : "Roacs Corporation — Legal & Enterprise Affairs"}
                      </span>
                    </div>
                    <span>
                      Email:{" "}
                      <a href="mailto:info@roacs.com" className="pp-inline-link">
                        info@roacs.com
                      </a>
                    </span>
                    <span>US Office: +1 (415) 890-4320 · India Office: +91 80 4123 8900</span>
                    <div style={{ marginTop: "0.35rem" }}>
                      <Link
                        href="/contact"
                        className="pp-inline-link"
                        style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
                      >
                        <span>Contact our team</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>
    </div>
  );
}
