"use client";

import { useEffect, useRef } from "react";
import { Bona_Nova } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/lib/i18n";
import { ABOUT_PAGE_TRANSLATIONS } from "@/lib/translations/aboutPage";
import "./AboutImageScaleHero.css";

const bonaNova = Bona_Nova({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-bona-nova", display: "swap" });

export function AboutImageScaleHero() {
  const { locale, isRTL } = useLanguage();
  const isCopy = ABOUT_PAGE_TRANSLATIONS[locale].imageScale;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrapper = wrapperRef.current;
    const section = sectionRef.current;
    if (!wrapper || !section) return;

    const image = section.querySelector<HTMLImageElement>(".image-scale__right img");
    const imageWrapper = section.querySelector<HTMLElement>(".image-scale__right");
    const numSpan = section.querySelector<HTMLElement>("h2 span");
    const heading = section.querySelector<HTMLElement>("h2");
    const leftCol = section.querySelector<HTMLElement>(".image-scale__left");
    if (!image || !imageWrapper || !numSpan || !heading || !leftCol) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      leftCol.style.opacity = "1";
      heading.style.color = "#A81010";
      numSpan.textContent = "100";
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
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
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress === 0) {
              numSpan.textContent = "100";
            }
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
        3
      )
        .fromTo(
          numSpan,
          { textContent: "0" },
          {
            duration: 90,
            textContent: "100",
            snap: { textContent: 1 },
            immediateRender: false,
          },
          0.5
        )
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
            xPercent: isRTL ? -50 : 50,
            duration: 20,
            ease: "none",
            force3D: true,
          },
          0
        )
        .to(
          image,
          {
            xPercent: isRTL ? 25 : -40,
            duration: 20,
            ease: "none",
            force3D: true,
          },
          0
        )
        .to(
          image,
          {
            transformOrigin: isRTL ? "75% bottom" : "bottom center",
            scale: isRTL ? 0.55 : 0.9,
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
        .to(imageWrapper, { opacity: 0, duration: 15, ease: "none" }, 102);
    }, section);

    mm.add("(max-width: 1023px)", () => {
      gsap.set(leftCol, { opacity: 1 });
      gsap.set(heading, { color: "#A81010" });
      gsap.set(section.querySelectorAll(".box .box-content > *"), { opacity: 1 });
      numSpan.textContent = "100";

      gsap.fromTo(
        numSpan,
        { textContent: "0" },
        {
          textContent: "100",
          duration: 1.4,
          ease: "power2.out",
          snap: { textContent: 1 },
          immediateRender: false,
          scrollTrigger: {
            trigger: leftCol,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, section);

    return () => mm.revert();
  }, [isRTL]);

  return (
    <div ref={wrapperRef} className={`image-scale__wrapper ${bonaNova.variable}`}>
      <section ref={sectionRef} className="image-scale__section">
      <div className="divider" />
      <div className="box box--one">
        <div className="box-content">
          <span className="box-kicker">{isCopy.boxes[0].kicker}</span>
          <p className="box-stat">{isCopy.boxes[0].stat}</p>
          <p className="box-desc">{isCopy.boxes[0].desc}</p>
        </div>
      </div>
      <div className="box box--two">
        <div className="box-content">
          <span className="box-kicker">{isCopy.boxes[1].kicker}</span>
          <p className="box-stat">{isCopy.boxes[1].stat}</p>
          <p className="box-desc">{isCopy.boxes[1].desc}</p>
        </div>
      </div>
      <div className="box box--three">
        <div className="box-content">
          <span className="box-kicker">{isCopy.boxes[2].kicker}</span>
          <p className="box-stat">{isCopy.boxes[2].stat}</p>
          <p className="box-desc">{isCopy.boxes[2].desc}</p>
        </div>
      </div>
      <div className="box box--four">
        <div className="box-content">
          <span className="box-kicker">{isCopy.boxes[3].kicker}</span>
          <p className="box-stat">{isCopy.boxes[3].stat}</p>
          <p className="box-desc">{isCopy.boxes[3].desc}</p>
        </div>
      </div>
      <div className="image-scale__container">
        <div className="image-scale__left">
          <span className="image-scale__topline">{isCopy.topline}</span>
          <h2 aria-label={`100% ${isCopy.headingSuffix}`}>
            <span>100</span>% <br />
            {isCopy.headingSuffix}
          </h2>
          <p>{isCopy.body}</p>
          <div className="image-scale__highlights">
            {isCopy.highlights.map((hl) => (
              <div key={hl.label}>
                <span className="highlight-label">{hl.label}</span>
                <span className="highlight-value">{hl.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="image-scale__right">
          <img
            src="/images/about/about-hero.webp"
            alt={isCopy.imageAlt}
          />
        </div>
      </div>
      </section>
    </div>
  );
}
