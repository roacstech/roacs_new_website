"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";
import { MapPin, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { CONTACT_PAGE_TRANSLATIONS } from "@/lib/translations/contactPage";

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
    address: "670, chemin Lagourgue, 97440 Saint-André, Réunion Island",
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
  const { locale, isRTL } = useLanguage();
  const t = CONTACT_PAGE_TRANSLATIONS[locale].map;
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
      aria-label={t.ariaLabel}
      style={{
        width: "100%",
        backgroundColor: "#FFFFFF",
        padding: "clamp(2rem, 4vw, 3.5rem) 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 clamp(1rem, 3vw, 2.5rem)",
          position: "relative",
        }}
      >
        {/* Crisp SVG Vector World Map */}
        <div style={{ position: "relative", width: "100%" }}>
          <svg
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
            role="img"
            aria-label={t.imgAriaLabel}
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
                  fill = isSelected || isHovered ? "#C8A27A" : "#DFC5A7";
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
                    {/* Plain Country Name Text Above Marker */}
                    <text
                      x={0}
                      y={-18}
                      textAnchor="middle"
                      fill={isActive ? "#B58E65" : "#101D35"}
                      stroke="#FFFFFF"
                      strokeWidth={3}
                      paintOrder="stroke"
                      fontSize={11}
                      fontWeight={700}
                      fontFamily="var(--font-sans), sans-serif"
                      letterSpacing={isRTL ? "0" : "0.04em"}
                    >
                      {t.countries[pin.id] ?? pin.country}
                    </text>

                    {/* Modern Radar Beacon Marker */}
                    <circle
                      cx={0}
                      cy={0}
                      r={12}
                      fill={isActive ? "rgba(200, 162, 122, 0.35)" : "rgba(16, 29, 53, 0.18)"}
                    />
                    <circle
                      cx={0}
                      cy={0}
                      r={6.5}
                      fill="#FFFFFF"
                      stroke="#101D35"
                      strokeWidth={2}
                      style={{ filter: "drop-shadow(0 2px 4px rgba(16, 29, 53, 0.25))" }}
                    />
                    <circle
                      cx={0}
                      cy={0}
                      r={3}
                      fill={isActive ? "#C8A27A" : "#101D35"}
                    />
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
                insetInlineEnd: "16px",
                top: "16px",
                zIndex: 10,
                width: "280px",
                maxWidth: "calc(100% - 32px)",
                padding: "16px",
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: 0,
                boxShadow: "0 12px 32px rgba(16, 29, 53, 0.14)",
              }}
            >
              <div
                style={{
                  fontSize: "10.5px",
                  fontWeight: 700,
                  letterSpacing: isRTL ? "0" : "0.1em",
                  textTransform: isRTL ? "none" : "uppercase",
                  color: "#A81010",
                  marginBottom: "2px",
                }}
              >
                {t.countries[selectedOffice.id] ?? selectedOffice.country} · {t.officeSuffix}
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
                  color="#A81010"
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
                  color: "#C8A27A",
                  textDecoration: "none",
                }}
              >
                <span>{t.openInMaps}</span>
                <ExternalLink size={12} />
              </a>
            </div>
          )}
        </div>

        {/* Inline Regions Legend (matches Global Presence map style) */}
        <div
          style={{
            marginTop: "1.75rem",
            paddingTop: "1.25rem",
            borderTop: "1px solid rgba(11, 21, 40, 0.08)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.5rem 0.65rem",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: isRTL ? "0" : "0.1em",
            textTransform: isRTL ? "none" : "uppercase",
            color: "#52525B",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: "10px",
              height: "10px",
              backgroundColor: "#A81010",
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <span>REGIONS WE SERVE</span>
          {[
            { label: "USA", href: "/software-development-company-usa" },
            { label: "UAE", href: "/software-development-company-uae" },
            { label: "Singapore", href: "/software-development-company-singapore" },
            { label: "Canada", href: "/software-development-company-canada" },
            { label: "South Africa", href: "/software-development-company-south-africa" },
            { label: "Chile", href: "/software-development-company-chile" },
            { label: "Mexico", href: "/software-development-company-mexico" },
            { label: "Kenya", href: "/software-development-company-kenya" },
            { label: "Malaysia", href: "/software-development-company-malaysia" },
            { label: "India", href: "/software-development-company-india" },
          ].map((region) => (
            <React.Fragment key={region.href}>
              <span aria-hidden="true" style={{ color: "#94A3B8" }}>
                ·
              </span>
              <Link
                href={region.href}
                style={{
                  color: "#52525B",
                  textDecoration: "none",
                }}
              >
                {region.label}
              </Link>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
