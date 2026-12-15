"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/common/Container";
import { useLanguage } from "@/lib/i18n";
import { NAV_FOOTER_TRANSLATIONS } from "@/lib/translations/navFooter";
import { Globe, Mail, Share2, ChevronRight } from "lucide-react";

const FOOTER_OFFICES = [
  {
    code: "US",
    country: "USA",
    timeZone: "America/Chicago",
  },
  {
    code: "KE",
    country: "Kenya",
    timeZone: "Africa/Nairobi",
  },
  {
    code: "CL",
    country: "Chile",
    timeZone: "America/Santiago",
  },
  {
    code: "RE",
    country: "RÃ©union",
    timeZone: "Indian/Reunion",
  },
  {
    code: "IN",
    country: "India",
    timeZone: "Asia/Kolkata",
  },
];

function OfficeClock({ timeZone, now }: { timeZone: string; now: Date | null }) {
  let hourDeg = 0;
  let minDeg = 0;
  let secDeg = 0;

  if (now) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hour12: false,
    }).formatToParts(now);

    const get = (type: string) =>
      Number(parts.find((p) => p.type === type)?.value ?? 0);

    const hours = get("hour") % 12;
    const minutes = get("minute");
    const seconds = get("second");

    hourDeg = hours * 30 + minutes * 0.5;
    minDeg = minutes * 6 + seconds * 0.1;
    secDeg = seconds * 6;
  }

  return (
    <svg
      width="96"
      height="96"
      viewBox="0 0 40 40"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {/* Hour hand */}
      <line
        x1="20"
        y1="20"
        x2="20"
        y2="10.5"
        stroke="#18181B"
        strokeWidth="2.2"
        strokeLinecap="round"
        transform={`rotate(${hourDeg} 20 20)`}
      />
      {/* Minute hand */}
      <line
        x1="20"
        y1="20"
        x2="20"
        y2="6.5"
        stroke="#A81010"
        strokeWidth="1.8"
        strokeLinecap="round"
        transform={`rotate(${minDeg} 20 20)`}
      />
      {/* Second hand */}
      <line
        x1="20"
        y1="20"
        x2="20"
        y2="5.5"
        stroke="rgba(24, 24, 27, 0.45)"
        strokeWidth="0.9"
        strokeLinecap="round"
        transform={`rotate(${secDeg} 20 20)`}
      />
      <circle cx="20" cy="20" r="1.8" fill="#A81010" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { locale } = useLanguage();
  const t = NAV_FOOTER_TRANSLATIONS[locale].footer;
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !agreed) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      style={{
        backgroundColor: "#F6F5F1",
        color: "#18181B",
        borderTop: "1px solid #E2E8F0",
      }}
    >
      <Container wide>
        <div
          style={{
            paddingTop: "clamp(3.25rem, 6vw, 4.75rem)",
            paddingBottom: "clamp(2.5rem, 5vw, 3.5rem)",
            display: "grid",
            gridTemplateColumns: "minmax(200px, 0.75fr) minmax(460px, 1.85fr) minmax(260px, 0.95fr)",
            gap: "clamp(2rem, 4vw, 3.5rem)",
            alignItems: "start",
          }}
          className="footer-main-grid"
        >
          <style>{`
            @media (max-width: 1080px) {
              .footer-main-grid {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>

          {/* Left Column: Roacs Logo + Direct Contact + Socials (Instagram, Indeed, LinkedIn, X) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <Link href="/" style={{ display: "inline-block", width: "136px", height: "38px", position: "relative" }}>
              <Image
                src="/logos/roacs-logo.png"
                alt="Roacs Corporation"
                fill
                sizes="136px"
                style={{ objectFit: "contain", objectPosition: "left center" }}
              />
            </Link>

            <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#18181B", lineHeight: 1.5 }}>
              {t.contactIntro}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", fontSize: "0.86rem" }}>
              <a href="mailto:info@roacs.com" style={{ color: "#A81010", textDecoration: "none" }}>
                info@roacs.com
              </a>
              <a href="tel:+13202001910" style={{ color: "#18181B", textDecoration: "none", fontWeight: 500 }}>
                +1 (320) 200-1910
              </a>
              <Link href="/privacy-policy" style={{ color: "#52525B", textDecoration: "none" }}>
                {t.privacyPolicy}
              </Link>
              <Link href="/terms-of-service" style={{ color: "#52525B", textDecoration: "none" }}>
                {t.termsOfService}
              </Link>
            </div>

            {/* Social Icons: Instagram, LinkedIn, X */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", paddingTop: "0.25rem" }}>
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{ color: "#A1A1AA", display: "inline-flex" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{ color: "#A1A1AA", display: "inline-flex" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                style={{ color: "#A1A1AA", display: "inline-flex" }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Center Column: Top 3 + Bottom 2 Global Clocks with Bold Country Codes */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.75rem",
            }}
          >
            {/* Top Row: 3 Clocks */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, auto)",
                justifyContent: "center",
                gap: "clamp(1.25rem, 2.2vw, 2.25rem)",
              }}
            >
              {FOOTER_OFFICES.slice(0, 3).map((office) => (
                <div
                  key={office.code}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.65rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: '"Space Grotesk", var(--font-heading), sans-serif',
                      fontSize: "clamp(2.25rem, 3.2vw, 3rem)",
                      fontWeight: 700,
                      lineHeight: 1,
                      letterSpacing: "-0.03em",
                      color: "#18181B",
                    }}
                  >
                    {office.code}
                  </span>
                  <OfficeClock timeZone={office.timeZone} now={now} />
                </div>
              ))}
            </div>

            {/* Bottom Row: 2 Clocks */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, auto)",
                justifyContent: "center",
                gap: "clamp(1.25rem, 2.2vw, 2.25rem)",
              }}
            >
              {FOOTER_OFFICES.slice(3, 5).map((office) => (
                <div
                  key={office.code}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.65rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: '"Space Grotesk", var(--font-heading), sans-serif',
                      fontSize: "clamp(2.25rem, 3.2vw, 3rem)",
                      fontWeight: 700,
                      lineHeight: 1,
                      letterSpacing: "-0.03em",
                      color: "#18181B",
                    }}
                  >
                    {office.code}
                  </span>
                  <OfficeClock timeZone={office.timeZone} now={now} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Newsletter / Updates Form */}
          <div>
            <h4
              style={{
                margin: "0 0 1.15rem",
                fontSize: "0.94rem",
                fontWeight: 600,
                lineHeight: 1.4,
                color: "#18181B",
              }}
            >
              {t.newsletterHeading}
            </h4>

            {subscribed ? (
              <div
                style={{
                  padding: "1rem",
                  backgroundColor: "rgba(168, 16, 16, 0.08)",
                  border: "1px solid rgba(168, 16, 16, 0.35)",
                  borderRadius: "4px",
                  fontSize: "0.875rem",
                  color: "#18181B",
                }}
              >
                {t.newsletterSuccess}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletterPlaceholder}
                  style={{
                    width: "100%",
                    padding: "0.85rem 1rem",
                    backgroundColor: "#F8FAFC",
                    border: "1px solid #CBD5E1",
                    borderRadius: "2px",
                    color: "#18181B",
                    fontSize: "0.875rem",
                    outline: "none",
                  }}
                />

                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.65rem",
                    fontSize: "0.78rem",
                    lineHeight: 1.5,
                    color: "#52525B",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    style={{ marginTop: "3px", flexShrink: 0 }}
                  />
                  <span>
                    {t.newsletterConsentPrefix}{" "}
                    <strong style={{ color: "#18181B", fontWeight: 600 }}>
                      {t.newsletterConsentBold}
                    </strong>
                  </span>
                </label>

                <div>
                  <button
                    type="submit"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      backgroundColor: "#A81010",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "2px",
                      padding: "0.75rem 1.75rem",
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                    }}
                  >
                    <span>{t.send}</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          style={{
            borderTop: "1px solid #E2E8F0",
            padding: "1.35rem 0",
            textAlign: "center",
            fontSize: "0.82rem",
            color: "#64748B",
          }}
        >
          {t.copyrightPrefix} {currentYear}. {t.copyrightSuffix}
        </div>
      </Container>
    </footer>
  );
}
