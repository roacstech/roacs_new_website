"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { SITE_MISC_TRANSLATIONS } from "@/lib/translations/siteMisc";

interface PresenceOffice {
  id: string;
  country: string;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  image: string;
  darkCard?: boolean;
}

const PRESENCE_OFFICES: PresenceOffice[] = [
  {
    id: "india",
    country: "India",
    address:
      "82, KRM Residency, Sarcarsamakulam, Kovilpalayam, Coimbatore, Tamil Nadu - 641107.",
    phone: "(+91) 93632 82216",
    phoneHref: "tel:+919363282216",
    email: "info@roacs.com",
    image: "/images/contact/office-india.jpg",
  },
  {
    id: "chile",
    country: "Chile",
    address: "860, Santiago, Región Metropolitana de Santiago, Chile.",
    phone: "(+1) 320-316-2929",
    phoneHref: "tel:+13203162929",
    email: "info@roacs.com",
    image: "/images/contact/office-chile.jpg",
    darkCard: true,
  },
  {
    id: "reunion",
    country: "Réunion",
    address: "670, chemin Lagourgue, 97440 Saint-Andre, Réunion island.",
    phone: "(+1) 320-316-2929",
    phoneHref: "tel:+13203162929",
    email: "info@roacs.com",
    image: "/images/contact/office-reunion.jpg",
  },
  {
    id: "usa",
    country: "United States",
    address: "3417 3rd St N, Saint Cloud, MN 56303, United States.",
    phone: "(+1) 320-316-2929",
    phoneHref: "tel:+13203162929",
    email: "info@roacs.com",
    image: "/images/contact/office-usa.jpg",
  },
];

function CountryFlag({ id }: { id: string }) {
  switch (id) {
    case "india":
      return (
        <svg viewBox="0 0 28 20" className="presence-flag-svg" aria-hidden="true">
          <rect width="28" height="6.67" fill="#FF9933" />
          <rect y="6.67" width="28" height="6.67" fill="#FFFFFF" />
          <rect y="13.33" width="28" height="6.67" fill="#138808" />
          <circle cx="14" cy="10" r="2.2" fill="none" stroke="#000080" strokeWidth="0.9" />
        </svg>
      );
    case "chile":
      return (
        <svg viewBox="0 0 28 20" className="presence-flag-svg" aria-hidden="true">
          <rect width="28" height="10" fill="#FFFFFF" />
          <rect y="10" width="28" height="10" fill="#D52B1E" />
          <rect width="11" height="10" fill="#0039A6" />
          <polygon
            points="5.5,2.4 6.3,4.8 8.8,4.8 6.8,6.2 7.5,8.6 5.5,7.2 3.5,8.6 4.2,6.2 2.2,4.8 4.7,4.8"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "reunion":
      return (
        <svg viewBox="0 0 28 20" className="presence-flag-svg" aria-hidden="true">
          <rect width="9.33" height="20" fill="#002395" />
          <rect x="9.33" width="9.34" height="20" fill="#FFFFFF" />
          <rect x="18.67" width="9.33" height="20" fill="#ED2939" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 20" className="presence-flag-svg" aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <rect y="0" width="28" height="2.85" fill="#B22234" />
          <rect y="5.7" width="28" height="2.85" fill="#B22234" />
          <rect y="11.4" width="28" height="2.85" fill="#B22234" />
          <rect y="17.15" width="28" height="2.85" fill="#B22234" />
          <rect width="13" height="11.4" fill="#3C3B6E" />
        </svg>
      );
  }
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function GlobalPresenceCards() {
  const { locale } = useLanguage();
  const cl = SITE_MISC_TRANSLATIONS[locale].contactLocations;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label={cl.globalPresenceTitle}
      className="presence-section"
    >
      <div className="presence-container">
        <motion.h2
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="presence-heading"
        >
          {cl.globalPresenceTitle}
        </motion.h2>

        <div className="presence-grid">
          {PRESENCE_OFFICES.map((office, idx) => (
            <motion.article
              key={office.id}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
              className={`presence-card ${office.darkCard ? "presence-card--dark" : ""}`}
            >
              {/* Right-side Landmark Background + Gradient Fade */}
              <div className="presence-card-bg" aria-hidden="true">
                <Image
                  src={office.image}
                  alt={`Roacs ${office.country} office landmark`}
                  fill
                  quality={90}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 320px"
                  className="presence-card-bg-img"
                />
                <div className="presence-card-fade" />
              </div>

              {/* Top: Flag + Country + Address */}
              <div className="presence-card-top">
                <div className="presence-card-title-row">
                  <CountryFlag id={office.id} />
                  <h3 className="presence-card-country">
                    {cl.countries[office.id]?.country ?? office.country}
                  </h3>
                </div>
                <p className="presence-card-address">{office.address}</p>
              </div>

              {/* Bottom: Phone + Email */}
              <div className="presence-card-bottom">
                <a href={office.phoneHref} className="presence-card-contact-link">
                  <Phone size={15} strokeWidth={1.8} />
                  <span>{office.phone}</span>
                </a>
                <a href={`mailto:${office.email}`} className="presence-card-contact-link">
                  <Mail size={15} strokeWidth={1.8} />
                  <span>{office.email}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
