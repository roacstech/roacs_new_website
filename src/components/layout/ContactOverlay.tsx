"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, AlertCircle, X } from "lucide-react";
import { GlobalOfficesMap } from "@/components/contact/GlobalOfficesMap";
import { getContactHoneypot, submitContactForm } from "@/lib/contact-form";
import { trackGenerateLead } from "@/components/common/GoogleAnalytics";
import { ContactHoneypot } from "@/components/common/ContactHoneypot";

interface ContactOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const COLUMNS = [
  { key: "left-gutter", left: "0%", width: "calc(6% + 1px)", openDelay: 0.1, closeDelay: 0.16 },
  { key: "left-main", left: "6%", width: "calc(44% + 1px)", openDelay: 0, closeDelay: 0.24 },
  { key: "right-main", left: "50%", width: "calc(44% + 1px)", openDelay: 0.22, closeDelay: 0.08 },
  { key: "right-gutter", left: "94%", width: "calc(6% + 1px)", openDelay: 0.34, closeDelay: 0 },
];

export function ContactOverlay({ isOpen, onClose }: ContactOverlayProps) {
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
  const [isSending, setIsSending] = useState(false);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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

    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSending(true);
    try {
      await submitContactForm({
        ...formData,
        subject: formData.subject || "Project inquiry",
        source: "contact-overlay",
        website: getContactHoneypot(e.currentTarget),
      });
      trackGenerateLead("contact-overlay");
      setSubmitted(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to send your message. Please try again later."
      );
    } finally {
      isSubmittingRef.current = false;
      setIsSending(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Contact Roacs Corporation"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200000,
            pointerEvents: "auto",
            overflow: "hidden",
          }}
        >
          {/* 4 Staggered Top-to-Bottom Columns */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
            }}
          >
            {COLUMNS.map((col) => (
              <motion.div
                key={col.key}
                initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                animate={{
                  scaleY: 1,
                  transition: {
                    duration: shouldReduceMotion ? 0 : 0.95,
                    delay: shouldReduceMotion ? 0 : col.openDelay,
                    ease: EASE,
                  },
                }}
                exit={{
                  scaleY: shouldReduceMotion ? 0 : 0,
                  transition: {
                    duration: shouldReduceMotion ? 0 : 0.72,
                    delay: shouldReduceMotion ? 0 : col.closeDelay,
                    ease: EASE,
                  },
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: col.left,
                  width: col.width,
                  backgroundColor: "#141619",
                  transformOrigin: "top center",
                  willChange: "transform",
                }}
              />
            ))}
          </div>

          {/* Overlay Content */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -14 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: {
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.55,
                ease: EASE,
              },
            }}
            exit={{
              opacity: 0,
              transition: { duration: shouldReduceMotion ? 0 : 0.2 },
            }}
            style={{
              position: "relative",
              zIndex: 2,
              height: "100%",
              overflowY: "auto",
              color: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Top Header Bar */}
            <div
              style={{
                width: "100%",
                height: "70px",
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: "100%",
                  maxWidth: "1360px",
                  margin: "0 auto",
                  padding: "0 clamp(1.75rem, 4.5vw, 4.5rem)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Link
                  href="/"
                  onClick={onClose}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    textDecoration: "none",
                  }}
                  aria-label="Roacs Corporation Home"
                >
                  <div style={{ position: "relative", width: "145px", height: "44px" }}>
                    <Image
                      src="/logos/roacs-logo.png"
                      alt="Roacs Corporation"
                      fill
                      sizes="145px"
                      style={{ objectFit: "contain", objectPosition: "left center" }}
                    />
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Contact Overlay"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    backgroundColor: "transparent",
                    color: "#FFFFFF",
                    border: "1px solid rgba(255, 255, 255, 0.28)",
                    padding: "0.52rem 1.25rem",
                    borderRadius: "9999px",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "border-color 0.2s ease, background-color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.7)";
                    e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.06)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.28)";
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <span>Close</span>
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Main 2-Column Content */}
            <div
              style={{
                flex: 1,
                width: "100%",
                maxWidth: "1360px",
                margin: "0 auto",
                padding:
                  "clamp(2rem, 5vh, 4.5rem) clamp(1.75rem, 4.5vw, 4.5rem) clamp(3rem, 6vh, 4.5rem)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "clamp(2.5rem, 5vw, 5rem)",
                alignItems: "start",
              }}
            >
              {/* Left Column: Editorial Headline + Direct Contact */}
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)",
                    fontWeight: 500,
                    lineHeight: 1.08,
                    letterSpacing: "-0.025em",
                    color: "#FFFFFF",
                    margin: "0 0 clamp(2rem, 4vh, 3.25rem)",
                    maxWidth: "12ch",
                  }}
                >
                  Ready to build what&apos;s next with us?
                </h2>

                <div style={{ marginBottom: "2.25rem" }}>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "rgba(255, 255, 255, 0.55)",
                      marginBottom: "0.85rem",
                      letterSpacing: "0.02em",
                    }}
                  >
                    Say Hello
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                      gap: "1.25rem",
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                    }}
                  >
                    <div>
                      <div style={{ color: "rgba(255, 255, 255, 0.85)" }}>
                        82, KRM Residency, Kovilpalayam
                        <br />
                        Coimbatore, TN 641107
                      </div>
                      <a
                        href="tel:+919363282216"
                        style={{
                          display: "inline-block",
                          marginTop: "0.5rem",
                          color: "#FFFFFF",
                          textDecoration: "underline",
                          textUnderlineOffset: "4px",
                        }}
                      >
                        +91 93632 82216
                      </a>
                    </div>

                    <div>
                      <div style={{ color: "rgba(255, 255, 255, 0.85)" }}>
                        3417 3rd St N
                        <br />
                        Saint Cloud, MN 56303
                      </div>
                      <a
                        href="tel:+13203162929"
                        style={{
                          display: "inline-block",
                          marginTop: "0.5rem",
                          color: "#FFFFFF",
                          textDecoration: "underline",
                          textUnderlineOffset: "4px",
                        }}
                      >
                        +1 320-316-2929
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                    paddingTop: "1.5rem",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "2rem",
                    fontSize: "0.95rem",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "0.8rem",
                        color: "rgba(255, 255, 255, 0.5)",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Email
                    </div>
                    <a
                      href="mailto:info@roacs.com"
                      style={{
                        color: "#FFFFFF",
                        textDecoration: "underline",
                        textUnderlineOffset: "4px",
                      }}
                    >
                      info@roacs.com
                    </a>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "0.8rem",
                        color: "rgba(255, 255, 255, 0.5)",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Full Contact Page
                    </div>
                    <Link
                      href="/contact"
                      onClick={onClose}
                      style={{
                        color: "#FFFFFF",
                        textDecoration: "underline",
                        textUnderlineOffset: "4px",
                      }}
                    >
                      View all 4 global offices
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Column: Dark Inquiry Form */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "16px",
                  padding: "clamp(1.5rem, 3vw, 2.25rem)",
                }}
              >
                {submitted ? (
                  <div style={{ padding: "2rem 0", textAlign: "center" }}>
                    <CheckCircle2
                      size={40}
                      color="#22C55E"
                      style={{ margin: "0 auto 1rem" }}
                    />
                    <h3
                      style={{
                        fontSize: "1.35rem",
                        fontWeight: 600,
                        marginBottom: "0.5rem",
                      }}
                    >
                      Inquiry Ready
                    </h3>
                    <p
                      style={{
                        fontSize: "0.95rem",
                        color: "rgba(255, 255, 255, 0.72)",
                        marginBottom: "1.5rem",
                      }}
                    >
                      Your message has been sent to <strong>info@roacs.com</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          subject: "",
                          message: "",
                        });
                      }}
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        color: "#FFFFFF",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        padding: "0.65rem 1.35rem",
                        borderRadius: "9999px",
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}
                    noValidate
                  >
                    <ContactHoneypot />
                    {error && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.6rem",
                          padding: "0.75rem 1rem",
                          borderRadius: "10px",
                          backgroundColor: "rgba(224, 25, 24, 0.16)",
                          border: "1px solid rgba(224, 25, 24, 0.45)",
                          color: "#FCA5A5",
                          fontSize: "0.875rem",
                        }}
                      >
                        <AlertCircle size={16} />
                        <span>{error}</span>
                      </div>
                    )}

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                        gap: "1rem",
                      }}
                    >
                      <label style={labelStyle}>
                        <span style={labelTextStyle}>Full Name *</span>
                        <input
                          type="text"
                          required
                          placeholder="Jane Doe"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          style={inputStyle}
                        />
                      </label>

                      <label style={labelStyle}>
                        <span style={labelTextStyle}>Work Email *</span>
                        <input
                          type="email"
                          required
                          placeholder="jane@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          style={inputStyle}
                        />
                      </label>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                        gap: "1rem",
                      }}
                    >
                      <label style={labelStyle}>
                        <span style={labelTextStyle}>Phone</span>
                        <input
                          type="tel"
                          placeholder="+91 93632 82216 / +1 320-316-2929"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          style={inputStyle}
                        />
                      </label>

                      <label style={labelStyle}>
                        <span style={labelTextStyle}>Project / Subject</span>
                        <input
                          type="text"
                          placeholder="SaaS platform, AI automation..."
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData({ ...formData, subject: e.target.value })
                          }
                          style={inputStyle}
                        />
                      </label>
                    </div>

                    <label style={labelStyle}>
                      <span style={labelTextStyle}>How can we help? *</span>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your project, timeline, and goals..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        style={{ ...inputStyle, resize: "vertical" }}
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={isSending}
                      style={{
                        marginTop: "0.35rem",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.6rem",
                        backgroundColor: "#A81010",
                        color: "#FFFFFF",
                        border: "none",
                        padding: "0.85rem 1.6rem",
                        borderRadius: "9999px",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        cursor: "pointer",
                        alignSelf: "flex-start",
                      }}
                    >
                      <span>{isSending ? "Sending..." : "Start a Conversation"}</span>
                      <ArrowRight size={16} />
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Global Presence Dotted Map inside Curtain */}
            <div style={{ marginTop: "clamp(3rem, 5vw, 4.5rem)" }}>
              <GlobalOfficesMap variant="dark" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const labelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.4rem",
};

const labelTextStyle: React.CSSProperties = {
  fontSize: "0.8rem",
  fontWeight: 500,
  color: "rgba(255, 255, 255, 0.7)",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  backgroundColor: "rgba(255, 255, 255, 0.05)",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  borderRadius: "10px",
  padding: "0.75rem 0.9rem",
  color: "#FFFFFF",
  fontSize: "0.92rem",
  outline: "none",
};
