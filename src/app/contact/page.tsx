"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/common/Container";
import { 
  MapPin, 
  Mail, 
  Phone, 
  PhoneCall,
  Briefcase,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Zap,
  Handshake,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Check
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSubjectOpen, setIsSubjectOpen] = useState(false);
  const subjectDropdownRef = useRef<HTMLDivElement>(null);

  const subjectOptions = [
    "Custom Software Development",
    "Cloud & DevOps Architecture",
    "Material Management Platform",
    "UI/UX Engineering & Design",
    "Enterprise IT Automation",
    "General Consultation",
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        subjectDropdownRef.current &&
        !subjectDropdownRef.current.contains(event.target as Node)
      ) {
        setIsSubjectOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

    const mailtoSubject = encodeURIComponent(formData.subject.trim() || `Inquiry from ${formData.name}`);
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
    <div
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 50%, #FFFFFF 100%)",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* =========================================================================
          HERO SECTION: Panoramic Banner with World Map, Location Pins & 3D Mail
          ========================================================================= */}
      <section className="contact-hero-banner-wrap">
        {/* Panoramic Background Banner - Displayed Fully */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            src="/images/contact/contact-world-banner-4k.jpg"
            alt="Roacs Global Network & Connectivity"
            fill
            priority
            quality={100}
            sizes="100vw"
            style={{
              objectFit: "contain",
              objectPosition: "center",
            }}
          />
        </div>

        <Container wide style={{ position: "relative", zIndex: 2, padding: "2.25rem 0 2rem 0" }}>
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Red Tag Badge with Micro-Float */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "#ED1918",
                fontWeight: 700,
                fontSize: "0.825rem",
                letterSpacing: "0.08em",
                marginBottom: "0.6rem",
                textTransform: "uppercase",
              }}
            >
              <motion.div
                className="contact-badge-icon"
                animate={{ y: [0, -2.5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Mail size={14} color="#ED1918" strokeWidth={2.4} />
              </motion.div>
              <span>CONTACT US</span>
            </motion.div>

            {/* Main Headline with Animated Gradient Accent */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)",
                fontWeight: 800,
                color: "#0F172A",
                lineHeight: 1.2,
                letterSpacing: "-0.03em",
                marginBottom: "0.75rem",
              }}
            >
              Let&apos;s Build Something{" "}
              <span className="contact-hero-gradient-text">Great Together</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: "0.92rem",
                color: "#64748B",
                lineHeight: 1.55,
                maxWidth: "470px",
                margin: 0,
              }}
            >
              We&apos;d love to hear from you. Whether you have a question, a project idea,
              or just want to say hello — our team is here to help.
            </motion.p>
          </motion.div>
        </Container>
      </section>

      {/* =========================================================================
          MAIN SECTION: 2-Card Grid (Our Locations + Send Us a Message)
          ========================================================================= */}
      <section style={{ padding: "1.25rem 0 2rem 0", position: "relative", zIndex: 2 }}>
        <Container wide>
          <div className="contact-main-grid">
            {/* -------------------------------------------------------------------
                LEFT CARD: Our Locations & Direct Channels
                ------------------------------------------------------------------- */}
            <motion.div
              className="contact-card"
              style={{ padding: "2.25rem 2rem" }}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.35rem" }}>
                <MapPin size={21} color="#ED1918" strokeWidth={2.4} />
                <h2 style={{ fontSize: "1.22rem", fontWeight: 800, color: "#0F172A", margin: 0 }}>
                  Our Locations
                </h2>
              </div>
              <p style={{ fontSize: "0.825rem", color: "#64748B", margin: "0 0 1.4rem 0", lineHeight: 1.5 }}>
                Find us at our global offices or reach out to our team directly.
              </p>

              {/* GLOBAL LOCATIONS (USA, Chile, Reunion, India) */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
                {/* 1. USA */}
                <div className="contact-location-item">
                  <div className="contact-location-icon-box">
                    <MapPin size={18} color="#ED1918" strokeWidth={2.3} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.15rem" }}>
                      USA:
                    </div>
                    <div style={{ fontSize: "0.825rem", color: "#64748B", lineHeight: 1.45 }}>
                      3417 3rd St N<br />
                      Saint Cloud MN 56303.
                    </div>
                  </div>
                </div>

                {/* 2. Chile */}
                <div className="contact-location-item">
                  <div className="contact-location-icon-box">
                    <Mail size={18} color="#ED1918" strokeWidth={2.3} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.15rem" }}>
                      Chile:
                    </div>
                    <div style={{ fontSize: "0.825rem", color: "#64748B", lineHeight: 1.45 }}>
                      860, Santiago,<br />
                      Región Metropolitana de Santiago, Chile
                    </div>
                  </div>
                </div>

                {/* 3. Reunion */}
                <div className="contact-location-item">
                  <div className="contact-location-icon-box">
                    <Briefcase size={18} color="#ED1918" strokeWidth={2.3} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.15rem" }}>
                      Reunion:
                    </div>
                    <div style={{ fontSize: "0.825rem", color: "#64748B", lineHeight: 1.45 }}>
                      670, chemin Lagourgue,<br />
                      97440 Saint-Andre, Réunion island.
                    </div>
                  </div>
                </div>

                {/* 4. India */}
                <div className="contact-location-item">
                  <div className="contact-location-icon-box">
                    <Phone size={18} color="#ED1918" strokeWidth={2.3} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.15rem" }}>
                      India:
                    </div>
                    <div style={{ fontSize: "0.825rem", color: "#64748B", lineHeight: 1.45 }}>
                      82, KRM Residency,<br />
                      Sarcarsamakulam, Kovilpalayam, Coimbatore,<br />
                      Tamil Nadu - 641107
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle Divider */}
              <div style={{ height: "1px", backgroundColor: "#EEF2F6", margin: "1.35rem 0 1.15rem 0" }} />

              {/* DIRECT CHANNELS (Call Us & Email Us) */}
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  color: "#94A3B8",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "0.85rem",
                }}
              >
                Direct Contact
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginTop: "auto" }}>
                {/* 1. Call Us */}
                <div className="contact-direct-channel">
                  <div className="contact-direct-icon-wrap">
                    <PhoneCall size={26} color="#ED1918" strokeWidth={2.2} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.825rem", fontWeight: 700, color: "#ED1918", marginBottom: "0.2rem" }}>
                      Call Us
                    </div>
                    <div style={{ fontSize: "0.95rem", fontWeight: 800, color: "#0F172A", lineHeight: 1.55 }}>
                      <div>
                        USA:{" "}
                        <a href="tel:+13203162929" className="contact-direct-link">
                          (+1) 320-316-2929
                        </a>
                      </div>
                      <div>
                        IND:{" "}
                        <a href="tel:+919363282216" className="contact-direct-link">
                          (+91) 93632 82216
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Email Us */}
                <div className="contact-direct-channel">
                  <div className="contact-direct-icon-wrap">
                    <Mail size={26} color="#ED1918" strokeWidth={2.2} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.825rem", fontWeight: 700, color: "#ED1918", marginBottom: "0.2rem" }}>
                      Email Us
                    </div>
                    <div style={{ fontSize: "0.98rem", fontWeight: 800, color: "#0F172A" }}>
                      <a href="mailto:info@roacs.com" className="contact-direct-link">
                        info@roacs.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* -------------------------------------------------------------------
                RIGHT CARD: Send Us a Message
                ------------------------------------------------------------------- */}
            <motion.div
              className="contact-card"
              style={{ padding: "2.25rem 2.25rem" }}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.35rem" }}>
                <MessageSquare size={21} color="#ED1918" strokeWidth={2.4} />
                <h2 style={{ fontSize: "1.22rem", fontWeight: 800, color: "#0F172A", margin: 0 }}>
                  Send Us a Message
                </h2>
              </div>
              <p style={{ fontSize: "0.825rem", color: "#64748B", margin: "0 0 1.75rem 0", lineHeight: 1.5 }}>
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
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CheckCircle2 size={44} color="#10B981" style={{ margin: "0 auto 1rem" }} />
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#0F172A", marginBottom: "0.45rem" }}>
                    Thank You! Your Message Is Ready
                  </h3>
                  <p style={{ fontSize: "0.92rem", color: "#64748B", maxWidth: "460px", margin: "0 auto 1.5rem auto", lineHeight: 1.55 }}>
                    Your email client has been prepared with your message addressed to <strong>info@roacs.com</strong>.
                    Our team typically responds within a few business hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
                    }}
                    className="contact-submit-btn"
                  >
                    <span>Send Another Message</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.15rem", flex: 1 }}>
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

                  {/* Field 1: Your Name* */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.835rem",
                        fontWeight: 700,
                        color: "#0F172A",
                        marginBottom: "0.4rem",
                      }}
                    >
                      Your Name*
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="contact-form-input"
                    />
                  </div>

                  {/* Field 2: Your Email* */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.835rem",
                        fontWeight: 700,
                        color: "#0F172A",
                        marginBottom: "0.4rem",
                      }}
                    >
                      Your Email*
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter your email address"
                      className="contact-form-input"
                    />
                  </div>

                  {/* Field 3: Your Phone* */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.835rem",
                        fontWeight: 700,
                        color: "#0F172A",
                        marginBottom: "0.4rem",
                      }}
                    >
                      Your Phone*
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Enter your phone number"
                      className="contact-form-input"
                    />
                  </div>

                  {/* Field 4: Subject* (Custom Red-Themed Dropdown) */}
                  <div ref={subjectDropdownRef} style={{ position: "relative" }}>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.835rem",
                        fontWeight: 700,
                        color: "#0F172A",
                        marginBottom: "0.4rem",
                      }}
                    >
                      Subject*
                    </label>

                    {/* Hidden input to guarantee HTML5 form validation */}
                    <input
                      type="text"
                      required
                      tabIndex={-1}
                      value={formData.subject}
                      onChange={() => {}}
                      style={{
                        opacity: 0,
                        width: "1px",
                        height: "1px",
                        position: "absolute",
                        bottom: 0,
                        left: "1rem",
                        pointerEvents: "none",
                      }}
                    />

                    {/* Custom Themed Dropdown Trigger */}
                    <button
                      type="button"
                      onClick={() => setIsSubjectOpen((prev) => !prev)}
                      className={`contact-custom-select-trigger ${isSubjectOpen ? "active" : ""}`}
                    >
                      <span style={{ color: formData.subject ? "#0F172A" : "#94A3B8" }}>
                        {formData.subject || "Select a subject"}
                      </span>
                      <ChevronDown
                        size={16}
                        color={isSubjectOpen ? "#ED1918" : "#64748B"}
                        style={{
                          transition: "transform 0.2s ease, color 0.2s ease",
                          transform: isSubjectOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      />
                    </button>

                    {/* Custom Themed Options Menu */}
                    <AnimatePresence>
                      {isSubjectOpen && (
                        <motion.ul
                          className="contact-custom-select-menu"
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        >
                          {subjectOptions.map((option) => {
                            const isSelected = formData.subject === option;
                            return (
                              <li
                                key={option}
                                className={`contact-custom-select-item ${isSelected ? "selected" : ""}`}
                                onClick={() => {
                                  setFormData({ ...formData, subject: option });
                                  setIsSubjectOpen(false);
                                }}
                              >
                                <span>{option}</span>
                                {isSelected && <Check size={15} color="#FFFFFF" strokeWidth={2.5} />}
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Row 3: Your Message* */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.835rem",
                        fontWeight: 700,
                        color: "#0F172A",
                        marginBottom: "0.4rem",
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

                  {/* Row 4: Submit Button */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      marginTop: "auto",
                      paddingTop: "0.5rem",
                    }}
                    className="contact-form-footer"
                  >
                    <button type="submit" className="contact-submit-btn">
                      <span>Send Message</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>

          {/* =====================================================================
              BOTTOM SECTION: Trust Badges Ribbon (3 Columns with Dividers)
              ===================================================================== */}
          <motion.div
            className="contact-trust-bar"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* 1. Trusted Partner */}
            <div className="contact-trust-item">
              <ShieldCheck size={26} color="#ED1918" strokeWidth={2.2} />
              <div>
                <div style={{ fontSize: "0.92rem", fontWeight: 800, color: "#0F172A", lineHeight: 1.2 }}>
                  Trusted Partner
                </div>
                <div style={{ fontSize: "0.8rem", color: "#64748B", marginTop: "0.15rem" }}>
                  Your data is safe with us
                </div>
              </div>
            </div>

            {/* Divider 1 */}
            <div className="contact-trust-divider" />

            {/* 2. Quick Response */}
            <div className="contact-trust-item">
              <Zap size={26} color="#ED1918" strokeWidth={2.2} />
              <div>
                <div style={{ fontSize: "0.92rem", fontWeight: 800, color: "#0F172A", lineHeight: 1.2 }}>
                  Quick Response
                </div>
                <div style={{ fontSize: "0.8rem", color: "#64748B", marginTop: "0.15rem" }}>
                  We&apos;ll get back to you soon
                </div>
              </div>
            </div>

            {/* Divider 2 */}
            <div className="contact-trust-divider" />

            {/* 3. Dedicated Support */}
            <div className="contact-trust-item">
              <Handshake size={26} color="#ED1918" strokeWidth={2.2} />
              <div>
                <div style={{ fontSize: "0.92rem", fontWeight: 800, color: "#0F172A", lineHeight: 1.2 }}>
                  Dedicated Support
                </div>
                <div style={{ fontSize: "0.8rem", color: "#64748B", marginTop: "0.15rem" }}>
                  Always ready to help
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Decorative concentric arcs in bottom right matching mockup */}
      <motion.svg
        viewBox="0 0 240 240"
        style={{
          position: "absolute",
          right: "-40px",
          bottom: "-40px",
          width: "200px",
          height: "200px",
          pointerEvents: "none",
          zIndex: 1,
        }}
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="200" cy="200" r="140" stroke="rgba(237, 25, 24, 0.08)" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="200" cy="200" r="90" stroke="rgba(237, 25, 24, 0.06)" strokeWidth="2" />
        <circle cx="200" cy="200" r="45" stroke="rgba(237, 25, 24, 0.04)" strokeWidth="2" strokeDasharray="3 3" />
      </motion.svg>
    </div>
  );
}
