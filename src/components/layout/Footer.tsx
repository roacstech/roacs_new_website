"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { OPEN_PREFERENCES_EVENT } from "@/components/common/CookieConsent";
import { useLanguage } from "@/lib/i18n";
import { NAV_FOOTER_TRANSLATIONS } from "@/lib/translations/navFooter";
import { SITE_MISC_TRANSLATIONS } from "@/lib/translations/siteMisc";

const FOOTER_OFFICES: {
  code: string;
  timeZone: string;
  labels: Record<"en" | "fr" | "es" | "ar", string>;
}[] = [
  {
    code: "US",
    timeZone: "America/Chicago",
    labels: {
      en: "USA",
      fr: "États-Unis",
      es: "EE. UU.",
      ar: "الولايات المتحدة",
    },
  },
  {
    code: "KE",
    timeZone: "Africa/Nairobi",
    labels: {
      en: "Kenya",
      fr: "Kenya",
      es: "Kenia",
      ar: "كينيا",
    },
  },
  {
    code: "CL",
    timeZone: "America/Santiago",
    labels: {
      en: "Chile",
      fr: "Chili",
      es: "Chile",
      ar: "تشيلي",
    },
  },
  {
    code: "RE",
    timeZone: "Indian/Reunion",
    labels: {
      en: "Réunion",
      fr: "La Réunion",
      es: "Reunión",
      ar: "ريونيون",
    },
  },
  {
    code: "IN",
    timeZone: "Asia/Kolkata",
    labels: {
      en: "India",
      fr: "Inde",
      es: "India",
      ar: "الهند",
    },
  },
];

const QUICK_LINKS: Record<
  "en" | "fr" | "es" | "ar",
  {
    exploreTitle: string;
    resourcesTitle: string;
    explore: { label: string; href: string }[];
    resources: { label: string; href: string }[];
  }
> = {
  en: {
    exploreTitle: "Explore",
    resourcesTitle: "Resources",
    explore: [
      { label: "Services", href: "/services" },
      { label: "Products", href: "/products" },
      { label: "Industries", href: "/industries" },
      { label: "About Us", href: "/about" },
    ],
    resources: [
      { label: "Blogs", href: "/blog" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Insights", href: "/insights" },
      { label: "Whitepapers", href: "/whitepapers" },
    ],
  },
  fr: {
    exploreTitle: "Explorer",
    resourcesTitle: "Ressources",
    explore: [
      { label: "Services", href: "/services" },
      { label: "Produits", href: "/products" },
      { label: "Secteurs", href: "/industries" },
      { label: "À propos", href: "/about" },
    ],
    resources: [
      { label: "Blogs", href: "/blog" },
      { label: "Études de cas", href: "/case-studies" },
      { label: "Analyses", href: "/insights" },
      { label: "Livres blancs", href: "/whitepapers" },
    ],
  },
  es: {
    exploreTitle: "Explorar",
    resourcesTitle: "Recursos",
    explore: [
      { label: "Servicios", href: "/services" },
      { label: "Productos", href: "/products" },
      { label: "Industrias", href: "/industries" },
      { label: "Nosotros", href: "/about" },
    ],
    resources: [
      { label: "Blogs", href: "/blog" },
      { label: "Casos de estudio", href: "/case-studies" },
      { label: "Análisis", href: "/insights" },
      { label: "Whitepapers", href: "/whitepapers" },
    ],
  },
  ar: {
    exploreTitle: "استكشف",
    resourcesTitle: "الموارد",
    explore: [
      { label: "الخدمات", href: "/services" },
      { label: "المنتجات", href: "/products" },
      { label: "القطاعات", href: "/industries" },
      { label: "من نحن", href: "/about" },
    ],
    resources: [
      { label: "المدونة", href: "/blog" },
      { label: "دراسات الحالة", href: "/case-studies" },
      { label: "الرؤى والتحليلات", href: "/insights" },
      { label: "الأوراق البيضاء", href: "/whitepapers" },
    ],
  },
};

const MARQUEE_TEXT: Record<"en" | "fr" | "es" | "ar", string> = {
  en: "ROACS CORPORATION — ENTERPRISE AI — CLOUD ARCHITECTURE — CUSTOM SOFTWARE — ",
  fr: "ROACS CORPORATION — IA D'ENTREPRISE — ARCHITECTURE CLOUD — LOGICIELS SUR MESURE — ",
  es: "ROACS CORPORATION — IA EMPRESARIAL — ARQUITECTURA CLOUD — SOFTWARE A MEDIDA — ",
  ar: "ROACS CORPORATION — ذكاء اصطناعي للمؤسسات — هندسة سحابية — برمجيات مخصصة — ",
};

function OfficeClock({
  code,
  timeZone,
  now,
}: {
  code: string;
  timeZone: string;
  now: Date | null;
}) {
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

  const angles = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      width="76"
      height="76"
      viewBox="0 0 60 60"
      aria-hidden="true"
      className="footer-clock-svg"
    >
      {/* Unified light solid hairline ring for all 5 clocks */}
      <circle
        cx="30"
        cy="30"
        r="28.5"
        fill="none"
        stroke="rgba(11, 21, 40, 0.1)"
        strokeWidth="0.9"
      />

      <g
        fontFamily='var(--font-bona-nova), Georgia, serif'
        fontSize="6.5"
        fontWeight="600"
        fill="rgba(11, 21, 40, 0.38)"
        textAnchor="middle"
        dominantBaseline="central"
      >
        <text x="30" y="9">12</text>
        <text x="51" y="30">3</text>
        <text x="30" y="51">6</text>
        <text x="9" y="30">9</text>
      </g>

      {/* Hour hand */}
      <line
        x1="30"
        y1="30"
        x2="30"
        y2="17"
        stroke="#0B1528"
        strokeWidth="2.2"
        strokeLinecap="round"
        transform={`rotate(${hourDeg} 30 30)`}
      />
      {/* Minute hand */}
      <line
        x1="30"
        y1="30"
        x2="30"
        y2="12"
        stroke="#A81010"
        strokeWidth="1.6"
        strokeLinecap="round"
        transform={`rotate(${minDeg} 30 30)`}
      />
      {/* Second hand */}
      <line
        x1="30"
        y1="33"
        x2="30"
        y2="10"
        stroke="rgba(11, 21, 40, 0.42)"
        strokeWidth="0.85"
        strokeLinecap="round"
        transform={`rotate(${secDeg} 30 30)`}
      />
      <circle cx="30" cy="30" r="2" fill="#A81010" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { locale, isRTL } = useLanguage();
  const t = NAV_FOOTER_TRANSLATIONS[locale].footer;
  const cookieCopy = SITE_MISC_TRANSLATIONS[locale].cookie;
  const marqueeText = MARQUEE_TEXT[locale];
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [newsletterUnavailable, setNewsletterUnavailable] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const initId = window.setTimeout(() => setNow(new Date()), 0);
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.clearTimeout(initId);
      window.clearInterval(id);
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !agreed) return;
    setNewsletterUnavailable(true);
  };

  return (
    <footer
      style={{
        backgroundColor: "#F6F5F1",
        color: "#18181B",
        borderTop: "1px solid #E2E8F0",
      }}
    >
      <style>{`
        .footer-main-grid {
          padding: clamp(2.5rem, 4.5vw, 3.75rem) 0 clamp(2.25rem, 3.5vw, 3rem);
          display: grid;
          grid-template-columns: minmax(280px, 1.15fr) minmax(330px, 1.4fr) minmax(260px, 0.95fr);
          gap: clamp(1.5rem, 2.5vw, 2.5rem);
          align-items: center;
        }
        .footer-contact-col {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
          min-width: 0;
        }
        .footer-contact-details {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          font-size: 0.85rem;
          align-items: flex-start;
          min-width: 0;
        }
        .footer-phones-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.25rem 0.45rem;
          color: #18181B;
          font-weight: 500;
        }
        .footer-addresses-list {
          display: flex;
          flex-direction: column;
          gap: 0.22rem;
          font-size: 0.75rem;
          line-height: 1.45;
          color: #52525B;
          margin-top: 0.15rem;
          overflow-wrap: anywhere;
        }
        .footer-address-label {
          color: #18181B;
          font-weight: 600;
        }
        .footer-policy-links {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.25rem 0.45rem;
          font-size: 0.8rem;
          color: #52525B;
          margin-top: 0.2rem;
        }
        .footer-clocks-inline {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: clamp(0.35rem, 0.9vw, 0.95rem);
          align-items: center;
          justify-items: center;
          min-width: 0;
        }
        .footer-clock-svg {
          width: clamp(54px, 4.6vw, 74px);
          height: auto;
          flex-shrink: 0;
        }
        .footer-clock-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          min-width: 0;
        }
        .footer-right-col {
          display: flex;
          flex-direction: column;
          align-self: start;
          padding-top: 0.35rem;
          min-width: 0;
          width: 100%;
        }
        .footer-socials-right {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 1rem;
          margin-top: 1.15rem;
        }
        .footer-links-group {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem 2rem;
        }
        .footer-col-heading {
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #64748B;
          margin: 0 0 1rem;
        }
        html[dir="rtl"] .footer-col-heading {
          letter-spacing: 0;
          text-transform: none;
          font-size: 0.86rem;
        }
        .footer-quick-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .footer-quick-link {
          color: #0B1528;
          font-size: 0.92rem;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s ease, transform 0.2s ease;
          display: inline-block;
        }
        .footer-quick-link:hover {
          color: #A81010;
          transform: translateX(3px);
        }
        html[dir="rtl"] .footer-quick-link:hover {
          transform: translateX(-3px);
        }
        .footer-nl-bar {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-bottom: 1px solid rgba(11, 21, 40, 0.28);
          padding-bottom: 6px;
          transition: border-color 0.25s ease;
        }
        .footer-nl-bar:focus-within {
          border-bottom-color: #A81010;
        }
        .footer-nl-input {
          flex: 1;
          min-width: 0;
          background: transparent;
          border: none;
          outline: none;
          color: #18181B;
          font-size: 0.92rem;
          padding: 0.55rem 0;
        }
        .footer-nl-input::placeholder {
          color: #64748B;
        }
        .footer-nl-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background-color: #A81010;
          color: #FFFFFF;
          border: none;
          border-radius: 0;
          padding: 0.65rem 1.25rem;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          flex-shrink: 0;
          transition: background-color 0.22s ease;
        }
        .footer-nl-btn:hover {
          background-color: #0B1528;
        }
        html[dir="rtl"] .footer-nl-btn {
          letter-spacing: 0;
          text-transform: none;
          font-size: 0.88rem;
        }
        .footer-nl-arrow {
          flex-shrink: 0;
          transition: transform 0.22s ease;
        }
        .footer-nl-btn:hover .footer-nl-arrow {
          transform: translateX(3px);
        }
        html[dir="rtl"] .footer-nl-arrow {
          transform: scaleX(-1);
        }
        html[dir="rtl"] .footer-nl-btn:hover .footer-nl-arrow {
          transform: scaleX(-1) translateX(3px);
        }
        .footer-marquee-wrap {
          border: none;
          overflow: hidden;
          white-space: nowrap;
          padding: 0.75rem 0;
          background: transparent;
          user-select: none;
        }
        .footer-marquee-track {
          display: inline-flex;
          animation: footer-marquee-scroll 34s linear infinite;
        }
        .footer-marquee-wrap:hover .footer-marquee-track {
          animation-play-state: paused;
        }
        .footer-marquee-item {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(0.95rem, 1.5vw, 1.2rem);
          font-weight: 600;
          letter-spacing: 0.08em;
          color: rgba(11, 21, 40, 0.2);
          padding-inline-end: 0.75rem;
        }
        @keyframes footer-marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .footer-social-icon {
          color: #64748B;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: default;
          transition: color 0.22s ease, transform 0.22s ease;
        }
        .footer-social-icon[href] {
          cursor: pointer;
          color: #18181B;
        }
        .footer-social-icon:hover {
          transform: translateY(-2px);
        }
        .footer-social--ig:hover { color: #E4405F; }
        .footer-social--fb:hover { color: #1877F2; }
        .footer-social--li:hover { color: #0A66C2; }
        .footer-social--x:hover { color: #0B1528; }
        @media (max-width: 1220px) {
          .footer-main-grid {
            grid-template-columns: minmax(280px, 1.15fr) minmax(260px, 1fr);
            gap: 2.25rem 2.5rem;
            align-items: start;
          }
          .footer-clocks-inline {
            grid-column: 1 / -1;
            order: 3;
            grid-template-columns: repeat(5, minmax(0, 1fr));
            padding: 1.25rem 0 0.25rem;
            border-top: 1px solid rgba(11, 21, 40, 0.08);
          }
          .footer-clock-svg {
            width: 66px;
          }
          .footer-right-col {
            padding-top: 0;
          }
        }
        @media (max-width: 767px) {
          .footer-main-grid {
            grid-template-columns: 1fr;
            gap: 1.85rem;
          }
          .footer-clocks-inline {
            order: 0;
            border-top: none;
            padding: 0.5rem 0;
          }
          .footer-right-col {
            max-width: 480px;
          }
        }
        @media (max-width: 640px) {
          .footer-clocks-inline {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 1.15rem 0.65rem;
          }
          .footer-clock-svg {
            width: 58px;
          }
        }
        @media (max-width: 380px) {
          .footer-clocks-inline {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .footer-nl-btn {
            padding: 0.6rem 0.9rem;
            font-size: 0.74rem;
          }
        }
      `}</style>

      <Container wide>
        {/* Single Row Footer: Logo & Contact | 5 Borderless Clocks | Email Form */}
        <div className="footer-main-grid">
          {/* Start Column: Roacs Logo + Direct Contact + Global Office Addresses + Policies */}
          <div className="footer-contact-col">
            <Link
              href="/"
              style={{
                display: "inline-block",
                width: "136px",
                height: "38px",
                position: "relative",
              }}
            >
              <Image
                src="/logos/roacs-logo.png"
                alt="Roacs Corporation"
                fill
                sizes="136px"
                style={{
                  objectFit: "contain",
                  objectPosition: isRTL ? "right center" : "left center",
                }}
              />
            </Link>

            <div
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                color: "#18181B",
                lineHeight: 1.5,
              }}
            >
              {t.contactIntro}
            </div>

            <div className="footer-contact-details">
              <a
                href="mailto:info@roacs.com"
                dir="ltr"
                style={{
                  color: "#A81010",
                  textDecoration: "none",
                  unicodeBidi: "isolate",
                }}
              >
                info@roacs.com
              </a>

              <div className="footer-phones-row" dir="ltr" style={{ unicodeBidi: "isolate" }}>
                <a
                  href="tel:+919363282216"
                  style={{
                    color: "#18181B",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  IN: +91 93632 82216
                </a>
                <span aria-hidden="true" style={{ color: "#94A3B8" }}>·</span>
                <a
                  href="tel:+13203162929"
                  style={{
                    color: "#18181B",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  US: +1 320-316-2929
                </a>
              </div>

              <div className="footer-addresses-list" aria-label="Office Locations">
                <div>
                  <span className="footer-address-label">India (HQ):</span>{" "}
                  <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
                    82, KRM Residency, Kovilpalayam, Coimbatore, TN 641107
                  </span>
                </div>
                <div>
                  <span className="footer-address-label">USA:</span>{" "}
                  <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
                    3417 3rd St N, Saint Cloud, MN 56303
                  </span>
                </div>
                <div>
                  <span className="footer-address-label">Chile:</span>{" "}
                  <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
                    860, Santiago, Región Metropolitana de Santiago
                  </span>
                </div>
                <div>
                  <span className="footer-address-label">Réunion:</span>{" "}
                  <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
                    670, chemin Lagourgue, 97440 Saint-André
                  </span>
                </div>
              </div>

              <div className="footer-policy-links">
                <Link
                  href="/privacy-policy"
                  style={{ color: "#52525B", textDecoration: "none" }}
                >
                  {t.privacyPolicy}
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  href="/terms-of-service"
                  style={{ color: "#52525B", textDecoration: "none" }}
                >
                  {t.termsOfService}
                </Link>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))
                  }
                  style={{
                    padding: 0,
                    border: 0,
                    background: "transparent",
                    color: "#52525B",
                    font: "inherit",
                    cursor: "pointer",
                  }}
                >
                  {cookieCopy.customise}
                </button>
              </div>
            </div>
          </div>

          {/* Center Column: 5 Distinct Borderless Clocks Next to Logo */}
          <div className="footer-clocks-inline">
            {FOOTER_OFFICES.map((office) => (
              <div key={office.code} className="footer-clock-item">
                <OfficeClock code={office.code} timeZone={office.timeZone} now={now} />
                <span
                  style={{
                    fontFamily: isRTL
                      ? '"Noto Sans Arabic", var(--font-sans), sans-serif'
                      : 'var(--font-bona-nova), Georgia, serif',
                    fontStyle: isRTL ? "normal" : "italic",
                    fontSize: "clamp(0.84rem, 0.92vw, 1.04rem)",
                    fontWeight: isRTL ? 600 : 500,
                    lineHeight: 1.2,
                    color: "#18181B",
                    whiteSpace: "nowrap",
                  }}
                >
                  {office.labels[locale]}
                </span>
              </div>
            ))}
          </div>

          {/* End Column: Sleek Single-Line Underline Newsletter + Social Links */}
          <div className="footer-right-col">
            <h4
              style={{
                fontFamily: isRTL
                  ? '"Noto Sans Arabic", var(--font-sans), sans-serif'
                  : 'var(--font-bona-nova), Georgia, serif',
                fontSize: "0.98rem",
                fontWeight: 700,
                lineHeight: 1.45,
                color: "#0B1528",
                margin: "0 0 1rem",
              }}
            >
              {t.newsletterHeading}
            </h4>

            {newsletterUnavailable ? (
              <div
                style={{
                  padding: "0.95rem 1.15rem",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #A81010",
                  fontSize: "0.875rem",
                  color: "#18181B",
                }}
              >
                {t.newsletterUnavailable}
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}
              >
                <div className="footer-nl-bar">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.newsletterPlaceholder}
                    aria-label={t.newsletterPlaceholder}
                    className="footer-nl-input"
                  />
                  <button type="submit" className="footer-nl-btn">
                    <span>{t.send}</span>
                    <ArrowRight size={14} className="footer-nl-arrow" />
                  </button>
                </div>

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
                    style={{ marginTop: "3px", flexShrink: 0, accentColor: "#A81010" }}
                  />
                  <span>
                    {t.newsletterConsentPrefix}{" "}
                    <strong style={{ color: "#18181B", fontWeight: 600 }}>
                      {t.newsletterConsentBold}
                    </strong>
                  </span>
                </label>
              </form>
            )}

            {/* Social Links moved to right column */}
            <div className="footer-socials-right" aria-label="Social Media">
              <a
                aria-label="Instagram (coming soon)"
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
                className="footer-social-icon footer-social--ig"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                aria-label="Facebook (coming soon)"
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
                className="footer-social-icon footer-social--fb"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/company/roacs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Roacs Corporation on LinkedIn"
                className="footer-social-icon footer-social--li"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              <a
                aria-label="X (coming soon)"
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
                className="footer-social-icon footer-social--x"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/* Borderless Seamless Marquee Ticker */}
      <div className="footer-marquee-wrap" aria-hidden="true" dir="ltr">
        <div className="footer-marquee-track">
          <span className="footer-marquee-item">{marqueeText}</span>
          <span className="footer-marquee-item">{marqueeText}</span>
          <span className="footer-marquee-item">{marqueeText}</span>
          <span className="footer-marquee-item">{marqueeText}</span>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <Container wide>
        <div
          style={{
            padding: "1.25rem 0 clamp(2.5rem, 4vw, 3.5rem)",
            textAlign: "center",
            fontSize: "0.82rem",
            color: "#64748B",
          }}
        >
          <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
            {t.copyrightPrefix} {currentYear}
          </span>
          {" · "}
          {t.copyrightSuffix}
        </div>
      </Container>
    </footer>
  );
}
