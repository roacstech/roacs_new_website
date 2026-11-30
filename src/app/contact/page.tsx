"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { 
  MapPin, 
  Mail, 
  Phone, 
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Zap,
  Handshake,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [agreedToPolicy, setAgreedToPolicy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    if (!agreedToPolicy) {
      setError("Please agree to the privacy policy to proceed.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please provide a valid email address.");
      return;
    }

    const mailtoSubject = encodeURIComponent(formData.subject.trim() || `Inquiry from ${formData.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Subject: ${formData.subject}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href = `mailto:hello@roacs.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: "#FFFFFF", minHeight: "100vh" }}>
      {/* =========================================================================
          HERO SECTION: Crisp White with Dot Pattern & 3D Laptop Notification Visual
          ========================================================================= */}
      <section className="contact-hero-section">
        {/* Subtle Decorative Dot Matrix */}
        <div className="contact-dots-grid" />

        <Container wide>
          <div className="contact-hero-flex">
            {/* Left Column: Heading, Subtitle & Tag */}
            <div className="contact-hero-content">
              {/* Red Tag Badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.55rem",
                  color: "#ED1918",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  letterSpacing: "0.08em",
                  marginBottom: "0.75rem",
                  textTransform: "uppercase",
                }}
              >
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "6px",
                    backgroundColor: "rgba(237, 25, 24, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Mail size={15} color="#ED1918" strokeWidth={2.4} />
                </div>
                <span>CONTACT US</span>
              </div>

              {/* Main Headline */}
              <h1
                style={{
                  fontSize: "clamp(2.15rem, 4.2vw, 3.1rem)",
                  fontWeight: 800,
                  color: "#0F172A",
                  lineHeight: 1.18,
                  letterSpacing: "-0.03em",
                  marginBottom: "1rem",
                }}
              >
                Let&apos;s Build Something Great Together
              </h1>

              {/* Description */}
              <p
                style={{
                  fontSize: "1.025rem",
                  color: "#64748B",
                  lineHeight: 1.65,
                  maxWidth: "560px",
                  margin: 0,
                }}
              >
                We&apos;d love to hear from you. Whether you have a question, a project idea,
                or just want to say hello — our team is here to help.
              </p>
            </div>

            {/* Right Column: 3D Laptop Illustration with Notification Badge */}
            <div className="contact-hero-visual">
              {/* Concentric red ripple lines matching screenshot */}
              <svg
                viewBox="0 0 360 360"
                style={{
                  position: "absolute",
                  right: "-50px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "420px",
                  height: "420px",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
                fill="none"
              >
                <circle cx="180" cy="180" r="75" stroke="rgba(237, 25, 24, 0.12)" strokeWidth="1.5" />
                <circle cx="180" cy="180" r="120" stroke="rgba(237, 25, 24, 0.08)" strokeWidth="1.5" />
                <circle cx="180" cy="180" r="165" stroke="rgba(237, 25, 24, 0.04)" strokeWidth="1.5" />
              </svg>

              {/* Soft ambient blur glow */}
              <div
                style={{
                  position: "absolute",
                  width: "280px",
                  height: "180px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, rgba(237, 25, 24, 0.08) 50%, transparent 75%)",
                  filter: "blur(35px)",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              />

              {/* 3D Tech Illustration */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: "100%",
                  maxWidth: "420px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  src="/images/contact/contact-hero-3d.png"
                  alt="Contact Us - 3D Laptop with notification badge and chat bubble"
                  width={420}
                  height={220}
                  priority
                  quality={95}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: "220px",
                    objectFit: "contain",
                    filter: "drop-shadow(0 14px 28px rgba(15, 23, 42, 0.08))",
                  }}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          MAIN SECTION: 2-Card Grid (Contact Details + Send Us a Message)
          ========================================================================= */}
      <section style={{ padding: "1.5rem 0 2rem 0" }}>
        <Container wide>
          <div className="contact-main-grid">
            {/* -------------------------------------------------------------------
                LEFT CARD: Our Contact Details
                ------------------------------------------------------------------- */}
            <div className="contact-card" style={{ padding: "2.25rem 2rem 2rem 2rem" }}>
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.35rem" }}>
                <MapPin size={22} color="#ED1918" strokeWidth={2.5} />
                <h2 style={{ fontSize: "1.28rem", fontWeight: 800, color: "#0F172A", margin: 0 }}>
                  Our Contact Details
                </h2>
              </div>
              <p style={{ fontSize: "0.85rem", color: "#64748B", margin: "0 0 2rem 0", lineHeight: 1.5 }}>
                Find us at our office or connect with us through other channels.
              </p>

              {/* Contact Items List */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.65rem" }}>
                {/* 1. Our Location */}
                <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(237, 25, 24, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={20} color="#ED1918" strokeWidth={2.3} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.2rem" }}>
                      Our Location
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "#64748B", lineHeight: 1.45 }}>
                      3417 3rd St N<br />
                      Saint Cloud MN 56303.
                    </div>
                  </div>
                </div>

                {/* 2. Call Us */}
                <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(237, 25, 24, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Phone size={20} color="#ED1918" strokeWidth={2.3} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.2rem" }}>
                      Call Us
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "#64748B", lineHeight: 1.45 }}>
                      <div>
                        USA:{" "}
                        <a href="tel:+13203162929" style={{ color: "#64748B", textDecoration: "none" }}>
                          (+1) 320-316-2929
                        </a>
                      </div>
                      <div>
                        IND:{" "}
                        <a href="tel:+919363282216" style={{ color: "#64748B", textDecoration: "none" }}>
                          (+91) 93632 82216
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Email Us */}
                <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(237, 25, 24, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={20} color="#ED1918" strokeWidth={2.3} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.2rem" }}>
                      Email Us
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "#64748B", lineHeight: 1.45 }}>
                      <a href="mailto:hello@roacs.com" style={{ color: "#64748B", textDecoration: "none" }}>
                        hello@roacs.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* 4. Follow Us */}
                <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(237, 25, 24, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {/* Share / Social Icon */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ED1918" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.35rem" }}>
                      Follow Us
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.25rem" }}>
                      {/* Social circular icon buttons matching reference */}
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-btn"
                        aria-label="LinkedIn"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.5a1.63 1.63 0 1 0 1.63 1.63A1.63 1.63 0 0 0 7.86 6.5Z"/>
                        </svg>
                      </a>
                      <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-btn"
                        aria-label="Twitter / X"
                      >
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </a>
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-btn"
                        aria-label="Instagram"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                      </a>
                      <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-btn"
                        aria-label="YouTube"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      </a>
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "#94A3B8" }}>
                      Stay connected for updates
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Office Banner matching screenshot */}
              <div
                style={{
                  marginTop: "2.25rem",
                  borderRadius: "14px",
                  overflow: "hidden",
                  position: "relative",
                  display: "flex",
                  backgroundColor: "#0B192C",
                  boxShadow: "0 6px 16px rgba(0, 0, 0, 0.08)",
                }}
                className="contact-office-banner-flex"
              >
                {/* Office photo */}
                <div
                  style={{
                    position: "relative",
                    width: "55%",
                    minHeight: "125px",
                  }}
                  className="contact-office-banner-img"
                >
                  <Image
                    src="/images/contact/office-building.jpg"
                    alt="Roacs Commercial Headquarters"
                    fill
                    sizes="(max-width: 768px) 100vw, 240px"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                  {/* Red Pin Badge */}
                  <div
                    style={{
                      position: "absolute",
                      top: "8px",
                      left: "8px",
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      backgroundColor: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
                      zIndex: 2,
                    }}
                  >
                    <MapPin size={13} color="#ED1918" />
                  </div>
                </div>

                {/* Dark Navy Info Box */}
                <div
                  style={{
                    width: "45%",
                    padding: "1rem 0.95rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    backgroundColor: "#0B192C",
                  }}
                >
                  <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.2rem" }}>
                    Our Office
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "#94A3B8", lineHeight: 1.35, marginBottom: "0.65rem" }}>
                    A place where ideas turn into impact.
                  </div>
                  <a
                    href="https://maps.google.com/?q=3417+3rd+St+N,+Saint+Cloud+MN+56303"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      backgroundColor: "#FFFFFF",
                      color: "#0F172A",
                      padding: "0.35rem 0.75rem",
                      borderRadius: "9999px",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      textDecoration: "none",
                      width: "fit-content",
                      transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(2px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
                  >
                    <span>Get Directions</span>
                    <ArrowRight size={11} />
                  </a>
                </div>
              </div>
            </div>

            {/* -------------------------------------------------------------------
                RIGHT CARD: Send Us a Message
                ------------------------------------------------------------------- */}
            <div className="contact-card" style={{ padding: "2.25rem 2.5rem 2.5rem 2.5rem" }}>
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.35rem" }}>
                <MessageSquare size={22} color="#ED1918" strokeWidth={2.5} />
                <h2 style={{ fontSize: "1.28rem", fontWeight: 800, color: "#0F172A", margin: 0 }}>
                  Send Us a Message
                </h2>
              </div>
              <p style={{ fontSize: "0.85rem", color: "#64748B", margin: "0 0 2rem 0", lineHeight: 1.5 }}>
                Have a question or need assistance? Fill out the form below and we&apos;ll get back to you shortly.
              </p>

              {submitted ? (
                <div
                  style={{
                    padding: "3rem 2rem",
                    borderRadius: "14px",
                    backgroundColor: "rgba(16, 185, 129, 0.06)",
                    border: "1px solid rgba(16, 185, 129, 0.25)",
                    textAlign: "center",
                  }}
                >
                  <CheckCircle2 size={44} color="#10B981" style={{ margin: "0 auto 1.25rem" }} />
                  <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#0F172A", marginBottom: "0.5rem" }}>
                    Thank You! Your Message Is Ready
                  </h3>
                  <p style={{ fontSize: "0.95rem", color: "#64748B", maxWidth: "480px", margin: "0 auto 1.75rem auto", lineHeight: 1.6 }}>
                    Your email client has been prepared with your message addressed to <strong>hello@roacs.com</strong>.
                    Our team typically responds within a few business hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
                      setAgreedToPolicy(false);
                    }}
                    className="contact-submit-btn"
                  >
                    <span>Send Another Message</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  {error && (
                    <div
                      style={{
                        padding: "0.85rem 1rem",
                        borderRadius: "8px",
                        backgroundColor: "rgba(237, 25, 24, 0.08)",
                        border: "1px solid rgba(237, 25, 24, 0.25)",
                        color: "#ED1918",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <AlertCircle size={16} />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Row 1: Your Name* & Your Email* */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "1.25rem",
                    }}
                    className="contact-form-grid-2"
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          color: "#0F172A",
                          marginBottom: "0.45rem",
                        }}
                      >
                        Your Name*
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your Name*"
                        className="contact-form-input"
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          color: "#0F172A",
                          marginBottom: "0.45rem",
                        }}
                      >
                        Your Email*
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Your Email*"
                        className="contact-form-input"
                      />
                    </div>
                  </div>

                  {/* Row 2: Your Phone* & Subject* */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "1.25rem",
                    }}
                    className="contact-form-grid-2"
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          color: "#0F172A",
                          marginBottom: "0.45rem",
                        }}
                      >
                        Your Phone*
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Your Phone*"
                        className="contact-form-input"
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          color: "#0F172A",
                          marginBottom: "0.45rem",
                        }}
                      >
                        Subject*
                      </label>
                      <select
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="contact-form-select"
                        style={{ cursor: "pointer" }}
                      >
                        <option value="" disabled>
                          Select a subject
                        </option>
                        <option value="Custom Software Development">Custom Software Development</option>
                        <option value="Cloud & DevOps Architecture">Cloud &amp; DevOps Architecture</option>
                        <option value="Material Management Platform">Material Management Platform</option>
                        <option value="UI/UX Engineering & Design">UI/UX Engineering &amp; Design</option>
                        <option value="Enterprise IT Automation">Enterprise IT Automation</option>
                        <option value="General Consultation">General Consultation</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Your Message* */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "#0F172A",
                        marginBottom: "0.45rem",
                      }}
                    >
                      Your Message*
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your project..."
                      className="contact-form-textarea"
                      style={{ resize: "vertical" }}
                    />
                  </div>

                  {/* Row 4: Privacy Policy Agreement & Submit Button */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "1rem",
                      marginTop: "0.75rem",
                    }}
                    className="contact-form-footer"
                  >
                    <label
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.55rem",
                        fontSize: "0.825rem",
                        color: "#64748B",
                        cursor: "pointer",
                        userSelect: "none",
                      }}
                    >
                      <input
                        type="checkbox"
                        required
                        checked={agreedToPolicy}
                        onChange={(e) => setAgreedToPolicy(e.target.checked)}
                        style={{
                          width: "16px",
                          height: "16px",
                          accentColor: "#ED1918",
                          cursor: "pointer",
                        }}
                      />
                      <span>
                        I agree to the{" "}
                        <Link
                          href="/privacy"
                          style={{
                            color: "#ED1918",
                            textDecoration: "underline",
                            fontWeight: 500,
                          }}
                        >
                          privacy policy
                        </Link>
                        .
                      </span>
                    </label>

                    <button type="submit" className="contact-submit-btn">
                      <span>Send Message</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* =====================================================================
              BOTTOM SECTION: Trust Badges Ribbon (3 Columns with Dividers)
              ===================================================================== */}
          <div className="contact-trust-bar">
            {/* 1. Trusted Partner */}
            <div className="contact-trust-item">
              <ShieldCheck size={28} color="#ED1918" strokeWidth={2.2} />
              <div>
                <div style={{ fontSize: "0.95rem", fontWeight: 800, color: "#0F172A", lineHeight: 1.2 }}>
                  Trusted Partner
                </div>
                <div style={{ fontSize: "0.82rem", color: "#64748B", marginTop: "0.15rem" }}>
                  Your data is safe with us
                </div>
              </div>
            </div>

            {/* Divider 1 */}
            <div className="contact-trust-divider" />

            {/* 2. Quick Response */}
            <div className="contact-trust-item">
              <Zap size={28} color="#ED1918" strokeWidth={2.2} />
              <div>
                <div style={{ fontSize: "0.95rem", fontWeight: 800, color: "#0F172A", lineHeight: 1.2 }}>
                  Quick Response
                </div>
                <div style={{ fontSize: "0.82rem", color: "#64748B", marginTop: "0.15rem" }}>
                  We&apos;ll get back to you soon
                </div>
              </div>
            </div>

            {/* Divider 2 */}
            <div className="contact-trust-divider" />

            {/* 3. Dedicated Support */}
            <div className="contact-trust-item">
              <Handshake size={28} color="#ED1918" strokeWidth={2.2} />
              <div>
                <div style={{ fontSize: "0.95rem", fontWeight: 800, color: "#0F172A", lineHeight: 1.2 }}>
                  Dedicated Support
                </div>
                <div style={{ fontSize: "0.82rem", color: "#64748B", marginTop: "0.15rem" }}>
                  Always ready to help
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
