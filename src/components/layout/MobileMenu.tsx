"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { servicesData } from "@/data/services";
import { productsData } from "@/data/products";
import { industriesData } from "@/data/industries";
import { ProductIcon } from "@/components/products/ProductIcon";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";
import { NAV_MENUS_TRANSLATIONS } from "@/lib/translations/navMenus";
import { X, ChevronDown, Phone, Mail, ArrowRight } from "lucide-react";
import Image from "next/image";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const { locale, isRTL } = useLanguage();
  const t = UI_TRANSLATIONS[locale];
  const nm = NAV_MENUS_TRANSLATIONS[locale];
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const [productsExpanded, setProductsExpanded] = useState(false);
  const [industriesExpanded, setIndustriesExpanded] = useState(false);
  const [resourcesExpanded, setResourcesExpanded] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const flipRtl = isRTL ? { transform: "scaleX(-1)" } : undefined;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100005,
        backgroundColor: "rgba(6, 10, 20, 0.78)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        justifyContent: "flex-end",
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "360px",
          height: "100%",
          maxHeight: "100dvh",
          backgroundColor: "#3B3E44",
          borderInlineStart: "1px solid rgba(255, 255, 255, 0.1)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "1.5rem 1.25rem",
          overflowY: "auto",
          WebkitOverflowScrolling: "touch",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.75rem",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              paddingBottom: "1.25rem",
            }}
          >
            <div style={{ position: "relative", width: "135px", height: "40px" }}>
              <Image
                src="/logos/roacs-logo.png"
                alt="Roacs Corporation"
                fill
                sizes="135px"
                style={{ objectFit: "contain", objectPosition: isRTL ? "right center" : "left center" }}
              />
            </div>
            <button
              onClick={onClose}
              style={{
                color: "#FFFFFF",
                padding: "0.5rem",
                borderRadius: "8px",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
              aria-label="Close mobile menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Corporate Nav Items */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem",
            }}
          >
            {/* Services (What We Do) — Link to /services + Dropdown */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
                }}
              >
                <Link
                  href="/services"
                  onClick={onClose}
                  style={{
                    flex: 1,
                    fontSize: "1.02rem",
                    fontWeight: 600,
                    color: pathname?.startsWith("/services") ? "#FDCB58" : "#FFFFFF",
                    padding: "0.75rem 0",
                    textDecoration: "none",
                  }}
                >
                  {t.header.whatWeDo}
                </Link>
                <button
                  type="button"
                  onClick={() => setServicesExpanded((v) => !v)}
                  aria-label={`Toggle ${t.header.whatWeDo} menu`}
                  aria-expanded={servicesExpanded}
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: "36px",
                    height: "36px",
                    color: pathname?.startsWith("/services") ? "#FDCB58" : "#FFFFFF",
                    cursor: "pointer",
                  }}
                >
                  <ChevronDown
                    size={16}
                    style={{
                      transform: servicesExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
              </div>

              {servicesExpanded && (
                <div
                  style={{
                    paddingInlineStart: "1rem",
                    paddingTop: "0.5rem",
                    paddingBottom: "0.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.45rem",
                  }}
                >
                  {servicesData.map((s) => (
                    <Link
                      key={s.id}
                      href={`/services/${s.slug}`}
                      onClick={onClose}
                      style={{
                        fontSize: "0.9rem",
                        color: "rgba(226, 232, 240, 0.85)",
                        padding: "0.35rem 0",
                      }}
                    >
                      {t.servicesNav[s.title] ?? s.title}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    onClick={onClose}
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "#FDCB58",
                      paddingTop: "0.4rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.25rem",
                    }}
                  >
                    <span>{t.header.whatWeDo}</span>
                    <ArrowRight size={14} style={flipRtl} />
                  </Link>
                </div>
              )}
            </div>

            {/* Products — Link to /products + Dropdown */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
                }}
              >
                <Link
                  href="/products"
                  onClick={onClose}
                  style={{
                    flex: 1,
                    fontSize: "1.02rem",
                    fontWeight: 600,
                    color:
                      pathname?.startsWith("/products") || pathname?.startsWith("/material-management")
                        ? "#FDCB58"
                        : "#FFFFFF",
                    padding: "0.75rem 0",
                    textDecoration: "none",
                  }}
                >
                  {t.header.products}
                </Link>
                <button
                  type="button"
                  onClick={() => setProductsExpanded((v) => !v)}
                  aria-label={`Toggle ${t.header.products} menu`}
                  aria-expanded={productsExpanded}
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: "36px",
                    height: "36px",
                    color:
                      pathname?.startsWith("/products") || pathname?.startsWith("/material-management")
                        ? "#FDCB58"
                        : "#FFFFFF",
                    cursor: "pointer",
                  }}
                >
                  <ChevronDown
                    size={16}
                    style={{
                      transform: productsExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
              </div>

              {productsExpanded && (
                <div
                  style={{
                    paddingInlineStart: "1rem",
                    paddingTop: "0.5rem",
                    paddingBottom: "0.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.4rem",
                  }}
                >
                  {productsData.map((product) => (
                    <Link
                      key={product.slug}
                      href={product.href}
                      onClick={onClose}
                      style={{
                        fontSize: "0.9rem",
                        color: "rgba(226, 232, 240, 0.9)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.55rem",
                        padding: "0.35rem 0",
                        textDecoration: "none",
                      }}
                    >
                      <ProductIcon name={product.icon} size={15} color="#FDCB58" />
                      <span>{nm.productsMenu.items[product.slug]?.name ?? product.shortName}</span>
                    </Link>
                  ))}
                  <Link
                    href="/products"
                    onClick={onClose}
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "#FDCB58",
                      paddingTop: "0.35rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.3rem",
                      textDecoration: "none",
                    }}
                  >
                    <span>{nm.productsMenu.viewAll}</span>
                    <ArrowRight size={14} style={flipRtl} />
                  </Link>
                </div>
              )}
            </div>

            {/* Industries — Link to /industries + Dropdown */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
                }}
              >
                <Link
                  href="/industries"
                  onClick={onClose}
                  style={{
                    flex: 1,
                    fontSize: "1.02rem",
                    fontWeight: 600,
                    color: pathname?.startsWith("/industries") ? "#FDCB58" : "#FFFFFF",
                    padding: "0.75rem 0",
                    textDecoration: "none",
                  }}
                >
                  {t.header.industries}
                </Link>
                <button
                  type="button"
                  onClick={() => setIndustriesExpanded((v) => !v)}
                  aria-label={`Toggle ${t.header.industries} menu`}
                  aria-expanded={industriesExpanded}
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: "36px",
                    height: "36px",
                    color: pathname?.startsWith("/industries") ? "#FDCB58" : "#FFFFFF",
                    cursor: "pointer",
                  }}
                >
                  <ChevronDown
                    size={16}
                    style={{
                      transform: industriesExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
              </div>

              {industriesExpanded && (
                <div
                  style={{
                    paddingInlineStart: "1rem",
                    paddingTop: "0.5rem",
                    paddingBottom: "0.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.4rem",
                  }}
                >
                  {industriesData.map((ind) => (
                    <Link
                      key={ind.id}
                      href={`/industries/${ind.id}`}
                      onClick={onClose}
                      style={{
                        fontSize: "0.9rem",
                        color: "rgba(226, 232, 240, 0.85)",
                        padding: "0.35rem 0",
                      }}
                    >
                      {ind.name}
                    </Link>
                  ))}
                  <Link
                    href="/industries"
                    onClick={onClose}
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "#FDCB58",
                      paddingTop: "0.35rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.25rem",
                    }}
                  >
                    <span>All Industries</span>
                    <ArrowRight size={14} style={flipRtl} />
                  </Link>
                </div>
              )}
            </div>

            {/* Resources — Link to /insights + Dropdown */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
                }}
              >
                <Link
                  href="/insights"
                  onClick={onClose}
                  style={{
                    flex: 1,
                    fontSize: "1.02rem",
                    fontWeight: 600,
                    color:
                      pathname?.startsWith("/insights") ||
                      pathname?.startsWith("/blog") ||
                      pathname?.startsWith("/case-studies") ||
                      pathname?.startsWith("/whitepapers")
                        ? "#FDCB58"
                        : "#FFFFFF",
                    padding: "0.75rem 0",
                    textDecoration: "none",
                  }}
                >
                  {t.header.resources}
                </Link>
                <button
                  type="button"
                  onClick={() => setResourcesExpanded((v) => !v)}
                  aria-label={`Toggle ${t.header.resources} menu`}
                  aria-expanded={resourcesExpanded}
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: "36px",
                    height: "36px",
                    color:
                      pathname?.startsWith("/insights") ||
                      pathname?.startsWith("/blog") ||
                      pathname?.startsWith("/case-studies") ||
                      pathname?.startsWith("/whitepapers")
                        ? "#FDCB58"
                        : "#FFFFFF",
                    cursor: "pointer",
                  }}
                >
                  <ChevronDown
                    size={16}
                    style={{
                      transform: resourcesExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
              </div>

              {resourcesExpanded && (
                <div
                  style={{
                    paddingInlineStart: "1rem",
                    paddingTop: "0.5rem",
                    paddingBottom: "0.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.4rem",
                  }}
                >
                  {[
                    { label: "Insights", href: "/insights" },
                    { label: "Blogs", href: "/blog" },
                    { label: "Case Studies", href: "/case-studies" },
                    { label: "Whitepapers", href: "/whitepapers" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      style={{
                        fontSize: "0.9rem",
                        color: "rgba(226, 232, 240, 0.85)",
                        padding: "0.35rem 0",
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={onClose}
              style={{
                fontSize: "1.02rem",
                fontWeight: 600,
                color: pathname === "/about" ? "#FDCB58" : "#FFFFFF",
                padding: "0.75rem 0",
                borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
              }}
            >
              {t.header.aboutUs}
            </Link>
          </div>
        </div>

        {/* Bottom Contact Details */}
        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "1.5rem",
            marginTop: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.85rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.85rem", color: "#94A3B8" }}>
            <Mail size={15} color="#2EC4B6" />
            <a href="mailto:info@roacs.com" style={{ color: "inherit" }}>info@roacs.com</a>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.85rem", color: "#94A3B8" }}>
            <Phone size={15} color="#2EC4B6" />
            <a href="tel:+919363282216" style={{ color: "inherit", textDecoration: "none" }}>
              IND: +91 93632 82216
            </a>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.85rem", color: "#94A3B8" }}>
            <Phone size={15} color="#2EC4B6" />
            <a href="tel:+13203162929" style={{ color: "inherit", textDecoration: "none" }}>
              USA: +1 320-316-2929
            </a>
          </div>

          <Link
            href="/contact"
            onClick={onClose}
            style={{
              marginTop: "0.5rem",
              backgroundColor: "#A81010",
              color: "#FFFFFF",
              textAlign: "center",
              padding: "0.8rem",
              borderRadius: "9999px",
              fontWeight: 700,
              fontSize: "0.9rem",
              textDecoration: "none",
            }}
          >
            {t.header.contactUs}
          </Link>
        </div>
      </div>
    </div>
  );
}
