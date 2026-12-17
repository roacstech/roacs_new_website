"use client";

import React, { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Rocket, Code2, SearchCheck, CloudUpload, Check, Plus } from "lucide-react";

function ScrollScrubLetter({
  char,
  idx,
  total,
  progress,
}: {
  char: string;
  idx: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const start = (idx / Math.max(1, total)) * 0.65;
  const end = Math.min(1, start + 0.28);
  const fromY = idx % 2 === 0 ? 40 : -40;

  const y = useTransform(progress, [start, end], [fromY, 0]);
  const opacity = useTransform(progress, [start, end], [0, 1]);

  return (
    <motion.span style={{ display: "inline-block", y, opacity }} aria-hidden="true">
      {char}
    </motion.span>
  );
}

export function AlternatingLetterHeading({
  text,
  progress: externalProgress,
}: {
  text: string;
  progress?: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress: localProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "start 35%"],
  });
  const scrollYProgress = externalProgress ?? localProgress;

  const words = text.split(" ");
  const totalChars = text.replace(/ /g, "").length;
  let charIdx = 0;

  return (
    <h2
      ref={ref}
      aria-label={text}
      style={{
        fontSize: "clamp(1.9rem, 3.6vw, 2.85rem)",
        fontWeight: 800,
        letterSpacing: "-0.03em",
        color: "#101D35",
        margin: "0 0 1.25rem",
        textAlign: "center",
      }}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
          {word.split("").map((char, cIdx) => {
            const idx = charIdx++;
            return (
              <ScrollScrubLetter
                key={cIdx}
                char={char}
                idx={idx}
                total={totalChars}
                progress={scrollYProgress}
              />
            );
          })}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </h2>
  );
}

function ScrollFillChar({
  char,
  idx,
  total,
  progress,
}: {
  char: string;
  idx: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const start = (idx / Math.max(1, total)) * 0.96;
  const end = Math.min(1, start + 0.015);
  const color = useTransform(progress, [start, end], ["rgba(16, 29, 53, 0.22)", "#101D35"]);

  return (
    <motion.span style={{ color }}>
      {char}
    </motion.span>
  );
}

export function ScrollFillParagraph({
  text,
  progress,
}: {
  text: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const words = text.split(" ");
  const totalChars = text.replace(/ /g, "").length;
  let charIdx = 0;

  return (
    <p
      style={{
        fontSize: "clamp(1.05rem, 1.5vw, 1.28rem)",
        fontWeight: 500,
        lineHeight: 1.7,
        letterSpacing: "-0.01em",
        margin: 0,
      }}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
          {word.split("").map((char, cIdx) => {
            const idx = charIdx++;
            return (
              <ScrollFillChar
                key={cIdx}
                char={char}
                idx={idx}
                total={totalChars}
                progress={progress}
              />
            );
          })}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}

export interface WhyChooseSlide {
  num: string;
  title: string;
  desc: string;
  img: string;
}

function SplitSlideWord({
  word,
  idx,
  total,
  progress,
  start,
  end,
}: {
  word: string;
  idx: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  start: number;
  end: number;
}) {
  const span = end - start;
  const wStart = start + (idx / Math.max(1, total)) * span * 0.55;
  const wEnd = Math.min(end, wStart + span * 0.45);
  const y = useTransform(progress, [wStart, wEnd], ["110%", "0%"]);
  const opacity = useTransform(progress, [wStart, wEnd], [0, 1]);

  return (
    <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", marginRight: "0.28em" }}>
      <motion.span style={{ display: "inline-block", y, opacity }} aria-hidden="true">
        {word}
      </motion.span>
    </span>
  );
}

function WhyChooseSlideLayer({
  slide,
  idx,
  total,
  progress,
}: {
  slide: WhyChooseSlide;
  idx: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const step = 1 / total;
  const start = idx * step;
  const enterEnd = start + step * 0.45;
  const yPercent = useTransform(progress, [start, enterEnd], idx === 0 ? ["0%", "0%"] : ["100%", "0%"]);
  const descOpacity = useTransform(progress, [enterEnd + step * 0.06, enterEnd + step * 0.24], idx === 0 ? [1, 1] : [0, 1]);
  const descY = useTransform(progress, [enterEnd + step * 0.06, enterEnd + step * 0.24], idx === 0 ? [0, 0] : [24, 0]);

  return (
    <motion.div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: idx + 1,
        y: yPercent,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundImage: `linear-gradient(180deg, rgba(16, 29, 53, 0.72) 0%, rgba(16, 29, 53, 0.52) 100%), url(${slide.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 clamp(1.5rem, 5vw, 4rem)",
          }}
        >
          <div
            style={{
              maxWidth: "820px",
              textAlign: "center",
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontSize: "0.9rem",
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: "#c8a27a",
                marginBottom: "0.75rem",
              }}
            >
              {slide.num}
            </span>
            <h3
              aria-label={slide.title}
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
                margin: "0 0 1rem",
                lineHeight: 1.12,
                overflow: "hidden",
              }}
            >
              {idx === 0 ? (
                slide.title
              ) : (
                slide.title.split(" ").map((word, wIdx, arr) => (
                  <SplitSlideWord
                    key={wIdx}
                    word={word}
                    idx={wIdx}
                    total={arr.length}
                    progress={progress}
                    start={start + step * 0.12}
                    end={enterEnd + step * 0.16}
                  />
                ))
              )}
            </h3>
            <motion.p
              style={{
                fontSize: "clamp(1.05rem, 1.5vw, 1.3rem)",
                lineHeight: 1.65,
                color: "rgba(255, 255, 255, 0.88)",
                margin: "0 auto",
                maxWidth: "640px",
                opacity: descOpacity,
                y: descY,
              }}
            >
              {slide.desc}
            </motion.p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function EditorialPanel({
  slide,
  idx,
}: {
  slide: WhyChooseSlide;
  idx: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const fillPos = useTransform(scrollYProgress, [0.1, 0.5, 0.9], ["50% 100%", "50% 50%", "50% 0%"]);
  const isEven = idx % 2 === 1;

  return (
    <div
      ref={ref}
      className="sd-editorial-row"
      style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "repeat(12, 1fr)",
        alignItems: "center",
        gap: "clamp(2.5rem, 5vw, 4.5rem)",
        padding: "clamp(1.75rem, 3vw, 2.75rem) 0",
      }}
    >
      {/* Giant Outlined Background Number */}
      <span
        aria-hidden="true"
        className="sd-editorial-num"
        style={{
          position: "absolute",
          top: "50%",
          transform: "translateY(-50%)",
          left: isEven ? "auto" : "0",
          right: isEven ? "0" : "auto",
          fontSize: "clamp(7rem, 16vw, 13rem)",
          fontWeight: 900,
          lineHeight: 1,
          color: "transparent",
          WebkitTextStroke: "2px rgba(200, 162, 122, 0.35)",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      >
        {slide.num}
      </span>

      {/* Text Column */}
      <motion.div
        className="sd-editorial-text"
        style={{
          gridColumn: isEven ? "7 / 13" : "1 / 7",
          gridRow: 1,
          position: "relative",
          zIndex: 3,
          y: headingY,
          textAlign: isEven ? "right" : "left",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: "0.8rem",
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: "#c8a27a",
            marginBottom: "0.5rem",
          }}
        >
          {slide.num}
        </span>
        <motion.h3
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: "clamp(1.9rem, 3.6vw, 3.1rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            margin: "0 0 0.85rem",
            lineHeight: 1.12,
            color: "transparent",
            WebkitTextStroke: "1.5px #101D35",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            backgroundImage:
              "linear-gradient(to bottom, transparent 34%, #101D35 34%, #101D35 66%, transparent 66%)",
            backgroundSize: "100% 300%",
            backgroundRepeat: "no-repeat",
            backgroundPosition: fillPos,
          }}
        >
          {slide.title}
        </motion.h3>
        <p
          style={{
            fontSize: "clamp(0.98rem, 1.25vw, 1.12rem)",
            lineHeight: 1.65,
            color: "#4A5568",
            margin: isEven ? "0 0 0 auto" : "0",
            maxWidth: "460px",
          }}
        >
          {slide.desc}
        </p>
      </motion.div>

      {/* Framed Image Column with Dotted Offset Shadow */}
      <div
        className={`sd-editorial-media sd-panel-thumb ${isEven ? "even" : "odd"}`}
        style={{
          gridColumn: isEven ? "1 / 7" : "7 / 13",
          gridRow: 1,
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className="sd-panel-thumb-bg" aria-hidden="true" />
        <div
          style={{
            position: "relative",
            aspectRatio: "16 / 10",
            overflow: "hidden",
            border: "2px solid #101D35",
            backgroundColor: "#101D35",
            zIndex: 1,
          }}
        >
          <motion.img
            src={slide.img}
            alt={slide.title}
            style={{
              width: "100%",
              height: "118%",
              objectFit: "cover",
              display: "block",
              y: imgY,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export function WhyChooseCurtainShowcase({
  heading,
  description,
  slides,
}: {
  heading: string;
  description: string;
  slides: WhyChooseSlide[];
}) {
  return (
    <section
      style={{
        position: "relative",
        backgroundColor: "#F6F5F1",
        padding: "clamp(2.5rem, 4.5vw, 3.75rem) clamp(1.25rem, 4vw, 3rem)",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1120px", margin: "0 auto" }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "1.25rem" }}
        >
          <h2
            style={{
              fontSize: "clamp(1.5rem, 2.6vw, 2.15rem)",
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: "#101D35",
              margin: "0 0 0.65rem",
              lineHeight: 1.2,
            }}
          >
            {heading}
          </h2>
          <p
            style={{
              fontSize: "clamp(0.92rem, 1.1vw, 1.02rem)",
              color: "#4A5568",
              margin: "0 auto",
              maxWidth: "920px",
              lineHeight: 1.5,
            }}
          >
            {description}
          </p>
        </motion.div>

        {/* Editorial Alternating Panels */}
        <div>
          {slides.map((slide, idx) => (
            <EditorialPanel key={slide.num} slide={slide} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceHeroScrollCurtain({
  hero,
  nextTitle,
  nextDescription,
  nextSection,
  thirdTitle,
  thirdGrid,
}: {
  hero: ReactNode;
  nextTitle?: string;
  nextDescription?: string;
  nextSection?: ReactNode;
  thirdTitle?: string;
  thirdGrid?: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 960);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.94]);

  const nextOpacity = useTransform(scrollYProgress, [0.16, 0.24, 0.44, 0.50], [0, 1, 1, 0]);
  const nextScale = useTransform(scrollYProgress, [0.16, 0.24, 0.44, 0.50], [0.92, 1, 1, 0.95]);
  const nextFillProgress = useTransform(scrollYProgress, [0.18, 0.44], [0, 1]);

  const thirdOpacity = useTransform(scrollYProgress, [0.46, 0.54], [0, 1]);
  const thirdProgress = useTransform(scrollYProgress, [0.48, 0.66], [0, 1]);
  const thirdTitleScale = useTransform(scrollYProgress, [0.68, 0.8], [1, 0.58]);
  const thirdTitleY = useTransform(scrollYProgress, [0.68, 0.8], ["0vh", "-38vh"]);

  const gridOpacity = useTransform(scrollYProgress, [0.76, 0.83], [0, 1]);
  const gridScale = useTransform(scrollYProgress, [0.76, 0.98], [2.6, 1]);
  const gridY = useTransform(scrollYProgress, [0.76, 0.98], ["0vh", "5vh"]);

  if (isMobile) {
    return (
      <div style={{ position: "relative" }}>
        <div>{hero}</div>
        {(nextTitle || nextSection) && (
          <div style={{ padding: "2.5rem 1.25rem" }}>
            {nextTitle && nextDescription ? (
              <div style={{ maxWidth: "960px", margin: "0 auto", textAlign: "center" }}>
                <h2
                  style={{
                    fontSize: "clamp(1.75rem, 5vw, 2.3rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.025em",
                    color: "#101D35",
                    margin: "0 0 1rem",
                  }}
                >
                  {nextTitle}
                </h2>
                <p style={{ fontSize: "1rem", lineHeight: 1.65, color: "#4A5568", margin: 0 }}>
                  {nextDescription}
                </p>
              </div>
            ) : (
              nextSection
            )}
          </div>
        )}
        {(thirdTitle || thirdGrid) && (
          <div style={{ padding: "1.5rem 1.25rem 3rem" }}>
            {thirdTitle && (
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 5vw, 2.3rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  color: "#101D35",
                  textAlign: "center",
                  margin: "0 0 1.5rem",
                }}
              >
                {thirdTitle}
              </h2>
            )}
            {thirdGrid}
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef} style={{ position: "relative", minHeight: "540vh" }}>
      <div
        style={{
          position: "sticky",
          top: "72px",
          height: "calc(100vh - 72px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            opacity: heroOpacity,
            scale: heroScale,
          }}
        >
          <div style={{ width: "100%" }}>{hero}</div>
        </motion.div>

        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: nextOpacity,
            scale: nextScale,
          }}
        >
          <div style={{ width: "100%", padding: "0 clamp(1.25rem, 4vw, 3rem)" }}>
            {nextTitle && nextDescription ? (
              <div style={{ maxWidth: "960px", margin: "0 auto", textAlign: "center" }}>
                <h2
                  style={{
                    fontSize: "clamp(2.2rem, 3.8vw, 3.1rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: "#101D35",
                    margin: "0 0 1.5rem",
                  }}
                >
                  {nextTitle}
                </h2>
                <ScrollFillParagraph text={nextDescription} progress={nextFillProgress} />
              </div>
            ) : (
              nextSection
            )}
          </div>
        </motion.div>

        {thirdTitle && (
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: thirdOpacity,
            }}
          >
            <motion.div
              style={{
                width: "100%",
                padding: "0 1.5rem",
                scale: thirdTitleScale,
                y: thirdTitleY,
                position: "relative",
                zIndex: 2,
              }}
            >
              <AlternatingLetterHeading text={thirdTitle} progress={thirdProgress} />
            </motion.div>
            {thirdGrid && (
              <motion.div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  opacity: gridOpacity,
                  scale: gridScale,
                  y: gridY,
                  padding: "0 clamp(1rem, 2.5vw, 2rem)",
                  maxWidth: "1440px",
                  margin: "0 auto",
                }}
              >
                {thirdGrid}
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function SlideInText({ text }: { text: string }) {
  const words = text.split(" ");
  let charIndex = 0;
  return (
    <p className="sd-hero-tagline-text" aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
          {word.split("").map((char, cIdx) => {
            const idx = charIndex++;
            return (
              <motion.span
                key={cIdx}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.025, ease: "easeOut" }}
                style={{ display: "inline-block" }}
                aria-hidden="true"
              >
                {char}
              </motion.span>
            );
          })}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Thin brand-coloured bar that fills as the page scrolls */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${Math.min(1, p)})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="sd-progress" ref={ref} aria-hidden="true" />;
}

/** Adds the "in" class once the element scrolls into view */
export function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "up" | "left" | "fade";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) return el.classList.add("in");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`sd-reveal sd-${variant} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Number that counts up when visible */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(reduced() ? to : 0);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return setN(to), undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1300);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <strong ref={ref}>{n}</strong>;
}

/** Card with a soft light that follows the cursor */
export function Spotlight({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`sd-spot ${className}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}

/** Image that drifts slightly against the scroll */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const onScroll = () => {
      const el = ref.current;
      if (el) el.style.transform = `translateY(${Math.min(60, window.scrollY * 0.08)}px) scale(1.08)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div ref={ref} className="sd-parallax">
      {children}
    </div>
  );
}

/** Sticky section tabs that highlight the section being read */
export function SectionTabs({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="sd-tabs-inner" aria-label="On this page">
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} className={active === i.id ? "on" : ""}>
          {i.label}
        </a>
      ))}
    </nav>
  );
}

/** 3D tilt with a moving glare, for hero imagery */
export function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transition = "transform .08s linear";
    el.style.transform = `perspective(1100px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform .8s cubic-bezier(.2,.7,.2,1)";
    el.style.transform = "perspective(1100px) rotateX(0) rotateY(0)";
  };
  return (
    <div ref={ref} className="sd-tilt" onMouseMove={move} onMouseLeave={leave}>
      {children}
      <span className="sd-glare" aria-hidden="true" />
    </div>
  );
}

/** Button wrapper that is gently pulled toward the cursor */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={ref}
      className="sd-mag"
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el || reduced()) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "translate(0,0)";
      }}
    >
      {children}
    </span>
  );
}

const ICONS = { rocket: Rocket, code: Code2, test: SearchCheck, deploy: CloudUpload };

export type Stage = {
  title: string;
  sub: string;
  desc: string;
  icon: keyof typeof ICONS;
  does: string[];
  output: string;
};

/** Interactive delivery lifecycle: auto-advances, click to jump, hover to pause */
export function ProcessExplorer({ stages }: { stages: Stage[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const cur = stages[i];
  const Icon = ICONS[cur.icon];
  return (
    <div
      className={`sd-ex ${paused ? "paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="sd-ex-list" role="tablist" aria-label="Delivery stages">
        {stages.map((s, idx) => {
          const I = ICONS[s.icon];
          const on = idx === i;
          return (
            <button
              key={s.title}
              role="tab"
              aria-selected={on}
              className={`sd-ex-tab ${on ? "on" : ""} ${idx < i ? "done" : ""}`}
              onClick={() => setI(idx)}
            >
              <span className="sd-ex-ic">{idx < i ? <Check size={18} strokeWidth={3} /> : <I size={18} />}</span>
              <span className="sd-ex-txt">
                <b>{s.title}</b>
                <small>{s.sub}</small>
              </span>
              {on && (
                <i
                  key={`${i}-bar`}
                  className="sd-ex-bar"
                  onAnimationEnd={() => setI((v) => (v + 1) % stages.length)}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="sd-ex-panel" role="tabpanel" key={i}>
        <span className="sd-ex-mark" aria-hidden="true">
          {i + 1}
        </span>
        <div className="sd-ex-head">
          <span className="sd-ex-big">
            <Icon size={26} strokeWidth={1.8} />
          </span>
          <div>
            <h3>{cur.title}</h3>
            <p className="sd-ex-sub">{cur.sub}</p>
          </div>
        </div>
        <p className="sd-ex-desc">{cur.desc}</p>
        <ul>
          {cur.does.map((d, k) => (
            <li key={d} style={{ animationDelay: `${0.12 + k * 0.08}s` }}>
              <Check size={16} strokeWidth={3} />
              {d}
            </li>
          ))}
        </ul>
        <div className="sd-ex-out">
          <span>You get</span>
          {cur.output}
        </div>
      </div>
    </div>
  );
}

/** Accessible accordion with animated height */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="sd-faq">
      {items.map((it, idx) => {
        const on = open === idx;
        return (
          <div key={idx} className={`sd-faq-item ${on ? "on" : ""}`}>
            <h3>
              <button
                aria-expanded={on}
                aria-controls={`faq-${idx}`}
                onClick={() => setOpen(on ? null : idx)}
              >
                <span>{it.q}</span>
                <span className="sd-faq-plus">
                  <Plus size={18} />
                </span>
              </button>
            </h3>
            <div id={`faq-${idx}`} className="sd-faq-body" role="region">
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}