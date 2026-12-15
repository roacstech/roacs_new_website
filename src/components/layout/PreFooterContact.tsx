"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";

export function PreFooterContact() {
  const pathname = usePathname();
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
        ? `Project Inquiry from ${trimmedName} (${formData.company.trim()})`
        : `Project Inquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\n` +
        `Company: ${formData.company}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone}\n\n` +
        `Message:\n${formData.message}`
    );

    window.location.href = `mailto:info@roacs.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      aria-label="Contact Us"
      className="prefooter-contact-section"
    >
      {/* Subtle Architectural Theme Watermark / Glow */}
      <div className="prefooter-contact-glow" aria-hidden="true" />
      <div className="prefooter-contact-grid-bg" aria-hidden="true" />

      <div className="prefooter-contact-container">
        <div className="prefooter-contact-layout">
          {/* Left Info Column */}
          <div className="prefooter-contact-info">
            <h2 className="prefooter-contact-title">Contact us</h2>
            <p className="prefooter-contact-subtitle">
              Got an interesting project?
            </p>
            <p className="prefooter-contact-copy">
              We can help you with it! Just write us at{" "}
              <a
                href="mailto:info@roacs.com"
                className="prefooter-contact-email"
              >
                info@roacs.com
              </a>
            </p>
          </div>

          {/* Right Form Column */}
          <div className="prefooter-contact-form-wrap">
            {submitted ? (
              <div className="prefooter-contact-success">
                <CheckCircle2 size={28} color="#A81010" />
                <div>
                  <h3>Message ready in your email client</h3>
                  <p>
                    Thank you for reaching out. Our engineering team will get
                    back to you shortly.
                  </p>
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
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="prefooter-contact-form">
                <div className="prefooter-contact-fields">
                  <input
                    type="text"
                    required
                    placeholder="Name"
                    aria-label="Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="prefooter-contact-input"
                  />
                  <input
                    type="text"
                    placeholder="Company (Optional)"
                    aria-label="Company (Optional)"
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
                    placeholder="Email"
                    aria-label="Email"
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
                    placeholder="Phone Number (Optional)"
                    aria-label="Phone Number (Optional)"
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
                  placeholder="Message"
                  aria-label="Message"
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
                    <span>Send Message</span>
                    <Send size={15} />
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
