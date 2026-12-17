"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useLanguage } from "@/lib/i18n";
import { ABOUT_PAGE_TRANSLATIONS } from "@/lib/translations/aboutPage";
import "./AboutKineticHero.css";

gsap.registerPlugin(CustomEase);

export function AboutKineticHero() {
  const { locale, isRTL } = useLanguage();
  const kh = ABOUT_PAGE_TRANSLATIONS[locale].kineticHero;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const customEaseIn = CustomEase.create("custom-ease-in", "0.52, 0.00, 0.48, 1.00");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: customEaseIn } });

      tl.fromTo(
        "#ak-r1-0 span",
        { xPercent: isRTL ? -110 : 110, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1.25 },
        0
      )
        .fromTo(
          "#ak-r1-1 span",
          { xPercent: isRTL ? 110 : -110, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 1.25 },
          0.06
        )
        .fromTo(
          "#ak-r1-2 span",
          { xPercent: isRTL ? -110 : 110, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 1.25 },
          0.12
        )
        .fromTo(
          "#ak-r2-0 span",
          { xPercent: isRTL ? -110 : 110, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 1.35 },
          0.18
        )
        .fromTo(
          "#ak-r2-1 span",
          { xPercent: isRTL ? 110 : -110, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 1.35 },
          0.24
        )
        .fromTo(
          "#ak-r2-2 span",
          { xPercent: isRTL ? -110 : 110, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 1.35 },
          0.3
        )
        .fromTo(
          ".ab-khero-sub",
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9 },
          0.45
        );
    }, section);

    return () => ctx.revert();
  }, [locale, isRTL]);

  return (
    <section ref={sectionRef} className="ab-khero" aria-label={kh.ariaLabel}>
      <video className="ab-khero-video" autoPlay muted loop playsInline>
        <source src="https://cdn.zajno.com/dev/codepen/fossil/fossil.mp4" type="video/mp4" />
      </video>
      <div className="ab-khero-scrim" aria-hidden="true" />

      <div className="ab-khero-container">
        <div className="ab-khero-title-block">
          <h1 className="ab-khero-h1">
            <div className="ab-khero-row">
              {kh.row1.map((word, idx) => (
                <div
                  key={`r1-${idx}`}
                  className={`ab-khero-char-wrap${idx < kh.row1.length - 1 ? " ab-khero-word-gap" : ""}`}
                  id={`ak-r1-${idx}`}
                >
                  <span>{word}</span>
                </div>
              ))}
            </div>
            <div className="ab-khero-row ab-khero-row-2">
              {kh.row2.map((word, idx) => (
                <div
                  key={`r2-${idx}`}
                  className={`ab-khero-char-wrap${idx < kh.row2.length - 1 ? " ab-khero-word-gap" : ""}`}
                  id={`ak-r2-${idx}`}
                >
                  <span>{word}</span>
                </div>
              ))}
            </div>
          </h1>

          <div className="ab-khero-sub-wrap">
            <p className="ab-khero-sub">{kh.subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
