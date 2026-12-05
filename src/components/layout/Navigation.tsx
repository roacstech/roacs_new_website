"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { productsData } from "@/data/products";
import { ProductIcon } from "@/components/products/ProductIcon";

interface NavigationProps {
  onMenuOpenChange?: (isOpen: boolean) => void;
}

interface MegaMenuColumn {
  title: string;
  items: {
    label: string;
    href: string;
  }[];
}

const SERVICE_MEGA_COLUMNS: MegaMenuColumn[] = [
  {
    title: "Strategy & Consultation",
    items: [
      { label: "Strategic IT Consultancy", href: "/services/it-consultancy" },
      { label: "Technology Architecture Review", href: "/services/it-consultancy" },
      { label: "Digital Transformation Roadmap", href: "/services/it-consultancy" },
      { label: "Startup & MVP Consulting", href: "/services/custom-software-development" },
      { label: "Legacy System Modernization", href: "/services/custom-software-development" },
      { label: "Industry-Specific Solutions", href: "/industries" },
    ],
  },
  {
    title: "UI/UX & Product Design",
    items: [
      { label: "UI/UX Strategy & Audits", href: "/services/ui-ux-design" },
      { label: "Prototyping & Wireframing", href: "/services/ui-ux-design" },
      { label: "Design Systems & Token Kits", href: "/services/ui-ux-design" },
      { label: "Web & Enterprise Portal UX", href: "/services/ui-ux-design" },
      { label: "Mobile App Design", href: "/services/ui-ux-design" },
    ],
  },
  {
    title: "Web & App Engineering",
    items: [
      { label: "Custom Software Development", href: "/services/custom-software-development" },
      { label: "Web Application Development", href: "/services/web-development" },
      { label: "Mobile App Development", href: "/services/mobile-development" },
      { label: "Multi-Tenant SaaS Platforms", href: "/services/web-development" },
      { label: "API & System Integration", href: "/services/custom-software-development" },
      { label: "Material Management ERP", href: "/material-management" },
    ],
  },
  {
    title: "Cloud, AI & Emerging Tech",
    items: [
      { label: "AI & Intelligent Automation", href: "/services/ai-solutions" },
      { label: "Domain LLM & RAG Systems", href: "/services/ai-solutions" },
      { label: "Computer Vision & OCR", href: "/services/ai-solutions" },
      { label: "Cloud & DevOps Engineering", href: "/services/cloud-devops" },
      { label: "Kubernetes & CI/CD Pipelines", href: "/services/cloud-devops" },
      { label: "Security & Cloud Governance", href: "/services/cloud-devops" },
    ],
  },
];

export function Navigation({ onMenuOpenChange }: NavigationProps = {}) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [openMenu, setOpenMenu] = useState<"services" | "products" | null>(null);
  const closeTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    onMenuOpenChange?.(openMenu !== null);
  }, [openMenu, onMenuOpenChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimeout.current) clearTimeout(closeTimeout.current);
    };
  }, []);

  const cancelClose = () => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
  };

  const handleEnter = (menu: "services" | "products") => {
    cancelClose();
    setOpenMenu(menu);
  };

  const handleLeave = () => {
    cancelClose();
    closeTimeout.current = setTimeout(() => setOpenMenu(null), 130);
  };

  const closeAll = () => {
    cancelClose();
    setOpenMenu(null);
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        gap: "2.35rem",
      }}
      aria-label="Main Navigation"
    >
      {/* Services Trigger */}
      <div
        onMouseEnter={() => handleEnter("services")}
        onMouseLeave={handleLeave}
        style={{ position: "relative", height: "70px", display: "flex", alignItems: "center" }}
      >
        <Link
          href="/services"
          onClick={closeAll}
          onFocus={() => handleEnter("services")}
          className={`nav-link ${pathname?.startsWith("/services") ? "active" : ""} ${openMenu === "services" ? "open" : ""}`}
          aria-expanded={openMenu === "services"}
          aria-haspopup="true"
        >
          <span className="nav-flip">
            <span>What We Do</span>
            <span aria-hidden="true">What We Do</span>
          </span>
          <ChevronDown
            size={15}
            strokeWidth={2.25}
            style={{
              color: "currentColor",
              transition: "transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)",
              transform: openMenu === "services" ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </Link>
      </div>

      {/* Products Trigger */}
      <div
        onMouseEnter={() => handleEnter("products")}
        onMouseLeave={handleLeave}
        style={{ position: "relative", height: "70px", display: "flex", alignItems: "center" }}
      >
        <Link
          href="/products"
          onClick={closeAll}
          onFocus={() => handleEnter("products")}
          className={`nav-link ${
            pathname?.startsWith("/products") || pathname?.startsWith("/material-management")
              ? "active"
              : ""
          } ${openMenu === "products" ? "open" : ""}`}
          aria-expanded={openMenu === "products"}
          aria-haspopup="true"
        >
          <span className="nav-flip">
            <span>Products</span>
            <span aria-hidden="true">Products</span>
          </span>
          <ChevronDown
            size={15}
            strokeWidth={2.25}
            style={{
              color: "currentColor",
              transition: "transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)",
              transform: openMenu === "products" ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </Link>
      </div>

      {/* Unified Full-Width Drawer: Top Gradient Line Sweep + 3D Column Fan */}
      <AnimatePresence>
        {openMenu && (
          <div
            onMouseEnter={cancelClose}
            onMouseLeave={handleLeave}
            style={{
              position: "fixed",
              top: "70px",
              left: 0,
              right: 0,
              width: "100%",
              overflow: "hidden",
              perspective: "1100px",
              zIndex: 99999,
            }}
          >
            <motion.div
              key="unified-nav-drawer"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, clipPath: "inset(0 0 0% 0)" }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
              }
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: "100%",
                backgroundColor: "rgba(59, 62, 68, 0.94)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.09)",
                boxShadow: "0 24px 48px rgba(0, 0, 0, 0.32)",
                willChange: "clip-path, opacity",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {openMenu === "services" ? (
                  <motion.div
                    key="services-panel"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.14, ease: "easeOut" }}
                    style={{
                      width: "100%",
                      maxWidth: "1360px",
                      margin: "0 auto",
                      padding: "2rem clamp(1.75rem, 4.5vw, 4.5rem) 2.5rem",
                    }}
                  >
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                        gap: "2.25rem",
                        perspective: "1100px",
                      }}
                    >
                      {SERVICE_MEGA_COLUMNS.map((col, colIdx) => (
                        <motion.div
                          key={col.title}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, x: -24, rotateY: -10 }
                          }
                          animate={{ opacity: 1, x: 0, rotateY: 0 }}
                          transition={{
                            duration: 0.36,
                            delay: colIdx * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            transformOrigin: "left center",
                            transformStyle: "preserve-3d",
                            willChange: "transform, opacity",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "1.18rem",
                              fontWeight: 600,
                              color: "#FFFFFF",
                              marginBottom: "1.15rem",
                              letterSpacing: "-0.015em",
                            }}
                          >
                            {col.title}
                          </div>

                          <ul
                            style={{
                              listStyle: "none",
                              margin: 0,
                              padding: 0,
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.75rem",
                            }}
                          >
                            {col.items.map((item) => (
                              <li key={item.label}>
                                <Link
                                  href={item.href}
                                  onClick={closeAll}
                                  className="mega-menu-link"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="products-panel"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.14, ease: "easeOut" }}
                    style={{
                      width: "100%",
                      maxWidth: "1360px",
                      margin: "0 auto",
                      padding: "1.65rem clamp(1.75rem, 4.5vw, 4.5rem) 2rem",
                      perspective: "1100px",
                    }}
                  >
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, x: -22, rotateY: -8 }
                      }
                      animate={{ opacity: 1, x: 0, rotateY: 0 }}
                      transition={{ duration: 0.34, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        marginLeft: "calc(145px + 2.75rem)",
                        transformOrigin: "left center",
                        transformStyle: "preserve-3d",
                        willChange: "transform, opacity",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "1rem",
                          marginBottom: "1.1rem",
                          maxWidth: "900px",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "1.18rem",
                            fontWeight: 600,
                            color: "#FFFFFF",
                            letterSpacing: "-0.015em",
                          }}
                        >
                          Enterprise Platforms
                        </div>

                        <Link
                          href="/products"
                          onClick={closeAll}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.4rem",
                            fontSize: "0.84rem",
                            fontWeight: 600,
                            color: "#ED1918",
                            textDecoration: "none",
                          }}
                        >
                          <span>View All Products</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                          gap: "0.75rem 1.5rem",
                          maxWidth: "900px",
                        }}
                      >
                        {productsData.map((product) => (
                          <Link
                            key={product.slug}
                            href={product.href}
                            onClick={closeAll}
                            className="nav-dropdown-item"
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "0.75rem",
                              padding: "0.6rem 0.75rem",
                              borderRadius: "8px",
                              textDecoration: "none",
                            }}
                          >
                            <ProductIcon
                              name={product.icon}
                              size={18}
                              style={{ color: "#ED1918", flexShrink: 0, marginTop: "2px" }}
                            />
                            <div>
                              <div style={{ fontSize: "0.92rem", fontWeight: 600, color: "#FFFFFF" }}>
                                {product.shortName}
                              </div>
                              <div
                                style={{
                                  fontSize: "0.8rem",
                                  color: "rgba(255, 255, 255, 0.72)",
                                  marginTop: "0.15rem",
                                  lineHeight: 1.35,
                                }}
                              >
                                {product.tagline}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Industries */}
      <Link
        href="/industries"
        className={`nav-link ${pathname?.startsWith("/industries") ? "active" : ""}`}
      >
        <span className="nav-flip">
          <span>Industries</span>
          <span aria-hidden="true">Industries</span>
        </span>
      </Link>

      {/* Insights */}
      <Link
        href="/insights"
        className={`nav-link ${pathname?.startsWith("/insights") ? "active" : ""}`}
      >
        <span className="nav-flip">
          <span>Insights</span>
          <span aria-hidden="true">Insights</span>
        </span>
      </Link>

      {/* About Roacs */}
      <Link
        href="/about"
        className={`nav-link ${pathname === "/about" ? "active" : ""}`}
      >
        <span className="nav-flip">
          <span>About Roacs</span>
          <span aria-hidden="true">About Roacs</span>
        </span>
      </Link>
    </nav>
  );
}
