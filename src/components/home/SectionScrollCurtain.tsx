"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface SectionScrollCurtainProps {
  children: React.ReactNode;
  /** Background color or CSS gradient of the preceding section */
  prevBackground: string;
  /** Subtle vertical architectural grid line theme matching the preceding section */
  lineTheme?: "light" | "dark";
  /** Stacking order so each section cleanly layers */
  zIndex?: number;
}

const SPRING_CONFIG = {
  stiffness: 260,
  damping: 34,
  mass: 0.35,
} as const;

/**
 * Wraps a home-page section with a Metajive-style staggered 4-column
 * "half-half" scroll curtain at its top edge. As the section scrolls up into
 * view, the columns retract at staggered rates and snap flush before reaching
 * the header. Does not set `overflow: hidden` on the wrapper so inner sticky
 * elements remain functional.
 */
export function SectionScrollCurtain({
  children,
  prevBackground,
  lineTheme = "light",
  zIndex = 2,
}: SectionScrollCurtainProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "start 0.18"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  // Staggered column retractions:
  // Left main column leads, left gutter follows, right main column lags ("half-half"),
  // right gutter finishes last so the top edge settles completely clean.
  const leftGutterScaleY = useTransform(smoothProgress, [0.14, 0.7], [1, 0]);
  const leftMainScaleY = useTransform(smoothProgress, [0.02, 0.56], [1, 0]);
  const rightMainScaleY = useTransform(smoothProgress, [0.24, 0.84], [1, 0]);
  const rightGutterScaleY = useTransform(smoothProgress, [0.36, 0.98], [1, 0]);

  const columns = [
    {
      key: "left-gutter",
      left: "0%",
      width: "6%",
      bgPos: "0 0",
      scaleY: leftGutterScaleY,
    },
    {
      key: "left-main",
      left: "6%",
      width: "44%",
      bgPos: "-6vw 0",
      scaleY: leftMainScaleY,
    },
    {
      key: "right-main",
      left: "50%",
      width: "44%",
      bgPos: "-50vw 0",
      scaleY: rightMainScaleY,
    },
    {
      key: "right-gutter",
      left: "94%",
      width: "6%",
      bgPos: "-94vw 0",
      scaleY: rightGutterScaleY,
    },
  ];

  return (
    <div
      ref={wrapperRef}
      style={{
        position: "relative",
        zIndex,
      }}
    >
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: -1,
            left: 0,
            right: 0,
            height: "clamp(110px, 16vh, 175px)",
            zIndex: 40,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          {columns.map((col) => (
            <motion.div
              key={col.key}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: col.left,
                width: col.width,
                background: prevBackground,
                backgroundSize: "100vw 100%",
                backgroundPosition: col.bgPos,
                transformOrigin: "top center",
                scaleY: col.scaleY,
                willChange: "transform",
              }}
            />
          ))}
        </div>
      )}

      {children}
    </div>
  );
}
