"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";
import { Menu, ArrowRight } from "lucide-react";

const CURTAIN_EASE = [0.22, 1, 0.36, 1] as const;
const CURTAIN_COLUMNS = [
  { key: "col-0", openDelay: 0, closeDelay: 0.18 },
  { key: "col-1", openDelay: 0.06, closeDelay: 0.12 },
  { key: "col-2", openDelay: 0.12, closeDelay: 0.06 },
  { key: "col-3", openDelay: 0.18, closeDelay: 0 },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const isHome = pathname === "/";
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale];
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [contactCurtainOpen, setContactCurtainOpen] = useState(false);
  const curtainTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      curtainTimers.current.forEach(clearTimeout);
    };
  }, []);

  const handleContactNavigate = () => {
    if (pathname === "/contact") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    router.push("/contact");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isSeamlessHeroTop = isHome && !scrolled;

  return (
    <>
      <header
        className={isSeamlessHeroTop && !dropdownOpen ? "site-header header-transparent" : "site-header"}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          height: "70px",
          display: "flex",
          alignItems: "center",
          zIndex: 100000,
          backgroundColor: dropdownOpen
            ? "#F6F5F1"
            : isSeamlessHeroTop
            ? "transparent"
            : "#F6F5F1",
          color: isSeamlessHeroTop && !dropdownOpen ? "#FFFFFF" : "#18181B",
          backdropFilter: "none",
          WebkitBackdropFilter: "none",
          borderBottom: isSeamlessHeroTop || dropdownOpen ? "1px solid transparent" : "1px solid #E2E8F0",
          boxShadow: isSeamlessHeroTop || dropdownOpen ? "none" : "0 4px 16px rgba(0, 0, 0, 0.06)",
          transition:
            "background-color 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, border-color 0.24s ease",
          transform: "translate3d(0, 0, 0)",
          WebkitBackfaceVisibility: "hidden",
          backfaceVisibility: "hidden",
          willChange: "background-color, box-shadow",
        }}
      >
        <div
          className="header-inner-pad"
          style={{
            width: "100%",
            maxWidth: "1360px",
            margin: "0 auto",
            padding: "0 clamp(1.75rem, 4.5vw, 4.5rem)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            {/* Left Cluster: Original Roacs Logo + Corporate Links */}
            <div style={{ display: "flex", alignItems: "center", gap: "3.25rem" }}>
              <Link
                href="/"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textDecoration: "none",
                  flexShrink: 0,
                }}
                aria-label="Roacs Corporation Home"
              >
                <div
                  className="header-logo-box"
                  style={{
                    position: "relative",
                    width: "145px",
                    height: "44px",
                  }}
                >
                  <Image
                    src="/logos/roacs-logo.png"
                    alt="Roacs Corporation"
                    fill
                    sizes="145px"
                    priority
                    style={{ objectFit: "contain", objectPosition: "left center" }}
                  />
                </div>
              </Link>

              <div className="desktop-nav-wrapper">
                <Navigation onMenuOpenChange={setDropdownOpen} />
              </div>
            </div>

            {/* Right Enterprise CTA & Mobile Trigger */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
              <LanguageSwitcher isLightText={isSeamlessHeroTop && !dropdownOpen} />
              <div className="desktop-cta-wrapper">
                <button
                  type="button"
                  onClick={handleContactNavigate}
                  className="corporate-header-cta"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0.58rem 1.35rem",
                    borderRadius: "0px",
                    fontSize: "0.875rem",
                    fontWeight: 400,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                    boxShadow: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>{t.header.contactUs}</span>
                </button>
              </div>

              {/* Mobile Hamburger Trigger */}
              <button
                className="mobile-menu-trigger"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                style={{
                  color: isSeamlessHeroTop ? "#FFFFFF" : "#18181B",
                  width: "38px",
                  height: "38px",
                  padding: 0,
                  borderRadius: "8px",
                  border: isSeamlessHeroTop
                    ? "1px solid rgba(255, 255, 255, 0.18)"
                    : "1px solid #E2E8F0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: isSeamlessHeroTop
                    ? "rgba(255, 255, 255, 0.08)"
                    : "#F8FAFC",
                }}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Only reserve top spacer on inner pages so the homepage hero video seamlessly flows behind the header from y=0 */}
      {!isHome && (
        <div
          style={{
            height: "70px",
            width: "100%",
            flexShrink: 0,
          }}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* 4-Column Staggered Editorial Curtain Transition to /contact */}
      <AnimatePresence>
        {contactCurtainOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 200000,
              pointerEvents: "none",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
            }}
          >
            {CURTAIN_COLUMNS.map((col, idx) => (
              <motion.div
                key={col.key}
                initial={{ y: "-100%" }}
                animate={{
                  y: "0%",
                  transition: {
                    duration: 0.65,
                    delay: col.openDelay,
                    ease: CURTAIN_EASE,
                  },
                }}
                exit={{
                  y: "-100%",
                  transition: {
                    duration: 0.6,
                    delay: col.closeDelay,
                    ease: CURTAIN_EASE,
                  },
                }}
                style={{
                  position: "relative",
                  height: "100%",
                  background:
                    idx % 2 === 0
                      ? "linear-gradient(180deg, #0B111E 0%, #121A2B 100%)"
                      : "linear-gradient(180deg, #0E1524 0%, #151F33 100%)",
                  borderRight:
                    idx < 3 ? "1px solid rgba(255, 255, 255, 0.04)" : "none",
                  backfaceVisibility: "hidden",
                  willChange: "transform",
                }}
              />
            ))}

            {/* Clean Branded Logo Centerpiece on Curtain */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0.32, delay: 0.28, ease: "easeOut" },
              }}
              exit={{
                opacity: 0,
                transition: { duration: 0.2, ease: "easeIn" },
              }}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 2,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "220px",
                  height: "66px",
                }}
              >
                <Image
                  src="/logos/roacs-logo.png"
                  alt="Roacs Corporation logo"
                  fill
                  unoptimized
                  priority
                  style={{ objectFit: "contain" }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
