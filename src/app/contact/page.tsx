"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { HomeSmoothScroll } from "@/components/home/HomeSmoothScroll";
import { ContactInteractiveMap } from "@/components/contact/ContactInteractiveMap";
import { OurLocationsEditorial } from "@/components/contact/OurLocationsEditorial";
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please provide a valid email address.");
      return;
    }

    const mailtoSubject = encodeURIComponent(
      formData.subject.trim() || `Project Inquiry from ${formData.name}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone}\n` +
        `Subject: ${formData.subject}\n\n` +
        `Message:\n${formData.message}`
    );

    window.location.href = `mailto:info@roacs.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: "#F7F7F7", minHeight: "100vh" }}>
      <HomeSmoothScroll />
      <style>{`
        .contact-split-grid {
          display: grid;
          grid-template-columns: 1fr;
        }
        @media (min-width: 1024px) {
          .contact-split-grid {
            grid-template-columns: 1fr 1.15fr;
          }
        }
        .contact-dark-input {
          width: 100%;
          background-color: #111318;
          border: 1px solid #27272A;
          border-radius: 4px;
          padding: 0.85rem 1rem;
          color: #FFFFFF;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s ease;
        }
        .contact-dark-input::placeholder {
          color: #52525B;
        }
        .contact-dark-input:focus {
          border-color: #ED1918;
        }
      `}</style>

      {/* Top Architectural "GET IN TOUCH" Hero */}
      <section
        style={{
          borderBottom: "1px solid #E2E8F0",
          backgroundColor: "#F7F7F7",
        }}
      >
        <div
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            paddingTop: "calc(76px + clamp(2.5rem, 5vh, 4rem))",
            paddingBottom: "clamp(2.5rem, 5vh, 4rem)",
            paddingLeft: "clamp(1.25rem, 3vw, 2.5rem)",
            paddingRight: "clamp(1.25rem, 3vw, 2.5rem)",
            borderLeft: "1px solid #E2E8F0",
            borderRight: "1px solid #E2E8F0",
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
      </section>

      {/* Split Editorial Left + Dark Form Right */}
      <section style={{ borderBottom: "1px solid #E2E8F0", backgroundColor: "#F7F7F7" }}>
        <div
          className="contact-split-grid"
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            borderLeft: "1px solid #E2E8F0",
            borderRight: "1px solid #E2E8F0",
          }}
        >
          {/* Left Column: Bold Stacked Editorial Headline */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.9, delay: 0.08, ease: AOS_EASE }}
            style={{
              padding: "clamp(2.5rem, 5vw, 4.5rem) clamp(1.5rem, 4vw, 3.5rem)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              borderRight: "1px solid #E2E8F0",
            }}
          >
            <h2
              style={{
                fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                fontSize: "clamp(2.1rem, 3.8vw, 3.4rem)",
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.02em",
                color: "#111827",
                textTransform: "uppercase",
                margin: "0 0 1.5rem",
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
                color: "#52525B",
                maxWidth: "46ch",
                margin: 0,
              }}
            >
              Every engagement starts with a scoping conversation, not a guess. Tell us where you are, and we&apos;ll map the route — usually within 24 hours.
            </p>
          </motion.div>

          {/* Right Column: Dark Form Panel */}
          <div
            style={{
              backgroundColor: "#09090B",
              color: "#FFFFFF",
              padding: "clamp(2.5rem, 5vw, 4.5rem) clamp(1.5rem, 4vw, 3.5rem)",
            }}
          >
            <h3
              style={{
                fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                fontSize: "clamp(1.25rem, 1.8vw, 1.55rem)",
                fontWeight: 600,
                letterSpacing: "0.02em",
                textTransform: "uppercase",
                color: "#FFFFFF",
                margin: "0 0 2rem",
              }}
            >
              WE&apos;D LOVE TO HEAR FROM YOU
            </h3>

            {submitted ? (
              <div
                style={{
                  padding: "2rem",
                  borderRadius: "8px",
                  border: "1px solid #27272A",
                  backgroundColor: "#111318",
                  textAlign: "center",
                }}
              >
                <CheckCircle2
                  size={40}
                  color="#10B981"
                  style={{ margin: "0 auto 1rem" }}
                />
                <h4 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                  Inquiry Prepared Successfully
                </h4>
                <p style={{ color: "#A1A1AA", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "1.25rem" }}>
                  Your email client has been opened with your inquiry parameters
                  addressed to info@roacs.com. If your client did not launch
                  automatically, feel free to email us directly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  style={{
                    padding: "0.7rem 1.5rem",
                    backgroundColor: "#ED1918",
                    color: "#FFFFFF",
                    borderRadius: "6px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                  }}
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}
              >
                {error && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.75rem 1rem",
                      borderRadius: "6px",
                      backgroundColor: "rgba(237, 25, 24, 0.14)",
                      border: "1px solid rgba(237, 25, 24, 0.45)",
                      color: "#FCA5A5",
                      fontSize: "0.9rem",
                    }}
                  >
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </div>
                )}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.15rem",
                  }}
                  className="form-row"
                >
                  <div>
                    <label style={{ display: "block", fontSize: "0.85rem", color: "#A1A1AA", marginBottom: "0.45rem" }}>
                      Full Name (required)
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Jane Doe"
                      className="contact-dark-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.85rem", color: "#A1A1AA", marginBottom: "0.45rem" }}>
                      Email (required)
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="jane@company.com"
                      className="contact-dark-input"
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.15rem",
                  }}
                  className="form-row"
                >
                  <div>
                    <label style={{ display: "block", fontSize: "0.85rem", color: "#A1A1AA", marginBottom: "0.45rem" }}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+1 (555) 000-0000"
                      className="contact-dark-input"
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.85rem", color: "#A1A1AA", marginBottom: "0.45rem" }}>
                      Subject (required)
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="SaaS platform, AI automation..."
                      className="contact-dark-input"
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", color: "#A1A1AA", marginBottom: "0.45rem" }}>
                    Your Message (required)
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us about your project, timeline, and goals..."
                    className="contact-dark-input"
                    style={{ resize: "vertical" }}
                  />
                </div>

                <div style={{ paddingTop: "0.4rem" }}>
                  <button
                    type="submit"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.6rem",
                      padding: "0.9rem 1.85rem",
                      backgroundColor: "#ED1918",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    <span>Send Message</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Our Locations Editorial Hover-Reveal Section */}
      <OurLocationsEditorial />

      {/* Full-Width Interactive Map */}
      <ContactInteractiveMap />
    </div>
  );
}
