"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import DottedMap from "dotted-map/without-countries";
import worldMapData from "@/data/world-map.json";

interface OfficeLocation {
  id: string;
  country: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  cardAlign: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}

const OFFICES: OfficeLocation[] = [
  {
    id: "usa",
    country: "USA",
    city: "Saint Cloud, MN",
    address: "3417 3rd St N, Saint Cloud MN 56303",
    lat: 45.5579,
    lng: -94.1632,
    cardAlign: "top-right",
  },
  {
    id: "chile",
    country: "Chile",
    city: "Santiago",
    address: "860, Santiago, Región Metropolitana de Santiago, Chile",
    lat: -33.4489,
    lng: -70.6693,
    cardAlign: "top-left",
  },
  {
    id: "reunion",
    country: "Réunion",
    city: "Saint-André",
    address: "670, chemin Lagourgue, 97440 Saint-Andre, Réunion island",
    lat: -20.9633,
    lng: 55.6506,
    cardAlign: "bottom-right",
  },
  {
    id: "india",
    country: "India",
    city: "Coimbatore, Tamil Nadu",
    address:
      "82, KRM Residency, Sarcarsamakulam, Kovilpalayam, Coimbatore, Tamil Nadu - 641107",
    lat: 11.0168,
    lng: 76.9558,
    cardAlign: "top-right",
  },
];

function CountryFlag({ id }: { id: string }) {
  switch (id) {
    case "india":
      return (
        <svg viewBox="0 0 28 20" className="global-map-flag-svg" aria-hidden="true">
          <rect width="28" height="6.67" fill="#FF9933" />
          <rect y="6.67" width="28" height="6.67" fill="#FFFFFF" />
          <rect y="13.33" width="28" height="6.67" fill="#138808" />
          <circle cx="14" cy="10" r="2.2" fill="none" stroke="#000080" strokeWidth="0.9" />
        </svg>
      );
    case "chile":
      return (
        <svg viewBox="0 0 28 20" className="global-map-flag-svg" aria-hidden="true">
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
        <svg viewBox="0 0 28 20" className="global-map-flag-svg" aria-hidden="true">
          <rect width="9.33" height="20" fill="#002395" />
          <rect x="9.33" width="9.34" height="20" fill="#FFFFFF" />
          <rect x="18.67" width="9.33" height="20" fill="#ED2939" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 20" className="global-map-flag-svg" aria-hidden="true">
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

export function GlobalOfficesMap({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isDark = variant === "dark";

  const { svgMap, pins } = useMemo(() => {
    const map = new DottedMap({
      map: worldMapData as ConstructorParameters<typeof DottedMap>[0]["map"],
    });

    const computedPins = OFFICES.map((office) => {
      const pt = map.getPin({ lat: office.lat, lng: office.lng });
      return {
        ...office,
        pinX: pt ? (pt.x / worldMapData.width) * 100 : 50,
        pinY: pt ? (pt.y / worldMapData.height) * 100 : 50,
      };
    });

    const svg = map.getSVG({
      radius: 0.24,
      color: isDark ? "rgba(255, 255, 255, 0.28)" : "#5D6E85",
      shape: "circle",
      backgroundColor: "transparent",
    });

    return { svgMap: svg, pins: computedPins };
  }, [isDark]);

  return (
    <section
      aria-label="Roacs Global Offices Map"
      className={`global-map-section ${isDark ? "global-map-section--dark" : ""}`}
    >
      <div className="global-map-container">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="global-map-header"
        >
          <span className="global-map-eyebrow">Global Presence</span>
          <h2 className="global-map-heading">Where to Find Us</h2>
          <p className="global-map-sub">
            Engineering &amp; client delivery hubs across four time zones.
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="global-map-stage"
        >
          {/* Geographically Accurate Dotted World Map (dotted-map) */}
          <div
            className="global-map-svg"
            role="img"
            aria-label="Dotted world map highlighting Roacs Corporation offices in USA, Chile, Réunion, and India"
            dangerouslySetInnerHTML={{ __html: svgMap }}
          />

          {/* Desktop Floating Pin + Card Markers */}
          <div className="global-map-pins-layer">
            {pins.map((office) => {
              const isActive = activeId === office.id;
              return (
                <div
                  key={office.id}
                  className={`global-map-marker global-map-marker--${office.cardAlign} ${
                    isActive ? "is-active" : ""
                  }`}
                  style={{
                    left: `${office.pinX}%`,
                    top: `${office.pinY}%`,
                  }}
                  onMouseEnter={() => setActiveId(office.id)}
                  onMouseLeave={() => setActiveId(null)}
                >
                  <span className="global-map-pin" aria-hidden="true">
                    <span className="global-map-pin-pulse" />
                  </span>

                  <div className="global-map-card">
                    <div className="global-map-card-top">
                      <CountryFlag id={office.id} />
                      <span className="global-map-country">{office.country}</span>
                    </div>
                    <div className="global-map-city">{office.city}</div>
                    <p className="global-map-address">{office.address}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Mobile Card Grid (clean fallback below map on smaller viewports) */}
        <div className="global-map-mobile-grid">
          {OFFICES.map((office) => (
            <div key={office.id} className="global-map-mobile-card">
              <div className="global-map-card-top">
                <CountryFlag id={office.id} />
                <span className="global-map-country">{office.country}</span>
              </div>
              <div className="global-map-city">{office.city}</div>
              <p className="global-map-address">{office.address}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
