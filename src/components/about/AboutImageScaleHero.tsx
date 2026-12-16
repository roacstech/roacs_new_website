"use client";

import { useEffect, useRef } from "react";
import { Manrope, Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./AboutImageScaleHero.css";

const syne = Manrope({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-about-display", display: "swap" });
const dmSans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-about-body", display: "swap" });

export function AboutImageScaleHero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrapper = wrapperRef.current;
    const section = sectionRef.current;
    if (!wrapper || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const image = section.querySelector<HTMLImageElement>(".image-scale__right img");
      const imageWrapper = section.querySelector<HTMLElement>(".image-scale__right");
      const numSpan = section.querySelector<HTMLElement>("h2 span");
      const heading = section.querySelector<HTMLElement>("h2");
      const leftCol = section.querySelector<HTMLElement>(".image-scale__left");
      if (!image || !imageWrapper || !numSpan || !heading || !leftCol) return;

      const boxConfigs = [
        { selector: ".box--one .box-content > *", threshold: 0.25 },
        { selector: ".box--two .box-content > *", threshold: 0.4 },
        { selector: ".box--three .box-content > *", threshold: 0.56 },
        { selector: ".box--four .box-content > *", threshold: 0.71 },
      ];

      const boxTweens = boxConfigs.map(({ selector }) => {
        const els = section.querySelectorAll<HTMLElement>(selector);
        gsap.set(els, { opacity: 0 });
        return gsap.to(els, {
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          paused: true,
        });
      });

      const revealed = boxConfigs.map(() => false);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          onUpdate: (self) => {
            boxConfigs.forEach(({ threshold }, i) => {
              const shouldShow = self.progress >= threshold;
              if (shouldShow !== revealed[i]) {
                revealed[i] = shouldShow;
                if (shouldShow) {
                  boxTweens[i].play();
                } else {
                  boxTweens[i].reverse();
                }
              }
            });
          },
        },
      });

      tl.to(
        leftCol,
        {
          opacity: 1,
          duration: 18,
          ease: "power2.out",
        },
        6
      )
        .to(numSpan, {
          duration: 90,
          textContent: "100",
          snap: { textContent: 1 },
        }, 0)
        .to(
          heading,
          {
            duration: 60,
            color: "#A81010",
          },
          0
        )
        .to(
          imageWrapper,
          {
            xPercent: 50,
            duration: 20,
            ease: "none",
            force3D: true,
          },
          0
        )
        .to(
          image,
          {
            xPercent: -40,
            duration: 20,
            ease: "none",
            force3D: true,
          },
          0
        )
        .to(
          image,
          {
            transformOrigin: "bottom center",
            scale: 0.9,
            duration: 70,
            ease: "none",
            force3D: true,
          },
          30
        )
        .to(".box--one", { clipPath: "inset(0% 0% 0% 0%)", duration: 15, ease: "none" }, 30)
        .to(".box--two", { clipPath: "inset(0% 0% 0% 0%)", duration: 15, ease: "none" }, 50)
        .to(".box--three", { clipPath: "inset(0% 0% 0% 0%)", duration: 15, ease: "none" }, 70)
        .to(".box--four", { clipPath: "inset(0% 0% 0% 0%)", duration: 15, ease: "none" }, 90)
        .to(imageWrapper, { opacity: 0, duration: 20, ease: "none" }, 110);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className={`image-scale__wrapper ${syne.variable} ${dmSans.variable}`}>
      <section ref={sectionRef} className="image-scale__section">
      <div className="divider" />
      <div className="box box--one">
        <div className="box-content">
          <span className="box-kicker">Global Footprint</span>
          <p className="box-stat">50+ Enterprise Clients</p>
          <p className="box-desc">Trusted by organizations across India, North America, Europe, and the Middle East.</p>
        </div>
      </div>
      <div className="box box--two">
        <div className="box-content">
          <span className="box-kicker">Reliability</span>
          <p className="box-stat">99.98% SLA</p>
          <p className="box-desc">Zero-downtime releases &amp; 24/7 observability.</p>
        </div>
      </div>
      <div className="box box--three">
        <div className="box-content">
          <span className="box-kicker">Cloud &amp; AI</span>
          <p className="box-stat">120+ Deployments</p>
          <p className="box-desc">Production-grade cloud platforms and intelligent automation at scale.</p>
        </div>
      </div>
      <div className="box box--four">
        <div className="box-content">
          <span className="box-kicker">Intelligence</span>
          <p className="box-stat">AI-First Systems</p>
          <p className="box-desc">Autonomous workflows and LLM orchestration built for production.</p>
        </div>
      </div>
      <div className="image-scale__container">
        <div className="image-scale__left">
          <span className="image-scale__topline">Our clients achieve</span>
          <h2>
            <span>0</span>% <br />
            on-time delivery
          </h2>
          <p>
            Senior software engineers and cloud architects building resilient platforms,
            modern infrastructure, and intelligent automation for enterprises worldwide.
          </p>
          <div className="image-scale__highlights">
            <div>
              <span className="highlight-label">Focus</span>
              <span className="highlight-value">Cloud &amp; AI Systems</span>
            </div>
            <div>
              <span className="highlight-label">Delivery</span>
              <span className="highlight-value">Agile &amp; Transparent</span>
            </div>
            <div>
              <span className="highlight-label">Support</span>
              <span className="highlight-value">24/7 Enterprise SLA</span>
            </div>
          </div>
        </div>
        <div className="image-scale__right">
          <img
            src="/images/about/about-hero.png"
            alt="Roacs Corporation engineering"
          />
        </div>
      </div>
      </section>
    </div>
  );
}
