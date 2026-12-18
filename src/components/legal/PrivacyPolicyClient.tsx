"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { OPEN_PREFERENCES_EVENT } from "@/components/common/CookieConsent";
import {
  ArrowRight,
  Check,
  Cookie,
  Eye,
  FileText,
  Link2,
  Lock,
  Printer,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import "./PrivacyPolicy.css";

interface PolicySection {
  id: string;
  num: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
}

const POLICY_SECTIONS: PolicySection[] = [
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

export function PrivacyPolicyClient() {
  const shouldReduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"full" | "summary">("full");
  const [activeId, setActiveId] = useState<string>(POLICY_SECTIONS[0].id);
  const [progress, setProgress] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [consentState, setConsentState] = useState<{ analytics: boolean; marketing: boolean }>({
    analytics: false,
    marketing: false,
  });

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
  }, []);

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return POLICY_SECTIONS;
    return POLICY_SECTIONS.filter((s) => {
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
  }, [query]);

  useEffect(() => {
    const ids = [...filteredSections.map((s) => s.id), "contact-privacy"];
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
  }, [filteredSections]);

  const openCookiePreferences = () => {
    window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT));
  };

  const copyClauseLink = async (id: string) => {
    try {
      const url = `${window.location.origin}/privacy-policy#${id}`;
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
            <p className="pp-eyebrow">Legal &amp; Data Governance</p>
            <nav className="pp-doc-switch" aria-label="Legal documents">
              <Link href="/privacy-policy" className="is-current">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service">Terms of Service</Link>
            </nav>
          </div>

          <motion.h1
            className="pp-h1"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Privacy Policy<span>.</span>
          </motion.h1>
          <p className="pp-lead">
            How Roacs Corporation collects, uses, and protects your information across our
            enterprise website, contact channels, and Roxy AI assistant.
          </p>

          {/* 3-Pillar Privacy Commitments */}
          <div className="pp-pillars">
            <div className="pp-pillar">
              <Lock size={18} className="pp-pillar-ic" />
              <div>
                <strong>Zero Data Selling</strong>
                <span>Your contact and project details are never sold or rented to third parties.</span>
              </div>
            </div>
            <div className="pp-pillar">
              <Cookie size={18} className="pp-pillar-ic" />
              <div>
                <strong>Consent-First Analytics</strong>
                <span>GA4 tracking stays off until you explicitly opt in via Cookie Preferences.</span>
              </div>
            </div>
            <div className="pp-pillar">
              <ShieldCheck size={18} className="pp-pillar-ic" />
              <div>
                <strong>Enterprise Security</strong>
                <span>Protected with TLS transport encryption and strict access controls.</span>
              </div>
            </div>
          </div>

          <div className="pp-meta-row">
            <div className="pp-meta-items">
              <span>
                Effective Date: <strong>December 18, 2026</strong>
              </span>
              <span>
                Data Controller: <strong>Roacs Corporation</strong>
              </span>
              <span>
                Privacy Contact:{" "}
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
          {/* Interactive Search & Reading Mode Bar */}
          <div className="pp-toolbar">
            <div className="pp-search-wrap">
              <Search size={15} className="pp-search-ic" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search clauses (e.g., cookies, Roxy, retention, rights)..."
                aria-label="Search privacy policy clauses"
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

          <div className="pp-layout">
            {/* Sticky Table of Contents + Live Consent Status */}
            <aside className="pp-rail" aria-label="Privacy policy sections">
              <p className="pp-rail-title">On This Page</p>
              <ul className="pp-toc">
                {POLICY_SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={activeId === s.id ? "is-active" : undefined}>
                      <span className="pp-toc-num">{s.num}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact-privacy"
                    className={activeId === "contact-privacy" ? "is-active" : undefined}
                  >
                    <span className="pp-toc-num">09</span>
                    <span>Policy Updates &amp; Contact</span>
                  </a>
                </li>
              </ul>

              <div className="pp-consent-status">
                <div className="pp-consent-status-title">
                  <Cookie size={13} color="#A81010" />
                  <span>Your Current Consent</span>
                </div>
                <div className="pp-consent-pills">
                  <span className="pp-status-pill is-granted">Essential: Active</span>
                  <span className={`pp-status-pill${consentState.analytics ? " is-granted" : ""}`}>
                    Analytics: {consentState.analytics ? "Granted" : "Denied"}
                  </span>
                  <span className={`pp-status-pill${consentState.marketing ? " is-granted" : ""}`}>
                    Marketing: {consentState.marketing ? "Granted" : "Denied"}
                  </span>
                </div>
              </div>

              <button type="button" className="pp-cookie-btn" onClick={openCookiePreferences}>
                <SlidersHorizontal size={14} />
                <span>Manage Cookie Preferences</span>
              </button>
            </aside>

            {/* Policy Sections */}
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

              <article id="contact-privacy" className="pp-card">
                <div className="pp-card-head">
                  <div className="pp-card-title-group">
                    <span className="pp-num">09</span>
                    <h2>Policy Updates &amp; Contact Details</h2>
                  </div>
                  <button
                    type="button"
                    className="pp-copy-link"
                    onClick={() => copyClauseLink("contact-privacy")}
                    title="Copy link to clause"
                  >
                    {copiedId === "contact-privacy" ? <Check size={12} /> : <Link2 size={12} />}
                    <span>{copiedId === "contact-privacy" ? "Copied" : "Link"}</span>
                  </button>
                </div>
                <p>
                  We may update this Privacy Policy periodically to reflect changes in our
                  platforms, legal requirements, or data practices. Any updates will be posted on
                  this page with a revised effective date.
                </p>
                <p>
                  If you have questions about this Privacy Policy or wish to submit a data request,
                  please reach out to our team:
                </p>
                <div className="pp-contact-box">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700 }}>
                    <ShieldCheck size={17} color="#A81010" />
                    <span>Roacs Corporation — Privacy &amp; Compliance</span>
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
          </div>
        </Container>
      </section>
    </div>
  );
}
