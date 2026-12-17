"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { SITE_MISC_TRANSLATIONS } from "@/lib/translations/siteMisc";

interface EditorialLocation {
  id: string;
  city: string;
  country: string;
  address: string;
  image: string;
}

const LOCATIONS: EditorialLocation[] = [
  {
    id: "usa",
    city: "SAINT CLOUD",
    country: "USA",
    address: "3417 3rd St N, Saint Cloud, MN 56303",
    image: "/images/contact/office-usa.jpg",
  },
  {
    id: "chile",
    city: "SANTIAGO",
    country: "CHILE",
    address: "860, Santiago, Región Metropolitana de Santiago",
    image: "/images/contact/office-chile.jpg",
  },
  {
    id: "reunion",
    city: "SAINT-ANDRÉ",
    country: "RÉUNION",
    address: "670, chemin Lagourgue, 97440 Saint-Andre",
    image: "/images/contact/office-reunion.jpg",
  },
  {
    id: "india",
    city: "COIMBATORE",
    country: "INDIA",
    address: "82, KRM Residency, Kovilpalayam, Tamil Nadu - 641107",
    image: "/images/contact/office-india.jpg",
  },
];

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function OurLocationsEditorial() {
  const { locale } = useLanguage();
  const cl = SITE_MISC_TRANSLATIONS[locale].contactLocations;
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="our-locations"
      aria-label={cl.ourLocationsTitle}
      className="locations-ed-section"
    >
      <div className="locations-ed-container">
        <motion.h2
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.9, ease: AOS_EASE }}
          className="locations-ed-heading"
        >
          {cl.ourLocationsTitle}
        </motion.h2>

        <div className="locations-ed-list">
          {LOCATIONS.map((loc, idx) => {
            const isHovered = hoveredId === loc.id;

            return (
              <motion.div
                key={loc.id}
                initial={
                  shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{
                  duration: 0.9,
                  delay: idx * 0.08,
                  ease: AOS_EASE,
                }}
                className={`locations-ed-row ${isHovered ? "is-hovered" : ""}`}
                onMouseEnter={() => setHoveredId(loc.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(loc.id)}
                onBlur={() => setHoveredId(null)}
                tabIndex={0}
              >
                {/* Centered Grayscale Landmark Photo Behind Text on Hover */}
                <div className="locations-ed-media" aria-hidden="true">
                  <Image
                    src={loc.image}
                    alt={`${loc.city}, ${loc.country}`}
                    fill
                    quality={90}
                    sizes="340px"
                    className="locations-ed-img"
                  />
                </div>

                {/* City + Superscript Country Label */}
                <div className="locations-ed-text-wrap">
                  <span className="locations-ed-city">
                    {cl.countries[loc.id]?.city ?? loc.city}
                  </span>
                  <span className="locations-ed-country">
                    {cl.countries[loc.id]?.country ?? loc.country}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
