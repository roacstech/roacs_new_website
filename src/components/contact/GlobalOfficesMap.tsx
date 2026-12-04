"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface OfficeLocation {
  id: string;
  country: string;
  city: string;
  address: string;
  flag: string;
  /** Pin position on 1000x500 map (%) */
  pinX: number;
  pinY: number;
  /** Card anchor offset relative to pin */
  cardAlign: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}

const OFFICES: OfficeLocation[] = [
  {
    id: "usa",
    country: "USA",
    city: "Saint Cloud, MN",
    address: "3417 3rd St N, Saint Cloud MN 56303",
    flag: "🇺🇸",
    pinX: 22.5,
    pinY: 31.5,
    cardAlign: "top-right",
  },
  {
    id: "chile",
    country: "Chile",
    city: "Santiago",
    address: "860, Santiago, Región Metropolitana de Santiago, Chile",
    flag: "🇨🇱",
    pinX: 29.2,
    pinY: 74.5,
    cardAlign: "top-right",
  },
  {
    id: "reunion",
    country: "Réunion",
    city: "Saint-André",
    address: "670, chemin Lagourgue, 97440 Saint-Andre, Réunion island",
    flag: "🇷🇪",
    pinX: 60.5,
    pinY: 67.5,
    cardAlign: "bottom-left",
  },
  {
    id: "india",
    country: "India",
    city: "Coimbatore, Tamil Nadu",
    address: "82, KRM Residency, Kovilpalayam, Coimbatore - 641107",
    flag: "🇮🇳",
    pinX: 68.5,
    pinY: 49.5,
    cardAlign: "top-right",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function GlobalOfficesMap() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Roacs Global Offices Map"
      className="global-map-section"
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
          {/* Dotted Vector World Map */}
          <svg
            viewBox="0 0 1000 500"
            className="global-map-svg"
            role="img"
            aria-label="Dotted world map highlighting Roacs Corporation offices in USA, Chile, Réunion, and India"
          >
            <defs>
              <pattern
                id="roacs-world-dots"
                width="7.5"
                height="7.5"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="3.75" cy="3.75" r="1.8" fill="#8C9DB2" />
              </pattern>
            </defs>

            <g fill="url(#roacs-world-dots)">
              {/* North America */}
              <path d="M95,112 L130,90 L185,78 L245,76 L288,92 L315,116 L296,138 L312,155 L286,174 L268,205 L245,216 L228,236 L208,248 L196,266 L186,256 L174,234 L152,216 L138,195 L118,176 L102,150 L85,134 Z" />
              {/* Greenland */}
              <path d="M312,42 L365,35 L395,55 L382,88 L345,98 L318,78 Z" />
              {/* Central America & Caribbean */}
              <path d="M198,266 L222,272 L242,292 L255,305 L246,315 L226,296 L205,280 Z" />
              <path d="M244,256 L276,262 L284,270 L252,268 Z" />
              {/* South America */}
              <path d="M254,312 L292,308 L328,324 L358,348 L366,378 L346,412 L322,442 L302,468 L286,474 L278,446 L272,412 L266,376 L252,344 Z" />
              {/* Europe */}
              <path d="M442,102 L485,84 L538,82 L568,98 L560,126 L532,146 L504,156 L478,164 L454,158 L440,136 Z" />
              {/* UK & Ireland */}
              <path d="M428,112 L442,110 L444,132 L426,134 Z" />
              {/* Africa */}
              <path d="M446,184 L495,176 L544,186 L574,218 L586,252 L568,286 L558,324 L538,366 L512,382 L490,362 L478,322 L462,282 L438,246 L432,212 Z" />
              {/* Madagascar & Reunion region */}
              <path d="M582,318 L596,314 L594,352 L578,354 Z" />
              {/* Asia & Middle East */}
              <path d="M558,104 L615,84 L685,78 L758,86 L822,104 L856,126 L844,154 L812,174 L794,205 L765,232 L735,244 L710,262 L688,282 L670,256 L646,238 L616,244 L588,224 L568,194 L554,162 L548,130 Z" />
              {/* Japan */}
              <path d="M846,162 L862,154 L866,184 L848,194 Z" />
              {/* Southeast Asia & Indonesia */}
              <path d="M735,274 L768,274 L782,292 L746,298 Z" />
              <path d="M792,284 L828,282 L836,298 L798,302 Z" />
              {/* Australia */}
              <path d="M776,338 L828,328 L868,348 L876,386 L854,418 L814,424 L782,404 L770,370 Z" />
              {/* New Zealand */}
              <path d="M902,418 L918,412 L914,442 L898,444 Z" />
            </g>
          </svg>

          {/* Desktop Floating Pin + Card Markers */}
          <div className="global-map-pins-layer">
            {OFFICES.map((office) => {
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
                      <span className="global-map-flag" aria-hidden="true">
                        {office.flag}
                      </span>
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
                <span className="global-map-flag" aria-hidden="true">
                  {office.flag}
                </span>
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
