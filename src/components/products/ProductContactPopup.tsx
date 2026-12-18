"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send, X } from "lucide-react";
import { useLanguage, type Locale } from "@/lib/i18n";
import { getContactHoneypot, submitContactForm } from "@/lib/contact-form";
import { trackGenerateLead } from "@/components/common/GoogleAnalytics";
import { ContactHoneypot } from "@/components/common/ContactHoneypot";

interface ProductContactPopupProps {
  productName: string;
}

const POPUP_COPY: Record<
  Locale,
  {
    eyebrow: string;
    titlePrefix: string;
    subtitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    workEmail: string;
    workEmailPlaceholder: string;
    company: string;
    companyPlaceholder: string;
    message: string;
    messagePlaceholder: (name: string) => string;
    submit: string;
    successTitle: string;
    successDesc: (name: string) => string;
    closeAria: string;
  }
> = {
  en: {
    eyebrow: "Product Inquiry",
    titlePrefix: "Get Started with",
    subtitle:
      "Share your details and our team will schedule a tailored walkthrough.",
    fullName: "Full Name",
    fullNamePlaceholder: "John Doe",
    workEmail: "Work Email",
    workEmailPlaceholder: "john@company.com",
    company: "Company",
    companyPlaceholder: "Your organization",
    message: "How can we help?",
    messagePlaceholder: (name) => `Tell us about your ${name} requirements...`,
    submit: "SEND MESSAGE",
    successTitle: "Request Received",
    successDesc: (name) =>
      `Our ${name} specialists will contact you shortly.`,
    closeAria: "Close contact form",
  },
  fr: {
    eyebrow: "Demande Produit",
    titlePrefix: "Démarrer avec",
    subtitle:
      "Partagez vos coordonnées et notre équipe planifiera une démonstration personnalisée.",
    fullName: "Nom complet",
    fullNamePlaceholder: "Jean Dupont",
    workEmail: "E-mail professionnel",
    workEmailPlaceholder: "jean@entreprise.com",
    company: "Entreprise",
    companyPlaceholder: "Votre organisation",
    message: "Comment pouvons-nous vous aider ?",
    messagePlaceholder: (name) => `Décrivez vos besoins pour ${name}...`,
    submit: "ENVOYER LE MESSAGE",
    successTitle: "Demande reçue",
    successDesc: (name) =>
      `Nos spécialistes ${name} vous contacteront sous peu.`,
    closeAria: "Fermer le formulaire",
  },
  es: {
    eyebrow: "Consulta de Producto",
    titlePrefix: "Comienza con",
    subtitle:
      "Comparte tus datos y nuestro equipo programará una demostración personalizada.",
    fullName: "Nombre completo",
    fullNamePlaceholder: "Juan Pérez",
    workEmail: "Correo corporativo",
    workEmailPlaceholder: "juan@empresa.com",
    company: "Empresa",
    companyPlaceholder: "Tu organización",
    message: "¿Cómo podemos ayudarte?",
    messagePlaceholder: (name) =>
      `Cuéntanos sobre tus requisitos de ${name}...`,
    submit: "ENVIAR MENSAJE",
    successTitle: "Solicitud recibida",
    successDesc: (name) =>
      `Nuestros especialistas de ${name} se pondrán en contacto pronto.`,
    closeAria: "Cerrar formulario",
  },
  ar: {
    eyebrow: "استفسار عن المنتج",
    titlePrefix: "ابدأ مع",
    subtitle:
      "شاركنا بياناتك وسيقوم فريقنا بجدولة عرض توضيحي مخصص لك.",
    fullName: "الاسم الكامل",
    fullNamePlaceholder: "الاسم الكامل",
    workEmail: "البريد الإلكتروني للعمل",
    workEmailPlaceholder: "name@company.com",
    company: "الشركة",
    companyPlaceholder: "اسم المؤسسة",
    message: "كيف يمكننا مساعدتك؟",
    messagePlaceholder: (name) => `أخبرنا عن متطلباتك لـ ${name}...`,
    submit: "إرسال الرسالة",
    successTitle: "تم استلام الطلب",
    successDesc: (name) => `سيتواصل معك متخصصو ${name} قريباً.`,
    closeAria: "إغلاق نموذج الاتصال",
  },
};

export function ProductContactPopup({ productName }: ProductContactPopupProps) {
  const { locale } = useLanguage();
  const copy = POPUP_COPY[locale] || POPUP_COPY.en;
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const isSubmittingRef = useRef(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  // Hide scrollbar on product detail pages
  useEffect(() => {
    document.documentElement.classList.add("pd-no-scrollbar");
    document.body.classList.add("pd-no-scrollbar");
    return () => {
      document.documentElement.classList.remove("pd-no-scrollbar");
      document.body.classList.remove("pd-no-scrollbar");
    };
  }, []);

  // Show popup 2 seconds after entering a product page
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSending(true);
    try {
      await submitContactForm({
        ...form,
        subject: productName,
        source: "product-inquiry",
        website: getContactHoneypot(e.currentTarget),
      });
      trackGenerateLead("product-inquiry");
      setSubmitted(true);
      window.setTimeout(() => {
        setIsOpen(false);
      }, 1800);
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
          className="pd-popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pd-popup-title"
        >
          <motion.div
            className="pd-popup-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: {
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              },
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              transition: {
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="pd-popup-close"
              onClick={() => setIsOpen(false)}
              aria-label={copy.closeAria}
            >
              <X size={18} />
            </button>

            {submitted ? (
              <div className="pd-popup-success">
                <CheckCircle2 size={40} className="pd-popup-success-icon" />
                <h3>{copy.successTitle}</h3>
                <p>{copy.successDesc(productName)}</p>
              </div>
            ) : (
              <div className="pd-popup-horizontal">
                <div className="pd-popup-header">
                  <span className="pd-popup-eyebrow">{copy.eyebrow}</span>
                  <h3 id="pd-popup-title" className="pd-popup-title">
                    {copy.titlePrefix} {productName}
                  </h3>
                  <p className="pd-popup-subtitle">{copy.subtitle}</p>
                </div>

                <form className="pd-popup-form" onSubmit={handleSubmit}>
                  <ContactHoneypot />
                  {error && <p role="alert">{error}</p>}
                  <div className="pd-popup-row">
                    <div className="pd-popup-field">
                      <label htmlFor="pd-name">{copy.fullName}</label>
                      <input
                        id="pd-name"
                        type="text"
                        required
                        placeholder={copy.fullNamePlaceholder}
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                      />
                    </div>
                    <div className="pd-popup-field">
                      <label htmlFor="pd-email">{copy.workEmail}</label>
                      <input
                        id="pd-email"
                        type="email"
                        required
                        placeholder={copy.workEmailPlaceholder}
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="pd-popup-field">
                    <label htmlFor="pd-company">{copy.company}</label>
                    <input
                      id="pd-company"
                      type="text"
                      placeholder={copy.companyPlaceholder}
                      value={form.company}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, company: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pd-popup-field">
                    <label htmlFor="pd-message">{copy.message}</label>
                    <textarea
                      id="pd-message"
                      rows={2}
                      required
                      placeholder={copy.messagePlaceholder(productName)}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                    />
                  </div>

                  <button type="submit" className="pd-popup-submit" disabled={isSending}>
                    <span>{isSending ? "Sending..." : copy.submit}</span>
                    <Send size={14} />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
