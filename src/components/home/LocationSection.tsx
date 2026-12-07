"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

interface OfficeLocation {
  id: string;
  title: string;
  address: string;
  image: string;
  alt: string;
}

const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "usa",
    title: "Saint Cloud - USA",
    address: "3417 3rd St N, Saint Cloud, MN 56303",
    image: "/images/locations/usa-skyline.png",
    alt: "Saint Cloud, USA architectural skyline",
  },
  {
    id: "chile",
    title: "Santiago - Chile",
    address: "860, Santiago, Región Metropolitana de Santiago",
    image: "/images/locations/chile-skyline.png",
    alt: "Santiago, Chile architectural skyline",
  },
  {
    id: "reunion",
    title: "Saint-André - Réunion",
    address: "670, chemin Lagourgue, 97440 Saint-Andre",
    image: "/images/locations/reunion-skyline.png",
    alt: "Saint-André, Réunion architectural skyline",
  },
  {
    id: "india",
    title: "Coimbatore - India",
    address: "82, KRM Residency, Kovilpalayam, Tamil Nadu - 641107",
    image: "/images/locations/india-skyline.png",
    alt: "Coimbatore, India architectural skyline",
  },
];

export function LocationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Our Global Offices"
      style={{
        position: "relative",
        backgroundColor: "#060B14",
        color: "#FFFFFF",
        padding: "clamp(4.5rem, 8vw, 7rem) clamp(1.25rem, 3vw, 2.75rem)",
        overflow: "hidden",
      }}
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 75% 55% at 50% 45%, rgba(30, 58, 138, 0.16) 0%, transparent 72%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "clamp(2rem, 3.5vw, 3rem)",
            alignItems: "start",
          }}
        >
          {OFFICE_LOCATIONS.map((office, index) => (
            <motion.div
              key={office.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.12,
                ease: EASE,
              }}
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.92 }
                }
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.12 + 0.08,
                  ease: EASE,
                }}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "230px",
                  height: "110px",
                  marginBottom: "1.5rem",
                }}
              >
                <Image
                  src={office.image}
                  alt={office.alt}
                  fill
                  sizes="230px"
                  style={{
                    objectFit: "contain",
                    objectPosition: "bottom center",
                  }}
                />
              </motion.div>

              <h3
                style={{
                  fontFamily: 'var(--font-sans), "Inter", system-ui, sans-serif',
                  fontSize: "clamp(1.1rem, 1.45vw, 1.3rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: "#FFFFFF",
                }}
              >
                {office.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
