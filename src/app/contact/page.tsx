"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HomeSmoothScroll } from "@/components/home/HomeSmoothScroll";
import { ContactInteractiveMap } from "@/components/contact/ContactInteractiveMap";
import { OurLocationsEditorial } from "@/components/contact/OurLocationsEditorial";
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

const INTEREST_OPTIONS = [
  "EHS — Environmental, Health & Safety",
  "AI PPE Detection System",
  "Accupose — Yoga & Posture AI",
  "Material Management Software",
  "Leave Management System (LMS)",
  "Enterprise Asset Management (EAM)",
  "Custom Software / Cloud Engineering",
  "General Consultation",
];

const REGION_OPTIONS = [
  "United States",
  "India",
  "Chile",
  "Réunion / France",
  "United Kingdom & Europe",
  "Middle East & UAE",
  "Asia-Pacific",
  "Other",
];

const OFFICES = [
  {
    name: "USA Office",
    lines: ["3417 3rd St N", "Saint Cloud, MN 56303"],
  },
  {
    name: "India Office",
    lines: ["82, KRM Residency, Kovilpalayam", "Coimbatore, Tamil Nadu - 641107"],
  },
  {
    name: "Chile Office",
    lines: ["860, Santiago", "Región Metropolitana de Santiago"],
  },
  {
    name: "Réunion Office",
    lines: ["670, chemin Lagourgue", "97440 Saint-André"],
  },
];

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    jobTitle: "",
    interest: "",
    phone: "",
    region: "",
    organization: "",
    comments: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.interest.trim() ||
      !formData.comments.trim()
    ) {
      setError("Please complete all required fields marked with *.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please provide a valid business email address.");
      return;
    }

    const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`;
    const mailtoSubject = encodeURIComponent(
      `${formData.interest} Inquiry — ${fullName}${formData.organization ? ` (${formData.organization})` : ""}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${fullName}\n` +
        `Business Email: ${formData.email}\n` +
        `Job Title: ${formData.jobTitle || "N/A"}\n` +
        `Organization: ${formData.organization || "N/A"}\n` +
        `Phone Number: ${formData.phone || "N/A"}\n` +
        `Region: ${formData.region || "N/A"}\n` +
        `Area of Interest: ${formData.interest}\n\n` +
        `Project Details:\n${formData.comments}`
    );

    window.location.href = `mailto:info@roacs.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: "#F7F7F7", minHeight: "100vh" }}>
      <HomeSmoothScroll />
      <style>{`
        .contact-overlapping-section {
          display: grid;
          grid-template-columns: 1fr;
          width: 100%;
          position: relative;
        }
        .contact-band-light-bg {
          grid-column: 1 / -1;
          grid-row: 1 / 3;
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid rgba(16, 29, 53, 0.14);
          z-index: 0;
        }
        .contact-band-dark-bg {
          grid-column: 1 / -1;
          grid-row: 4;
          background: linear-gradient(135deg, #0B1424 0%, #101D35 62%, #152442 100%);
          z-index: 0;
        }
        .contact-top-banner-cell {
          grid-column: 1 / -1;
          grid-row: 1;
          z-index: 1;
          border-bottom: 1px solid rgba(16, 29, 53, 0.14);
        }
        .contact-hero-cell {
          grid-column: 1;
          grid-row: 2;
          z-index: 1;
          padding: 2.5rem 1.25rem 2.25rem;
        }
        .contact-form-cell {
          grid-column: 1;
          grid-row: 3;
          z-index: 2;
          padding: 1.5rem 1.25rem 2.5rem;
          background: linear-gradient(180deg, rgba(244, 241, 236, 0.9) 0%, rgba(244, 241, 236, 0.9) 32%, #0B1424 32.1%, #0B1424 100%);
        }
        .contact-info-cell {
          grid-column: 1;
          grid-row: 4;
          z-index: 1;
          padding: 1.25rem 1.25rem 3.5rem;
        }
        @media (min-width: 1024px) {
          .contact-overlapping-section {
            grid-template-columns:
              minmax(1.5rem, 1fr)
              minmax(0, 520px)
              clamp(2rem, 5vw, 5.5rem)
              minmax(0, 680px)
              minmax(1.5rem, 1fr);
            grid-template-rows: auto auto auto;
          }
          .contact-band-light-bg {
            grid-column: 1 / -1;
            grid-row: 1 / 3;
          }
          .contact-band-dark-bg {
            grid-column: 1 / -1;
            grid-row: 3;
          }
          .contact-top-banner-cell {
            grid-column: 1 / -1;
            grid-row: 1;
          }
          .contact-hero-cell {
            grid-column: 2;
            grid-row: 2;
            padding: 3.75rem 0 4rem;
            align-self: center;
          }
          .contact-info-cell {
            grid-column: 2;
            grid-row: 3;
            padding: 4rem 0 4.75rem;
            align-self: start;
          }
          .contact-form-cell {
            grid-column: 4;
            grid-row: 2 / 4;
            padding: 3rem 0 4.5rem;
            background: transparent;
            align-self: start;
          }
        }
        .contact-form-card {
          background-color: rgba(243, 245, 248, 0.96);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(203, 213, 225, 0.85);
          border-radius: 14px;
          padding: clamp(1.75rem, 3.2vw, 2.75rem) clamp(1.35rem, 3vw, 2.5rem);
          box-shadow: 0 24px 60px rgba(11, 20, 36, 0.18);
        }
        .contact-row-2 {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.1rem;
        }
        @media (min-width: 640px) {
          .contact-row-2 {
            grid-template-columns: 1fr 1fr;
          }
        }
        .contact-offices-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 540px) {
          .contact-offices-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .contact-light-input {
          width: 100%;
          background-color: #FFFFFF;
          border: 1px solid #CBD5E1;
          border-radius: 6px;
          padding: 0.72rem 0.9rem;
          color: #101D35;
          font-size: 0.92rem;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .contact-light-input::placeholder {
          color: #94A3B8;
        }
        .contact-light-input:focus {
          border-color: #ED1918;
          box-shadow: 0 0 0 3px rgba(237, 25, 24, 0.1);
        }
        .contact-label {
          display: block;
          font-size: 0.82rem;
          font-weight: 600;
          color: #101D35;
          margin-bottom: 0.35rem;
        }
        .contact-info-link {
          color: #E2E8F0;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .contact-info-link:hover {
          color: #FFFFFF;
          text-decoration: underline;
        }
      `}</style>

      {/* Two-Band Split Layout with Architectural Backdrop + Overlapping Contact Form */}
      <section
        aria-label="Get In Touch, Conversation Scope, Contact Info, and Contact Form"
        className="contact-overlapping-section"
      >
        {/* Full-bleed Architectural Studio Photo behind GET IN TOUCH & Conversation Upper Band */}
        <div className="contact-band-light-bg" aria-hidden="true">
          <Image
            src="/images/contact/contact-hero-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center 38%",
              transform: "scale(1.06)",
              transformOrigin: "left top",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0.32) 52%, rgba(255, 255, 255, 0.12) 100%)",
            }}
          />
        </div>

        {/* Full-bleed Deep Roacs Navy Lower Band Backdrop */}
        <div className="contact-band-dark-bg" aria-hidden="true" />

        {/* Row 1: Top Architectural "GET IN TOUCH" Hero */}
        <div className="contact-top-banner-cell">
          <div
            style={{
              maxWidth: "1440px",
              margin: "0 auto",
              paddingTop: "calc(76px + clamp(2.5rem, 5vh, 4rem))",
              paddingBottom: "clamp(2.5rem, 5vh, 4rem)",
              paddingLeft: "clamp(1.25rem, 3vw, 2.5rem)",
              paddingRight: "clamp(1.25rem, 3vw, 2.5rem)",
              borderLeft: "1px solid rgba(16, 29, 53, 0.12)",
              borderRight: "1px solid rgba(16, 29, 53, 0.12)",
              textAlign: "center",
            }}
          >
            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: AOS_EASE }}
              style={{
                fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                fontSize: "clamp(3.2rem, 9.5vw, 8.2rem)",
                fontWeight: 600,
                lineHeight: 0.98,
                letterSpacing: "-0.025em",
                color: "#18181B",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              GET IN TOUCH
            </motion.h1>
          </div>
        </div>

        {/* Row 2 Left: Bold Stacked Editorial Headline */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          transition={{ duration: 0.85, delay: 0.06, ease: AOS_EASE }}
          className="contact-hero-cell"
        >
          <h2
            style={{
              fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
              fontSize: "clamp(2.1rem, 3.6vw, 3.25rem)",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              color: "#101D35",
              textTransform: "uppercase",
              margin: "0 0 1.35rem",
            }}
          >
            THE BEST WORK
            <br />
            STARTS WITH A
            <br />
            REAL
            <br />
            CONVERSATION
          </h2>
          <p
            style={{
              fontSize: "1.02rem",
              lineHeight: 1.65,
              color: "#1E293B",
              maxWidth: "46ch",
              margin: 0,
              fontWeight: 500,
            }}
          >
            Every engagement starts with a scoping conversation, not a guess. Tell us where you are, and we&apos;ll map the route — usually within 24 hours.
          </p>
        </motion.div>

        {/* Right Column (Spans Row 2 Photo Band down into Row 3 Dark Navy Band): Contact Form Card */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: AOS_EASE }}
          className="contact-form-cell"
        >
          <div className="contact-form-card">
            <h3
              style={{
                fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                fontSize: "clamp(1.45rem, 2.1vw, 1.9rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#101D35",
                textAlign: "center",
                margin: "0 0 1.65rem",
              }}
            >
              Contact Form
            </h3>

            {submitted ? (
              <div
                style={{
                  padding: "2.25rem 1.75rem",
                  borderRadius: "10px",
                  border: "1px solid #CBD5E1",
                  backgroundColor: "#FFFFFF",
                  textAlign: "center",
                }}
              >
                <CheckCircle2
                  size={42}
                  color="#10B981"
                  style={{ margin: "0 auto 1rem" }}
                />
                <h4
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#101D35",
                    marginBottom: "0.5rem",
                  }}
                >
                  Inquiry Prepared Successfully
                </h4>
                <p
                  style={{
                    color: "#475569",
                    fontSize: "0.95rem",
                    lineHeight: 1.65,
                    marginBottom: "1.5rem",
                  }}
                >
                  Your email client has been opened with your inquiry details addressed to{" "}
                  <strong style={{ color: "#101D35" }}>info@roacs.com</strong>. If it did not launch automatically, you can email us directly anytime.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  style={{
                    padding: "0.75rem 1.75rem",
                    backgroundColor: "#ED1918",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "6px",
                    fontWeight: 600,
                    fontSize: "0.92rem",
                    cursor: "pointer",
                  }}
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}
              >
                {error && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.75rem 1rem",
                      borderRadius: "6px",
                      backgroundColor: "rgba(237, 25, 24, 0.08)",
                      border: "1px solid rgba(237, 25, 24, 0.35)",
                      color: "#B91C1C",
                      fontSize: "0.88rem",
                      fontWeight: 500,
                    }}
                  >
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="contact-row-2">
                  <div>
                    <label className="contact-label" htmlFor="contact-first-name">
                      First Name<span style={{ color: "#ED1918" }}>*</span>
                    </label>
                    <input
                      id="contact-first-name"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      placeholder="Jane"
                      className="contact-light-input"
                    />
                  </div>

                  <div>
                    <label className="contact-label" htmlFor="contact-last-name">
                      Last Name<span style={{ color: "#ED1918" }}>*</span>
                    </label>
                    <input
                      id="contact-last-name"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      placeholder="Doe"
                      className="contact-light-input"
                    />
                  </div>
                </div>

                <div className="contact-row-2">
                  <div>
                    <label className="contact-label" htmlFor="contact-email">
                      Business Email<span style={{ color: "#ED1918" }}>*</span>
                    </label>
                    <span
                      style={{
                        display: "block",
                        fontSize: "0.74rem",
                        color: "#64748B",
                        marginBottom: "0.35rem",
                        lineHeight: 1.35,
                      }}
                    >
                      We respond to business inquiries within one business day.
                    </span>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="jane@company.com"
                      className="contact-light-input"
                    />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                    <label className="contact-label" htmlFor="contact-job-title">
                      Job Title
                    </label>
                    <input
                      id="contact-job-title"
                      type="text"
                      value={formData.jobTitle}
                      onChange={(e) =>
                        setFormData({ ...formData, jobTitle: e.target.value })
                      }
                      placeholder="VP of Operations / CTO"
                      className="contact-light-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="contact-label" htmlFor="contact-interest">
                    Platform / Service Interest<span style={{ color: "#ED1918" }}>*</span>
                  </label>
                  <select
                    id="contact-interest"
                    required
                    value={formData.interest}
                    onChange={(e) =>
                      setFormData({ ...formData, interest: e.target.value })
                    }
                    className="contact-light-input"
                    style={{
                      color: formData.interest ? "#101D35" : "#64748B",
                      cursor: "pointer",
                    }}
                  >
                    <option value="">Please Select</option>
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} style={{ color: "#101D35" }}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="contact-row-2">
                  <div>
                    <label className="contact-label" htmlFor="contact-phone">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+1 (320) 000-0000"
                      className="contact-light-input"
                    />
                  </div>

                  <div>
                    <label className="contact-label" htmlFor="contact-region">
                      Country / Region
                    </label>
                    <select
                      id="contact-region"
                      value={formData.region}
                      onChange={(e) =>
                        setFormData({ ...formData, region: e.target.value })
                      }
                      className="contact-light-input"
                      style={{
                        color: formData.region ? "#101D35" : "#64748B",
                        cursor: "pointer",
                      }}
                    >
                      <option value="">Please Select</option>
                      {REGION_OPTIONS.map((reg) => (
                        <option key={reg} value={reg} style={{ color: "#101D35" }}>
                          {reg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="contact-label" htmlFor="contact-org">
                    Organization
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={formData.organization}
                    onChange={(e) =>
                      setFormData({ ...formData, organization: e.target.value })
                    }
                    placeholder="Company or enterprise name"
                    className="contact-light-input"
                  />
                </div>

                <div>
                  <label className="contact-label" htmlFor="contact-comments">
                    Comments<span style={{ color: "#ED1918" }}>*</span>
                  </label>
                  <textarea
                    id="contact-comments"
                    required
                    rows={4}
                    value={formData.comments}
                    onChange={(e) =>
                      setFormData({ ...formData, comments: e.target.value })
                    }
                    placeholder="Tell us about your project, deployment timeline, and operational goals..."
                    className="contact-light-input"
                    style={{ resize: "vertical" }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: "0.65rem",
                  }}
                >
                  <button
                    type="submit"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.55rem",
                      padding: "0.85rem 2.25rem",
                      backgroundColor: "#ED1918",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "6px",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      boxShadow: "0 10px 24px rgba(237, 25, 24, 0.25)",
                    }}
                  >
                    <span>Contact Roacs</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>

        {/* Row 3 Left (Dark Navy Next Section): Contact Info */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          transition={{ duration: 0.85, ease: AOS_EASE }}
          className="contact-info-cell"
        >
          <h2
            style={{
              fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
              fontSize: "clamp(1.75rem, 2.6vw, 2.35rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
              margin: "0 0 1.75rem",
            }}
          >
            Contact Info
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.65rem", color: "#CBD5E1" }}>
            {/* Phone Lines */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.95rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <Phone size={15} color="#ED1918" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>USA Phone:</strong>{" "}
                  <a href="tel:+13203162929" className="contact-info-link">
                    +1 320-316-2929
                  </a>
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <Phone size={15} color="#ED1918" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>India Phone:</strong>{" "}
                  <a href="tel:+919876543210" className="contact-info-link">
                    +91 98765 43210
                  </a>
                </span>
              </div>
            </div>

            {/* Email Channels */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.95rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <Mail size={15} color="#ED1918" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>Project &amp; Sales Inquiries:</strong>{" "}
                  <a href="mailto:info@roacs.com" className="contact-info-link">
                    info@roacs.com
                  </a>
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <Mail size={15} color="#ED1918" style={{ flexShrink: 0 }} />
                <span>
                  <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>Platform Support &amp; Demos:</strong>{" "}
                  <a href="mailto:info@roacs.com" className="contact-info-link">
                    info@roacs.com
                  </a>
                </span>
              </div>
            </div>

            {/* Italicized Engineering Review Note */}
            <p
              style={{
                fontStyle: "italic",
                fontSize: "0.92rem",
                lineHeight: 1.65,
                color: "#94A3B8",
                margin: 0,
                paddingLeft: "0.9rem",
                borderLeft: "2px solid #ED1918",
                maxWidth: "46ch",
              }}
            >
              Every project inquiry is reviewed directly by a Roacs engineering lead so we can prepare a tailored technical scope, architecture outline, or live platform demo before your first call.
            </p>

            {/* Regional Offices */}
            <div className="contact-offices-grid" style={{ paddingTop: "0.25rem" }}>
              {OFFICES.map((office) => (
                <div key={office.name}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontSize: "0.92rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: "0.3rem",
                    }}
                  >
                    <MapPin size={14} color="#ED1918" style={{ flexShrink: 0 }} />
                    <span>{office.name}</span>
                  </div>
                  <div style={{ fontSize: "0.88rem", lineHeight: 1.55, color: "#A9B7C9" }}>
                    {office.lines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Our Locations Editorial Hover-Reveal Section */}
      <OurLocationsEditorial />

      {/* Full-Width Interactive Map */}
      <ContactInteractiveMap />
    </div>
  );
}
