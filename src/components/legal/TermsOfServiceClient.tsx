"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Check,
  Eye,
  FileText,
  Link2,
  Printer,
  Scale,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import "./PrivacyPolicy.css";

interface TermsSection {
  id: string;
  num: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
}

const TERMS_SECTIONS: TermsSection[] = [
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

export function TermsOfServiceClient() {
  const shouldReduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"full" | "summary">("full");
  const [activeId, setActiveId] = useState<string>(TERMS_SECTIONS[0].id);
  const [progress, setProgress] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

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
    if (!q) return TERMS_SECTIONS;
    return TERMS_SECTIONS.filter((s) => {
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
    const ids = [...filteredSections.map((s) => s.id), "terms-contact"];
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

  const copyClauseLink = async (id: string) => {
    try {
      const url = `${window.location.origin}/terms-of-service#${id}`;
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
            <p className="pp-eyebrow">Legal &amp; Governance</p>
            <nav className="pp-doc-switch" aria-label="Legal documents">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-of-service" className="is-current">
                Terms of Service
              </Link>
            </nav>
          </div>

          <motion.h1
            className="pp-h1"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Terms of Service<span>.</span>
          </motion.h1>
          <p className="pp-lead">
            The terms governing your access to roacs.com, our technical resources,
            contact channels, and the Roxy AI assistant.
          </p>

          {/* 3-Pillar Governance Highlights */}
          <div className="pp-pillars">
            <div className="pp-pillar">
              <Briefcase size={18} className="pp-pillar-ic" />
              <div>
                <strong>Contract Clarity</strong>
                <span>Signed MSAs and SOWs always govern client IP, SLAs, and delivery terms.</span>
              </div>
            </div>
            <div className="pp-pillar">
              <Bot size={18} className="pp-pillar-ic" />
              <div>
                <strong>AI Transparency</strong>
                <span>Roxy provides fast guidance; formal quotes come from our architects.</span>
              </div>
            </div>
            <div className="pp-pillar">
              <Scale size={18} className="pp-pillar-ic" />
              <div>
                <strong>Enterprise Standards</strong>
                <span>Built for clear procurement, compliance, and responsible platform use.</span>
              </div>
            </div>
          </div>

          <div className="pp-meta-row">
            <div className="pp-meta-items">
              <span>
                Effective Date: <strong>December 18, 2026</strong>
              </span>
              <span>
                Entity: <strong>Roacs Corporation</strong>
              </span>
              <span>
                Legal Contact:{" "}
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
                placeholder="Search terms (e.g., MSA, IP, Roxy, liability)..."
                aria-label="Search terms of service clauses"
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
            {/* Sticky Table of Contents */}
            <aside className="pp-rail" aria-label="Terms of service sections">
              <p className="pp-rail-title">On This Page</p>
              <ul className="pp-toc">
                {TERMS_SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={activeId === s.id ? "is-active" : undefined}>
                      <span className="pp-toc-num">{s.num}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#terms-contact"
                    className={activeId === "terms-contact" ? "is-active" : undefined}
                  >
                    <span className="pp-toc-num">09</span>
                    <span>Questions &amp; Contact</span>
                  </a>
                </li>
              </ul>

              <Link
                href="/privacy-policy"
                className="pp-cookie-btn"
                style={{ textDecoration: "none" }}
              >
                <ShieldCheck size={14} />
                <span>View Privacy Policy</span>
              </Link>
            </aside>

            {/* Sections */}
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

              <article id="terms-contact" className="pp-card">
                <div className="pp-card-head">
                  <div className="pp-card-title-group">
                    <span className="pp-num">09</span>
                    <h2>Questions &amp; Contact</h2>
                  </div>
                  <button
                    type="button"
                    className="pp-copy-link"
                    onClick={() => copyClauseLink("terms-contact")}
                    title="Copy link to clause"
                  >
                    {copiedId === "terms-contact" ? <Check size={12} /> : <Link2 size={12} />}
                    <span>{copiedId === "terms-contact" ? "Copied" : "Link"}</span>
                  </button>
                </div>
                <p>
                  If you have questions regarding these Terms of Service or require formal
                  enterprise procurement terms, please contact our team:
                </p>
                <div className="pp-contact-box">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700 }}>
                    <FileText size={17} color="#A81010" />
                    <span>Roacs Corporation — Legal &amp; Enterprise Affairs</span>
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
