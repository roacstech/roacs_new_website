"use client";

<<<<<<< HEAD
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { GlobalOfficesMap } from "@/components/contact/GlobalOfficesMap";
import { 
  MapPin, 
  Building2,
  Globe,
  Compass,
  Mail, 
  PhoneCall,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Zap,
  Handshake,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Check
=======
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
>>>>>>> 98ce92f02bb2633bdd399c1fc53342387dc37d19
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
  const [isSubjectOpen, setIsSubjectOpen] = useState(false);
  const subjectDropdownRef = useRef<HTMLDivElement>(null);

  const officeLocations = [
    {
      country: "USA",
      icon: Building2,
      address: "3417 3rd St N",
      city: "Saint Cloud, MN 56303",
    },
    {
      country: "Chile",
      icon: Globe,
      address: "860, Santiago",
      city: "Región Metropolitana de Santiago, Chile",
    },
    {
      country: "Reunion",
      icon: Compass,
      address: "670, chemin Lagourgue",
      city: "97440 Saint-Andre, Réunion Island",
    },
    {
      country: "India",
      icon: MapPin,
      address: "82, KRM Residency, Sarcarsamakulam",
      city: "Kovilpalayam, Coimbatore, TN - 641107",
    },
  ];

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

<<<<<<< HEAD
    const mailtoSubject = encodeURIComponent(formData.subject.trim() || `Inquiry from ${formData.name}`);
=======
    const mailtoSubject = encodeURIComponent(
      formData.subject.trim() || `Project Inquiry from ${formData.name}`
    );
>>>>>>> 98ce92f02bb2633bdd399c1fc53342387dc37d19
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
<<<<<<< HEAD
    <div
      style={{
        backgroundColor: "#FFFFFF",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
      className="contact-page-root"
    >
      {/* Background Graphic: Top Illustration (World Map, 3D Envelope, Red Pins & Arcs) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "680px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <Image
          src="/images/contact/contact-bg-top.png"
          alt="Contact Background Map & Mail"
          fill
          priority
          quality={100}
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "top right",
          }}
        />
      </div>

      {/* Background Graphic: Bottom Waves & Curves (Till Top of Footer) */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "380px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <Image
          src="/images/contact/contact-bg-bottom.png"
          alt="Contact Background Waves & Curves"
          fill
          priority
          quality={100}
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "bottom center",
          }}
        />
      </div>

      {/* =========================================================================
          HERO SECTION: Headline & Description over the Top Graphic
          ========================================================================= */}
      <section style={{ position: "relative", zIndex: 1, padding: "3.5rem 0 1.25rem 0" }}>
        <Container wide>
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
                fontSize: "clamp(2rem, 3.8vw, 2.75rem)",
                fontWeight: 800,
                color: "#0F172A",
                lineHeight: 1.18,
                letterSpacing: "-0.03em",
                marginBottom: "0.85rem",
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
                fontSize: "0.95rem",
                color: "#64748B",
                lineHeight: 1.6,
                maxWidth: "480px",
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
      <section style={{ padding: "1.25rem 0 3.5rem 0", position: "relative", zIndex: 1 }}>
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
              <p style={{ fontSize: "0.825rem", color: "#64748B", margin: "0 0 1.25rem 0", lineHeight: 1.5 }}>
                Find us at our global offices or reach out to our team directly.
              </p>

              {/* GLOBAL LOCATIONS (USA, Chile, Reunion, India) */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {officeLocations.map((loc) => {
                  const IconComponent = loc.icon;
                  return (
                    <motion.div
                      key={loc.country}
                      className="contact-office-card"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="contact-office-icon-box">
                        <IconComponent size={20} color="#ED1918" strokeWidth={2.3} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: "0.88rem",
                            fontWeight: 800,
                            color: "#0F172A",
                            marginBottom: "0.2rem",
                          }}
                        >
                          {loc.country}:
                        </div>
                        <div style={{ fontSize: "0.8rem", color: "#64748B", lineHeight: 1.45 }}>
                          <div>{loc.address}</div>
                          <div>{loc.city}</div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Subtle Divider */}
              <div style={{ height: "1px", backgroundColor: "#EEF2F6", margin: "1.25rem 0 1rem 0" }} />

              {/* DIRECT CHANNELS (Call Us & Email Us) */}
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  color: "#94A3B8",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "0.75rem",
                }}
              >
                Direct Contact
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {/* 1. Call Us */}
                <motion.div
                  className="contact-direct-card"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="contact-office-icon-box">
                    <PhoneCall size={20} color="#ED1918" strokeWidth={2.3} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#ED1918", marginBottom: "0.15rem" }}>
                      Call Us
                    </div>
                    <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "#0F172A", lineHeight: 1.5 }}>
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
                </motion.div>

                {/* 2. Email Us */}
                <motion.div
                  className="contact-direct-card"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="contact-office-icon-box">
                    <Mail size={20} color="#ED1918" strokeWidth={2.3} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#ED1918", marginBottom: "0.15rem" }}>
                      Email Us
                    </div>
                    <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#0F172A" }}>
                      <a href="mailto:info@roacs.com" className="contact-direct-link">
                        info@roacs.com
                      </a>
                    </div>
                  </div>
                </motion.div>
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
=======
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
>>>>>>> 98ce92f02bb2633bdd399c1fc53342387dc37d19
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
<<<<<<< HEAD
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
=======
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
>>>>>>> 98ce92f02bb2633bdd399c1fc53342387dc37d19
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
<<<<<<< HEAD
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
=======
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
>>>>>>> 98ce92f02bb2633bdd399c1fc53342387dc37d19
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
<<<<<<< HEAD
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
=======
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
>>>>>>> 98ce92f02bb2633bdd399c1fc53342387dc37d19
      </section>

      {/* Our Locations Editorial Hover-Reveal Section */}
      <OurLocationsEditorial />

      {/* Full-Width Interactive Map */}
      <ContactInteractiveMap />
    </div>
  );
}
