"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { NAV_FOOTER_TRANSLATIONS } from "@/lib/translations/navFooter";

export function PreFooterContact() {
  const pathname = usePathname();
  const { locale, isRTL } = useLanguage();
  const t = NAV_FOOTER_TRANSLATIONS[locale].preFooterContact;
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (pathname === "/contact") {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const subject = encodeURIComponent(
      formData.company.trim()
        ? `${t.mailSubjectPrefix} ${trimmedName} (${formData.company.trim()})`
        : `${t.mailSubjectPrefix} ${trimmedName}`
    );
    const body = encodeURIComponent(
      `${t.namePlaceholder}: ${trimmedName}\n` +
        `${t.companyPlaceholder}: ${formData.company}\n` +
        `${t.emailPlaceholder}: ${formData.email}\n` +
        `${t.phonePlaceholder}: ${formData.phone}\n\n` +
        `${t.messagePlaceholder}:\n${formData.message}`
    );

    window.location.href = `mailto:info@roacs.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      aria-label={t.ariaLabel}
      className="prefooter-contact-section"
    >
      <style>{`
        html[dir="rtl"] .prefooter-send-icon {
          transform: scaleX(-1);
        }
        html[dir="rtl"] .prefooter-contact-subtitle {
          font-style: normal;
        }
      `}</style>
      {/* Subtle Architectural Theme Watermark / Glow */}
      <div className="prefooter-contact-glow" aria-hidden="true" />
      <div className="prefooter-contact-grid-bg" aria-hidden="true" />

      <div className="prefooter-contact-container">
        <div className="prefooter-contact-layout">
          {/* Start Info Column */}
          <div className="prefooter-contact-info">
            <h2 className="prefooter-contact-title">{t.title}</h2>
            <p className="prefooter-contact-subtitle">{t.subtitle}</p>
            <p className="prefooter-contact-copy">
              {t.copyPrefix}{" "}
              <a
                href="mailto:info@roacs.com"
                className="prefooter-contact-email"
                dir="ltr"
              >
                info@roacs.com
              </a>
            </p>
          </div>

          {/* End Form Column */}
          <div className="prefooter-contact-form-wrap">
            {submitted ? (
              <div className="prefooter-contact-success">
                <CheckCircle2 size={28} color="#A81010" />
                <div>
                  <h3>{t.successTitle}</h3>
                  <p>{t.successDesc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      company: "",
                      email: "",
                      phone: "",
                      message: "",
                    });
                  }}
                  className="prefooter-contact-reset"
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="prefooter-contact-form">
                <div className="prefooter-contact-fields">
                  <input
                    type="text"
                    required
                    placeholder={t.namePlaceholder}
                    aria-label={t.namePlaceholder}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="prefooter-contact-input"
                  />
                  <input
                    type="text"
                    placeholder={t.companyPlaceholder}
                    aria-label={t.companyPlaceholder}
                    value={formData.company}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        company: e.target.value,
                      }))
                    }
                    className="prefooter-contact-input"
                  />
                  <input
                    type="email"
                    required
                    dir={isRTL ? "rtl" : "ltr"}
                    placeholder={t.emailPlaceholder}
                    aria-label={t.emailPlaceholder}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="prefooter-contact-input"
                  />
                  <input
                    type="tel"
                    dir={isRTL ? "rtl" : "ltr"}
                    placeholder={t.phonePlaceholder}
                    aria-label={t.phonePlaceholder}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    className="prefooter-contact-input"
                  />
                </div>

                <textarea
                  required
                  rows={4}
                  placeholder={t.messagePlaceholder}
                  aria-label={t.messagePlaceholder}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  className="prefooter-contact-textarea"
                />

                <div>
                  <button type="submit" className="prefooter-contact-submit">
                    <span>{t.sendButton}</span>
                    <Send size={15} className="prefooter-send-icon" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
