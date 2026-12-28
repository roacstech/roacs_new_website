"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HomeSmoothScroll } from "@/components/home/HomeSmoothScroll";
import { ContactInteractiveMap } from "@/components/contact/ContactInteractiveMap";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { CONTACT_PAGE_TRANSLATIONS } from "@/lib/translations/contactPage";
import {
  CONTACT_PAGE_H1,
  ENQUIRY_PLACEHOLDER,
  getContactHoneypot,
  getLocalizedEnquiryOptions,
  submitContactForm,
} from "@/lib/contact-form";
import { trackGenerateLead } from "@/components/common/GoogleAnalytics";
import { ContactHoneypot } from "@/components/common/ContactHoneypot";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const { locale, isRTL } = useLanguage();
  const t = CONTACT_PAGE_TRANSLATIONS[locale];
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    enquiryType: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const isSubmittingRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (
      !formData.firstName.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setError(t.errorRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError(t.errorEmail);
      return;
    }

    const fullName =
      `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSending(true);
    try {
      await submitContactForm({
        name: fullName,
        email: formData.email,
        company: formData.company,
        phone: formData.phone,
        message: formData.message,
        subject: formData.enquiryType
          ? `${t.mailSubjectPrefix} — ${formData.enquiryType}`
          : t.mailSubjectPrefix,
        source: "contact-page",
        website: getContactHoneypot(e.currentTarget),
      });
      trackGenerateLead("contact-page");
      setSubmitted(true);
    } catch {
      setError(t.errorSubmit);
    } finally {
      isSubmittingRef.current = false;
      setIsSending(false);
    }
  };

  return (
    <div
      style={{ backgroundColor: "#FFFFFF", minHeight: "100vh", paddingTop: 0 }}
    >
      <HomeSmoothScroll />

      {/* Full-Screen Split Contact Section */}
      <section aria-label={t.ariaLabel} style={{ padding: 0 }}>
        <div className="roacs-contact-card">
          {/* Start Column: Dark Atmospheric Info Panel */}
          <motion.div
            className="roacs-contact-left"
            initial={
              shouldReduceMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: isRTL ? 30 : -30 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: AOS_EASE }}
          >
            <div className="roacs-contact-left-inner">
              <h1
                className="roacs-contact-brand"
                style={{ textAlign: isRTL ? "right" : "left" }}
              >
                {CONTACT_PAGE_H1[locale] ?? CONTACT_PAGE_H1.en}
              </h1>

              <div className="roacs-contact-details">
                <p
                  style={{
                    marginBottom: "1rem",
                    color: "rgba(255, 255, 255, 0.78)",
                  }}
                >
                  {t.introText}
                </p>
                <p>{t.subtitle}</p>
                <p>{t.locationsSummary}</p>
              </div>

              <a
                href="mailto:info@roacs.com"
                className="roacs-contact-email"
                dir="ltr"
                style={{ unicodeBidi: "isolate" }}
              >
                info@roacs.com
              </a>

              <p
                className="roacs-contact-phone"
                dir="ltr"
                style={{
                  textAlign: isRTL ? "right" : "left",
                  unicodeBidi: "isolate",
                }}
              >
                <span>IN</span>{" "}
                <a
                  href="tel:+919363282216"
                  style={{ color: "inherit", textDecoration: "none", whiteSpace: "nowrap" }}
                >
                  +91 93632 82216
                </a>
                {" "}&nbsp;|&nbsp; <span>US</span>{" "}
                <a
                  href="tel:+13203162929"
                  style={{ color: "inherit", textDecoration: "none", whiteSpace: "nowrap" }}
                >
                  +1 320-316-2929
                </a>
              </p>

              <div className="roacs-contact-socials" aria-label="Social Links">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="roacs-social-link"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/roacs"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Roacs Corporation on LinkedIn"
                  className="roacs-social-link"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="roacs-social-link"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* End Column: Warm Off-White Minimalist Form */}
          <motion.div
            className="roacs-contact-right"
            initial={
              shouldReduceMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: isRTL ? -30 : 30 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: AOS_EASE }}
          >
            <div className="roacs-form-header">
              <h2 className="roacs-form-title">{t.formTitle}</h2>
              <p className="roacs-form-subtitle">{t.formSubtitle}</p>
            </div>

            {submitted ? (
              <div className="roacs-form-success">
                <CheckCircle2 size={28} color="#12B886" />
                <h3>{t.successTitle}</h3>
                <p>
                  {t.successPrefix}{" "}
                  <strong dir="ltr" style={{ unicodeBidi: "isolate" }}>
                    info@roacs.com
                  </strong>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      firstName: "",
                      lastName: "",
                      company: "",
                      enquiryType: "",
                      email: "",
                      phone: "",
                      message: "",
                    });
                  }}
                  className="roacs-submit-btn"
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="roacs-line-form"
                noValidate
              >
                <ContactHoneypot />
                {error && (
                  <div className="roacs-form-error" role="alert">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="roacs-form-row-2">
                  <input
                    type="text"
                    placeholder={t.firstName}
                    aria-label={t.firstName}
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    className="roacs-line-input"
                  />
                  <input
                    type="text"
                    placeholder={t.lastName}
                    aria-label={t.lastName}
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    className="roacs-line-input"
                  />
                </div>

                <div className="roacs-form-row-2">
                  <input
                    type="text"
                    placeholder={t.company}
                    aria-label={t.company}
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="roacs-line-input"
                  />
                  <select
                    aria-label="Service or Enquiry Type"
                    value={formData.enquiryType}
                    onChange={(e) =>
                      setFormData({ ...formData, enquiryType: e.target.value })
                    }
                    className="roacs-line-input"
                    style={{
                      color: formData.enquiryType ? "#0f172a" : "#94a3b8",
                      cursor: "pointer",
                    }}
                  >
                    <option value="">{ENQUIRY_PLACEHOLDER[locale] ?? ENQUIRY_PLACEHOLDER.en}</option>
                    {getLocalizedEnquiryOptions(locale).map((opt) => (
                      <option key={opt.value} value={opt.value} style={{ color: "#0f172a" }}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="roacs-form-row-2">
                  <input
                    type="email"
                    dir={isRTL ? "rtl" : "ltr"}
                    placeholder={t.emailPlaceholder}
                    aria-label={t.emailAria}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="roacs-line-input"
                  />
                  <input
                    type="tel"
                    dir={isRTL ? "rtl" : "ltr"}
                    placeholder={t.phone}
                    aria-label={t.phone}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="roacs-line-input"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder={t.messagePlaceholder}
                  aria-label={t.messageAria}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="roacs-line-input roacs-line-textarea"
                />

                <button
                  type="submit"
                  className="roacs-submit-btn"
                  disabled={isSending}
                >
                  {isSending ? "Sending..." : t.submitBtn}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Interactive Global Map */}
      <ContactInteractiveMap />

      <style jsx global>{`
        .roacs-contact-card {
          width: 100%;
          min-height: calc(100svh - 70px);
          margin: 0;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
          overflow: hidden;
        }

        .roacs-contact-left {
          position: relative;
          background:
            linear-gradient(
              180deg,
              rgba(14, 17, 23, 0.86) 0%,
              rgba(11, 20, 36, 0.92) 100%
            ),
            url("/images/contact/office-usa.jpg") center / cover no-repeat;
          color: #ffffff;
          padding: clamp(3rem, 6vh, 4.5rem) clamp(2.5rem, 5vw, 5rem);
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        .roacs-contact-brand {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(1.75rem, 2.8vw, 2.5rem);
          font-weight: 600;
          letter-spacing: 0.08em;
          color: #ffffff;
          margin: 0 0 1.25rem 0;
        }

        .roacs-contact-divider {
          display: block;
          width: 84px;
          height: 2px;
          background-color: #c8a27a;
          margin-bottom: 2rem;
        }

        .roacs-contact-details p {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(1.05rem, 1.3vw, 1.2rem);
          line-height: 1.75;
          color: rgba(255, 255, 255, 0.88);
          margin: 0;
        }

        .roacs-contact-email {
          display: inline-block;
          margin-top: 1.75rem;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(1.05rem, 1.3vw, 1.2rem);
          color: #c8a27a;
          text-decoration: none;
        }

        .roacs-contact-email:hover {
          text-decoration: underline;
        }

        .roacs-contact-phone {
          margin-top: 1.25rem;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(0.95rem, 1.15vw, 1.08rem);
          color: rgba(255, 255, 255, 0.82);
        }

        .roacs-contact-phone span {
          color: #c8a27a;
          font-weight: 600;
          margin-right: 0.25rem;
        }

        .roacs-contact-socials {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-top: 2.5rem;
        }

        .roacs-social-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: 1px solid rgba(255, 255, 255, 0.24);
          color: #ffffff;
          text-decoration: none;
          transition:
            background-color 0.25s ease,
            border-color 0.25s ease,
            color 0.25s ease;
        }

        .roacs-social-link:hover {
          background-color: #c8a27a;
          border-color: #c8a27a;
          color: #0e1117;
        }

        .roacs-contact-right {
          background-color: #f3f1ed;
          padding: clamp(3rem, 6vh, 4.5rem) clamp(2.5rem, 5vw, 5rem);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .roacs-form-header {
          text-align: center;
          margin-bottom: 2.25rem;
        }

        .roacs-form-title {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(1.65rem, 2.6vw, 2.15rem);
          font-weight: 600;
          color: #1a1a1a;
          margin: 0 0 0.75rem 0;
        }

        .roacs-form-underline {
          display: inline-block;
          width: 48px;
          height: 2px;
          background-color: #c8a27a;
        }

        .roacs-form-subtitle {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 0.94rem;
          line-height: 1.6;
          color: #475569;
          max-width: 460px;
          margin: 1rem auto 0;
        }

        .roacs-line-form {
          display: flex;
          flex-direction: column;
          gap: 1.65rem;
        }

        .roacs-form-row-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
        }

        .roacs-line-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(15, 23, 42, 0.22);
          padding: 0.65rem 0.2rem;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 0.92rem;
          color: #0f172a;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .roacs-line-input:focus {
          border-bottom-color: #0f172a;
        }

        .roacs-line-input::placeholder {
          color: #94a3b8;
        }

        .roacs-line-textarea {
          resize: vertical;
          min-height: 76px;
        }

        .roacs-submit-btn {
          align-self: flex-start;
          margin-top: 0.5rem;
          padding: 0.75rem 2.25rem;
          background-color: #111318;
          color: #ffffff;
          border: none;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          cursor: pointer;
          transition: background-color 0.25s ease;
        }

        .roacs-submit-btn:hover {
          background-color: #101d35;
        }

        .roacs-form-error {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          font-size: 0.875rem;
        }

        .roacs-form-success {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.85rem;
          padding: 2rem 1rem;
          color: #0f172a;
        }

        @media (max-width: 960px) {
          .roacs-contact-card {
            grid-template-columns: 1fr;
          }

          .roacs-contact-left {
            min-height: 320px;
          }

          .roacs-form-row-2 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
