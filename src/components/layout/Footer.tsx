"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/common/Container";
import { servicesData } from "@/data/services";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";

const FOOTER_HEADING_STYLE: React.CSSProperties = {
  fontSize: "1.05rem",
  fontWeight: 400,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: "#64748B",
  marginBottom: "1.4rem",
};

const FOOTER_LINK_STYLE: React.CSSProperties = {
  fontSize: "0.875rem",
  fontWeight: 500,
  color: "#1E293B",
  textDecoration: "none",
};

export function Footer() {
  const currentYear = 2026;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        position: "relative",
        backgroundColor: "#FFFFFF",
        color: "#1E293B",
        borderTop: "1px solid #E2E8F0",
        overflow: "hidden",
      }}
    >
      {/* Faded Architectural Skyline Background Layer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <Image
          src="/images/footer-skyline-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center 82%",
            opacity: 0.92,
          }}
        />
        {/* Crisp white top fade so upper footer columns stay ultra-clean and legible */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.94) 36%, rgba(255, 255, 255, 0.45) 68%, rgba(255, 255, 255, 0.08) 100%)",
          }}
        />
      </div>

      {/* Upper Content Section: Brand Overview, Core Services, Quick Links, Contact Us */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: "4.75rem",
          paddingBottom: "3.75rem",
        }}
      >
        <Container wide>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "2.75rem 2.25rem",
              alignItems: "start",
            }}
          >
            {/* Col 1: Brand & Overview */}
            <div style={{ maxWidth: "320px" }}>
              <Link
                href="/"
                style={{
                  display: "inline-block",
                  marginBottom: "1.25rem",
                }}
              >
                <div style={{ position: "relative", width: "145px", height: "42px" }}>
                  <Image
                    src="/logos/roacs-logo.png"
                    alt="Roacs Corporation"
                    fill
                    style={{ objectFit: "contain", objectPosition: "left center" }}
                  />
                </div>
              </Link>

              <p
                style={{
                  fontSize: "0.875rem",
                  lineHeight: 1.7,
                  color: "#475569",
                  margin: 0,
                }}
              >
                Roacs Corporation delivers high-performance enterprise software engineering, strategic IT consulting, cloud infrastructure, and intelligent automation for forward-thinking organizations worldwide.
              </p>
            </div>

            {/* Col 2: Our Core Services */}
            <div>
              <h4 style={FOOTER_HEADING_STYLE}>Our Core Services</h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                }}
              >
                {servicesData.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services/${s.slug}`}
                      style={FOOTER_LINK_STYLE}
                      className="footer-link"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Quick Links */}
            <div>
              <h4 style={FOOTER_HEADING_STYLE}>Quick Links</h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                }}
              >
                <li>
                  <Link href="/about" className="footer-link" style={FOOTER_LINK_STYLE}>
                    About Roacs
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Our Products (Enterprise Suite)
                  </Link>
                </li>
                <li>
                  <Link href="/products/ai-knowledge-copilot" className="footer-link" style={FOOTER_LINK_STYLE}>
                    AI Knowledge Copilot
                  </Link>
                </li>
                <li>
                  <Link href="/products/vision-predictive-ai" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Vision &amp; Predictive AI
                  </Link>
                </li>
                <li>
                  <Link href="/products/accupose" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Accupose (Yoga &amp; Posture AI)
                  </Link>
                </li>
                <li>
                  <Link href="/material-management" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Material Management
                  </Link>
                </li>
                <li>
                  <Link href="/products/lms" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Leave Management (LMS)
                  </Link>
                </li>
                <li>
                  <Link href="/products/asset-management" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Asset Management (EAM)
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Featured Projects &amp; Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Frequently Asked Questions (FAQ)
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Blogs &amp; Tech Insights
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="footer-link" style={FOOTER_LINK_STYLE}>
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact Details & Back to Top */}
            <div style={{ position: "relative" }}>
              <h4 style={FOOTER_HEADING_STYLE}>Contact Us</h4>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.1rem",
                  fontSize: "0.875rem",
                  color: "#334155",
                }}
              >
                <div style={{ display: "flex", gap: "0.65rem", alignItems: "center" }}>
                  <Mail size={16} color="#ED1918" style={{ flexShrink: 0 }} />
                  <a
                    href="mailto:info@roacs.com"
                    className="footer-link"
                    style={{ color: "#0F172A", fontWeight: 600, textDecoration: "none" }}
                  >
                    info@roacs.com
                  </a>
                </div>

                <div style={{ display: "flex", gap: "0.65rem", alignItems: "flex-start" }}>
                  <Phone size={16} color="#ED1918" style={{ flexShrink: 0, marginTop: "0.2rem" }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                    <div>
                      <span style={{ fontSize: "0.78rem", color: "#64748B", fontWeight: 600 }}>
                        INDIA:{" "}
                      </span>
                      <a
                        href="tel:+919876543210"
                        className="footer-link"
                        style={{ color: "#0F172A", fontWeight: 500, textDecoration: "none" }}
                      >
                        +91 98765 43210
                      </a>
                    </div>
                    <div>
                      <span style={{ fontSize: "0.78rem", color: "#64748B", fontWeight: 600 }}>
                        USA:{" "}
                      </span>
                      <a
                        href="tel:+13203162929"
                        className="footer-link"
                        style={{ color: "#0F172A", fontWeight: 500, textDecoration: "none" }}
                      >
                        +1 320-316-2929
                      </a>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.65rem", alignItems: "flex-start" }}>
                  <MapPin size={16} color="#ED1918" style={{ flexShrink: 0, marginTop: "0.15rem" }} />
                  <div>
                    <div style={{ color: "#334155", fontSize: "0.84rem", lineHeight: 1.5 }}>
                      USA &middot; Chile &middot; Reunion &middot; India
                    </div>
                    <Link
                      href="/contact"
                      style={{
                        display: "inline-block",
                        marginTop: "0.35rem",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        color: "#0284C7",
                        textDecoration: "none",
                      }}
                    >
                      View Global Offices &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Tier: Copyright & Footer Nav over Skyline */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          borderTop: "1px solid rgba(15, 23, 42, 0.08)",
          paddingTop: "1.75rem",
          paddingBottom: "2.25rem",
        }}
      >
        <Container wide>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.25rem",
              fontSize: "0.84rem",
              color: "#1E293B",
            }}
          >
            <div style={{ fontWeight: 600 }}>
              &copy; {currentYear} Roacs Corporation. All rights reserved.
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "1.5rem",
              }}
            >
              <Link
                href="/about"
                className="footer-link"
                style={{ color: "#1E293B", fontWeight: 600, textDecoration: "none" }}
              >
                About
              </Link>
              <Link
                href="/services"
                className="footer-link"
                style={{ color: "#1E293B", fontWeight: 600, textDecoration: "none" }}
              >
                Services
              </Link>
              <Link
                href="/products"
                className="footer-link"
                style={{ color: "#1E293B", fontWeight: 600, textDecoration: "none" }}
              >
                Products
              </Link>
              <Link
                href="/faq"
                className="footer-link"
                style={{ color: "#1E293B", fontWeight: 600, textDecoration: "none" }}
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="footer-link"
                style={{ color: "#1E293B", fontWeight: 600, textDecoration: "none" }}
              >
                Contact
              </Link>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll to top"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "9999px",
                  backgroundColor: "#0284C7",
                  color: "#FFFFFF",
                  border: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "0 6px 16px rgba(2, 132, 199, 0.28)",
                  transition: "transform 0.2s ease, background-color 0.2s ease",
                }}
              >
                <ArrowUp size={16} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
