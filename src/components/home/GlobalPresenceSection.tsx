"use client";

import React, { useMemo, useRef, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

const OFFICE_COUNTRY_IDS = new Set([
  "840", // USA
  "356", // India
  "404", // Kenya
  "152", // Chile
  "862", // Venezuela
  "140", // Central African Republic
  "036", // Australia
]);

const OFFICE_ORDER: Record<string, number> = {
  "840": 0, // USA
  "356": 1, // India
  "404": 2, // Kenya
  "152": 3, // Chile
  "862": 4, // Venezuela
  "140": 5, // Central African Republic
  "036": 6, // Australia
};

const OFFICE_MARKERS = [
  {
    id: "reunion" as const,
    coords: [55.6506, -20.9633] as [number, number],
    isHQ: false,
    delay: 0.95,
  },
  {
    id: "indiaHq" as const,
    coords: [76.9558, 11.0168] as [number, number],
    isHQ: true,
    delay: 1.35,
  },
];

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 560;
const BASE_COLOR = "#EBE8E3";
const ACTIVE_RED = "#A81010";
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function GlobalPresenceSection() {
  const mapRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const { locale, isRTL } = useLanguage();
  const t = UI_TRANSLATIONS[locale].globalPresence;

  // Trigger sequential one-by-one fill only once the map is centered in viewport
  const isMapCentered = useInView(mapRef, { once: true, amount: 0.72 });

  const { countryPaths, projectedMarkers } = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name: string }>;
    }>;

    const geojson = feature(topology, topology.objects.countries);
    const filteredFeatures = geojson.features.filter(
      (f) => String(f.id) !== "010"
    );

    const projection = geoNaturalEarth1().fitSize(
      [MAP_WIDTH, MAP_HEIGHT],
      {
        type: "FeatureCollection",
        features: filteredFeatures,
      }
    );

    const pathGen = geoPath(projection);

    const paths = filteredFeatures.map((f, idx) => {
      const rawId = f.id != null ? String(f.id) : `region-${idx}`;
      return {
        key: `${rawId}-${idx}`,
        id: rawId,
        name: f.properties?.name ?? "",
        d: pathGen(f) ?? "",
        isOffice: OFFICE_COUNTRY_IDS.has(rawId),
        order: OFFICE_ORDER[rawId] ?? 0,
      };
    });

    const markers = OFFICE_MARKERS.map((m) => {
      const projected = projection(m.coords);
      return {
        ...m,
        x: projected ? projected[0] : 0,
        y: projected ? projected[1] : 0,
      };
    });

    return { countryPaths: paths, projectedMarkers: markers };
  }, []);

  return (
    <section
      id="global-presence"
      aria-label={t.eyebrow}
      style={{
        backgroundColor: "#FFFFFF",
        color: "#101D35",
        padding: "clamp(4.5rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)",
        borderTop: "1px solid rgba(16, 29, 53, 0.08)",
      }}
    >
      <div style={{ maxWidth: "1360px", margin: "0 auto" }}>
        {/* Header Row */}
        <div
          className="global-presence-header"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)",
            gap: "clamp(2rem, 5vw, 4.5rem)",
            alignItems: "end",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          <style>{`
            @media (max-width: 900px) {
              .global-presence-header {
                grid-template-columns: 1fr !important;
                gap: 1.5rem !important;
              }
            }
          `}</style>

          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.9, ease: REVEAL_EASE }}
          >
            <span
              style={{
                display: "block",
                fontFamily: 'var(--font-bona-nova), Georgia, serif',
                fontStyle: isRTL ? "normal" : "italic",
                fontWeight: 400,
                fontSize: "1.15rem",
                lineHeight: 1.4,
                color: "#525252",
                marginBottom: "0.85rem",
              }}
            >
              {t.eyebrow}
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-bona-nova), Georgia, serif',
                fontSize: "clamp(2.15rem, 3.6vw, 3.35rem)",
                fontWeight: 400,
                lineHeight: isRTL ? 1.25 : 1.08,
                letterSpacing: isRTL ? "0" : "0.015em",
                textTransform: isRTL ? "none" : "uppercase",
                color: "#101D35",
                margin: 0,
              }}
            >
              {t.headingLine1}
              <br />
              {t.headingLine2}
            </h2>
          </motion.div>

          <motion.p
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: REVEAL_EASE }}
            style={{
              margin: 0,
              fontSize: "clamp(1.08rem, 1.35vw, 1.28rem)",
              lineHeight: 1.65,
              color: "#52525B",
              maxWidth: "46ch",
            }}
          >
            {t.description}
          </motion.p>
        </div>

        {/* Vector World Map */}
        <div ref={mapRef} style={{ position: "relative", width: "100%" }}>
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            role="img"
            aria-label={t.mapAriaLabel}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          >
            <g>
              {countryPaths.map((country) =>
                country.isOffice ? (
                  <motion.path
                    key={country.key}
                    d={country.d}
                    initial={{ fill: shouldReduceMotion ? ACTIVE_RED : BASE_COLOR }}
                    animate={{
                      fill:
                        shouldReduceMotion || isMapCentered
                          ? ACTIVE_RED
                          : BASE_COLOR,
                    }}
                    transition={{
                      duration: 0.55,
                      delay: shouldReduceMotion ? 0 : 0.15 + country.order * 0.4,
                      ease: REVEAL_EASE,
                    }}
                    stroke="#FFFFFF"
                    strokeWidth={0.85}
                    strokeLinejoin="round"
                    style={{ cursor: "pointer" }}
                    onMouseEnter={() => setHoveredCountry(country.id)}
                    onMouseLeave={() => setHoveredCountry(null)}
                  >
                    <title>
                      {t.offices[country.id]
                        ? `${t.offices[country.id].name} — ${t.offices[country.id].city}`
                        : country.name}
                    </title>
                  </motion.path>
                ) : (
                  <path
                    key={country.key}
                    d={country.d}
                    fill={BASE_COLOR}
                    stroke="#FFFFFF"
                    strokeWidth={0.75}
                    strokeLinejoin="round"
                  />
                )
              )}
            </g>

            {/* Island Office & Smaller India Headquarters Dots */}
            {projectedMarkers.map((marker) => (
              <motion.g
                key={marker.id}
                initial={{
                  scale: shouldReduceMotion ? 1 : 0,
                  opacity: shouldReduceMotion ? 1 : 0,
                }}
                animate={{
                  scale: shouldReduceMotion || isMapCentered ? 1 : 0,
                  opacity: shouldReduceMotion || isMapCentered ? 1 : 0,
                }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : marker.delay,
                  ease: REVEAL_EASE,
                }}
                style={{
                  transformOrigin: `${marker.x}px ${marker.y}px`,
                }}
              >
                <circle
                  cx={marker.x}
                  cy={marker.y}
                  r={marker.isHQ ? 3.8 : 4.5}
                  fill={marker.isHQ ? "#101D35" : ACTIVE_RED}
                  stroke="#FFFFFF"
                  strokeWidth={1.25}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() =>
                    setHoveredCountry(marker.isHQ ? "356" : "reunion")
                  }
                  onMouseLeave={() => setHoveredCountry(null)}
                >
                  <title>{t.markerLabels[marker.id]}</title>
                </circle>
              </motion.g>
            ))}
          </svg>

          {/* Hover Readout */}
          {hoveredCountry && t.offices[hoveredCountry] && (
            <div
              style={{
                position: "absolute",
                top: "1rem",
                insetInlineEnd: "1rem",
                backgroundColor: "#101D35",
                color: "#FFFFFF",
                padding: "0.55rem 0.9rem",
                fontSize: "0.82rem",
                fontWeight: 500,
                letterSpacing: isRTL ? "0" : "0.02em",
                pointerEvents: "none",
                boxShadow: "0 10px 25px rgba(16, 29, 53, 0.18)",
              }}
            >
              <span style={{ color: "#FCA5A5", fontWeight: 700 }}>
                {t.offices[hoveredCountry].name}
              </span>{" "}
              · {t.offices[hoveredCountry].city}
            </div>
          )}
        </div>

        {/* Bottom Legend */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem 2rem",
            marginTop: "2rem",
            paddingTop: "1.25rem",
            borderTop: "1px solid rgba(16, 29, 53, 0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span
              aria-hidden="true"
              style={{
                width: "10px",
                height: "10px",
                borderRadius: 0,
                backgroundColor: ACTIVE_RED,
                display: "inline-block",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 500,
                letterSpacing: isRTL ? "0" : "0.1em",
                textTransform: isRTL ? "none" : "uppercase",
                color: "#52525B",
              }}
            >
              {t.legendText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
