"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Button } from "@/components/common/Button";
import { ArrowRight } from "lucide-react";

const HEADLINE_WORDS = "We build the systems your business runs on.".split(" ");

export function AboutHeroText() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(el.querySelectorAll("[data-hero-anim]"), {
        opacity: 1,
        y: 0,
        yPercent: 0,
        clearProps: "transform",
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        "[data-hero-kicker]",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55 }
      )
        .fromTo(
          "[data-hero-word]",
          { opacity: 0, yPercent: 110 },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.72,
            stagger: 0.055,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .fromTo(
          "[data-hero-lead]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65 },
          "-=0.4"
        )
        .fromTo(
          "[data-hero-actions]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55 },
          "-=0.45"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="ab-hero-copy">
      <div className="ab-hero-kicker" data-hero-kicker data-hero-anim>
        <span className="ab-hero-dot" aria-hidden="true" />
        <span>About Roacs Corporation</span>
      </div>

      <h1 className="ab-h1" aria-label="We build the systems your business runs on.">
        {HEADLINE_WORDS.map((word, idx) => (
          <span key={`${idx}-${word}`} className="ab-word-mask">
            <span className="ab-word-inner" data-hero-word data-hero-anim>
              {word}
            </span>
          </span>
        ))}
      </h1>

      <p className="ab-lead" data-hero-lead data-hero-anim>
        Roacs Corporation is a software engineering and IT consulting company. We design and run
        platforms, cloud infrastructure, and automation for organizations in India, the United
        States, and beyond.
      </p>

      <div className="ab-actions" data-hero-actions data-hero-anim>
        <Button href="/contact" variant="primary" icon={<ArrowRight size={16} />}>
          Talk to our team
        </Button>
        <Button href="/services" variant="secondary">
          Explore services
        </Button>
      </div>
    </div>
  );
}

export function AboutHeroDiagram({ children }: { children: React.ReactNode }) {
  const figureRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = figureRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(el, { opacity: 1, y: 0, scale: 1, clearProps: "transform" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 28, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          delay: 0.25,
          ease: "power3.out",
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <figure ref={figureRef} className="ab-diagram" style={{ margin: 0 }}>
      {children}
    </figure>
  );
}
