"use client";

import React, { useMemo, useRef, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { motion, useInView, useReducedMotion } from "framer-motion";

const OFFICE_COUNTRY_IDS = new Set(["840", "152", "356"]);

const OFFICE_ORDER: Record<string, number> = {
  "840": 0, // USA
  "152": 1, // Chile
  "356": 3, // India (HQ)
};

const OFFICE_LABELS: Record<string, { name: string; city: string }> = {
  "840": { name: "USA", city: "3417 3rd St N, Saint Cloud MN 56303." },
  "152": {
    name: "Chile",
    city: "860, Santiago, Región Metropolitana de Santiago, Chile",
  },
  reunion: {
    name: "Reunion",
    city: "670, chemin Lagourgue, 97440 Saint-Andre, Réunion island.",
  },
  "356": {
    name: "India (Headquarters)",
    city: "82, KRM Residency, Sarcarsamakulam, Kovilpalayam, Coimbatore, Tamil Nadu - 641107",
  },
};

const OFFICE_MARKERS = [
  {
    id: "reunion",
    label: "Réunion · Saint-André",
    coords: [55.6506, -20.9633] as [number, number],
    isHQ: false,
    delay: 0.95,
  },
  {
    id: "india-hq",
    label: "India · Coimbatore, Tamil Nadu (Headquarters)",
    coords: [76.9558, 11.0168] as [number, number],
    isHQ: true,
    delay: 1.35,
  },
];

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 560;
const BASE_COLOR = "#EBE8E3";
const ACTIVE_RED = "#D40F0E";
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function GlobalPresenceSection() {
  const mapRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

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
      aria-label="Global Presence"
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
                fontFamily: '"Playfair Display", Georgia, serif',
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "1.15rem",
                lineHeight: 1.4,
                color: "#525252",
                marginBottom: "0.85rem",
              }}
            >
              Global Presence
            </span>

            <h2
              style={{
                fontFamily: '"Bebas Neue", var(--font-heading), sans-serif',
                fontSize: "clamp(2.15rem, 3.6vw, 3.35rem)",
                fontWeight: 400,
                lineHeight: 1.08,
                letterSpacing: "0.015em",
                textTransform: "uppercase",
                color: "#101D35",
                margin: 0,
              }}
            >
              Across the world,
              <br />
              with one shared goal.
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
            In the countries where Roacs operates and builds partnerships, we
            help businesses make their engineering more scalable, intelligent,
            and efficient.
          </motion.p>
        </div>

        {/* Vector World Map */}
        <div ref={mapRef} style={{ position: "relative", width: "100%" }}>
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            role="img"
            aria-label="World map highlighting Roacs office locations in USA, Chile, Réunion, and India Headquarters"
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
                      {OFFICE_LABELS[country.id]
                        ? `${OFFICE_LABELS[country.id].name} — ${OFFICE_LABELS[country.id].city}`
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
                  <title>{marker.label}</title>
                </circle>
              </motion.g>
            ))}
          </svg>

          {/* Hover Readout */}
          {hoveredCountry && OFFICE_LABELS[hoveredCountry] && (
            <div
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                backgroundColor: "#101D35",
                color: "#FFFFFF",
                padding: "0.55rem 0.9rem",
                fontSize: "0.82rem",
                fontWeight: 500,
                letterSpacing: "0.02em",
                pointerEvents: "none",
                boxShadow: "0 10px 25px rgba(16, 29, 53, 0.18)",
              }}
            >
              <span style={{ color: "#ED1918", fontWeight: 700 }}>
                {OFFICE_LABELS[hoveredCountry].name}
              </span>{" "}
              · {OFFICE_LABELS[hoveredCountry].city}
            </div>
          )}
        </div>

        {/* Bottom Legend */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "2rem",
            marginTop: "2rem",
            paddingTop: "1.25rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span
              aria-hidden="true"
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "2px",
                backgroundColor: ACTIVE_RED,
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 500,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#52525B",
              }}
            >
              Our Global Offices · USA · Chile · Réunion · India
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span
              aria-hidden="true"
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#101D35",
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 500,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#52525B",
              }}
            >
              Headquarters · Coimbatore, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
