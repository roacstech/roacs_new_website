"use client";

import React, { useMemo, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";
import { MapPin, ExternalLink } from "lucide-react";

interface OfficePin {
  id: string;
  isoNumeric: string;
  country: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
}

const OFFICES: OfficePin[] = [
  {
    id: "usa",
    isoNumeric: "840",
    country: "USA",
    city: "Saint Cloud, MN",
    address: "3417 3rd St N, Saint Cloud MN 56303",
    lat: 45.5579,
    lng: -94.1632,
  },
  {
    id: "chile",
    isoNumeric: "152",
    country: "Chile",
    city: "Santiago",
    address: "860, Santiago, Región Metropolitana de Santiago, Chile",
    lat: -33.4489,
    lng: -70.6693,
  },
  {
    id: "reunion",
    isoNumeric: "",
    country: "Réunion",
    city: "Saint-André",
    address: "670, chemin Lagourgue, 97440 Saint-Andre, Réunion island",
    lat: -20.9633,
    lng: 55.6506,
  },
  {
    id: "india",
    isoNumeric: "356",
    country: "India",
    city: "Coimbatore, Tamil Nadu",
    address:
      "82, KRM Residency, Sarcarsamakulam, Kovilpalayam, Coimbatore, Tamil Nadu - 641107",
    lat: 11.0168,
    lng: 76.9558,
  },
];

const SVG_WIDTH = 1200;
const SVG_HEIGHT = 560;

export function ContactInteractiveMap() {
  const [activeOfficeId, setActiveOfficeId] = useState<string | null>(null);
  const [hoveredCountryId, setHoveredCountryId] = useState<string | null>(null);

  const { countries, projectedPins } = useMemo(() => {
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geojson = feature(topology, topology.objects.countries);

    // Exclude Antarctica (010) for a cleaner, balanced editorial framing
    const filteredFeatures = geojson.features.filter(
      (f) => String(f.id) !== "010"
    );

    const projection = geoNaturalEarth1()
      .scale(235)
      .translate([SVG_WIDTH / 2, SVG_HEIGHT / 2 + 24]);

    const pathGenerator = geoPath().projection(projection);

    const paths = filteredFeatures.map((f) => ({
      id: String(f.id ?? ""),
      name: String((f.properties as { name?: string })?.name ?? ""),
      d: pathGenerator(f) ?? "",
    }));

    const pins = OFFICES.map((office) => {
      const coords = projection([office.lng, office.lat]) ?? [0, 0];
      return {
        ...office,
        x: coords[0],
        y: coords[1],
      };
    });

    return { countries: paths, projectedPins: pins };
  }, []);

  const selectedOffice =
    projectedPins.find((p) => p.id === activeOfficeId) ?? null;

  return (
    <section
      aria-label="Global Office Locations Map"
      style={{
        width: "100%",
        backgroundColor: "#FFFFFF",
        padding: "clamp(1.25rem, 2.5vw, 2rem) 0 clamp(1.5rem, 3vw, 2.25rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(1rem, 3vw, 2rem)",
          position: "relative",
        }}
      >
        {/* Crisp SVG Vector World Map */}
        <div style={{ position: "relative", width: "100%", maxWidth: "960px", margin: "0 auto" }}>
          <svg
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
            role="img"
            aria-label="World map highlighting Roacs office locations in USA, Chile, Réunion, and India"
          >
            <g>
              {countries.map((country) => {
                const officeMatch = OFFICES.find(
                  (o) => o.isoNumeric === country.id
                );
                const isSelected =
                  officeMatch && officeMatch.id === activeOfficeId;
                const isHovered = country.id === hoveredCountryId;

                let fill = "#182235";
                if (officeMatch) {
                  fill = isSelected || isHovered ? "#1D4ED8" : "#2563EB";
                } else if (isHovered) {
                  fill = "#24324B";
                }

                return (
                  <path
                    key={country.id || country.name}
                    d={country.d}
                    fill={fill}
                    stroke="#FFFFFF"
                    strokeWidth={0.8}
                    style={{
                      transition: "fill 0.2s ease",
                      cursor: officeMatch ? "pointer" : "default",
                    }}
                    onMouseEnter={() => setHoveredCountryId(country.id)}
                    onMouseLeave={() => setHoveredCountryId(null)}
                    onClick={() => {
                      if (officeMatch) {
                        setActiveOfficeId(
                          officeMatch.id === activeOfficeId
                            ? null
                            : officeMatch.id
                        );
                      }
                    }}
                  />
                );
              })}
            </g>

            {/* Clean Teardrop Location Pin Icons + Country Name Labels */}
            <g>
              {projectedPins.map((pin) => {
                const isActive = pin.id === activeOfficeId;
                const scale = isActive ? 1.15 : 1;
                return (
                  <g
                    key={pin.id}
                    transform={`translate(${pin.x}, ${pin.y}) scale(${scale})`}
                    style={{ cursor: "pointer", transition: "transform 0.2s ease" }}
                    onClick={() =>
                      setActiveOfficeId(
                        pin.id === activeOfficeId ? null : pin.id
                      )
                    }
                  >
                    {/* Plain Country Name Text Above Pin */}
                    <text
                      x={0}
                      y={-30}
                      textAnchor="middle"
                      fill={isActive ? "#ED1918" : "#101D35"}
                      stroke="#FFFFFF"
                      strokeWidth={3}
                      paintOrder="stroke"
                      fontSize={11}
                      fontWeight={700}
                      fontFamily="var(--font-sans), sans-serif"
                      letterSpacing="0.04em"
                    >
                      {pin.country}
                    </text>

                    {/* Clean Sleek Location Pin Icon */}
                    <path
                      d="M0,-24 C-5.5,-24 -10,-19.5 -10,-14 C-10,-6.5 0,0 0,0 C0,0 10,-6.5 10,-14 C10,-19.5 5.5,-24 0,-24 Z"
                      fill="#ED1918"
                      style={{ filter: "drop-shadow(0 2px 4px rgba(16, 29, 53, 0.35))" }}
                    />
                    <circle cx={0} cy={-14} r={3.5} fill="#FFFFFF" />
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Floating Active Office Card */}
          {selectedOffice && (
            <div
              style={{
                position: "absolute",
                right: "16px",
                top: "16px",
                zIndex: 10,
                width: "280px",
                maxWidth: "calc(100% - 32px)",
                padding: "16px",
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "12px",
                boxShadow: "0 12px 32px rgba(16, 29, 53, 0.14)",
              }}
            >
              <div
                style={{
                  fontSize: "10.5px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#ED1918",
                  marginBottom: "2px",
                }}
              >
                {selectedOffice.country} Office
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#101D35",
                  marginBottom: "6px",
                }}
              >
                {selectedOffice.city}
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  fontSize: "12.5px",
                  lineHeight: 1.45,
                  color: "#475569",
                  marginBottom: "10px",
                }}
              >
                <MapPin
                  size={14}
                  color="#ED1918"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                />
                <span>{selectedOffice.address}</span>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${selectedOffice.lat},${selectedOffice.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#2563EB",
                  textDecoration: "none",
                }}
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>
          )}
        </div>

        {/* Bottom Office Selector Pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",
            marginTop: "0.75rem",
          }}
        >
          {OFFICES.map((office) => {
            const isActive = office.id === activeOfficeId;
            return (
              <button
                key={office.id}
                type="button"
                onClick={() =>
                  setActiveOfficeId(
                    office.id === activeOfficeId ? null : office.id
                  )
                }
                style={{
                  padding: "8px 16px",
                  fontSize: "13px",
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? "#FFFFFF" : "#101D35",
                  backgroundColor: isActive ? "#ED1918" : "#F3F5F7",
                  border: isActive
                    ? "1px solid #ED1918"
                    : "1px solid #E2E8F0",
                  borderRadius: "9999px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {office.country} — {office.city.split(",")[0]}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
