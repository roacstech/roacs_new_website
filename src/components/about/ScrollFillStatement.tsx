"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from "framer-motion";

interface ScrollFillStatementProps {
  text: string;
}

function ScrollChar({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const color = useTransform(progress, range, ["rgba(16, 29, 53, 0.22)", "#101D35"]);

  return (
    <motion.span style={{ color }}>
      {char}
    </motion.span>
  );
}

export function ScrollFillStatement({ text }: ScrollFillStatementProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "center 0.35"],
  });

  if (shouldReduceMotion) {
    return (
      <p
        className="ab-statement"
        style={{
          fontFamily: '"Space Grotesk", var(--font-heading), sans-serif',
          color: "#101D35",
        }}
      >
        {text}
      </p>
    );
  }

  const chars = text.split("");
  const total = chars.length;

  return (
    <p
      ref={containerRef}
      className="ab-statement"
      style={{
        fontFamily: '"Space Grotesk", var(--font-heading), sans-serif',
      }}
    >
      {chars.map((char, idx) => {
        const start = idx / total;
        const end = Math.min(1, start + 1 / total);
        return (
          <ScrollChar
            key={`${idx}-${char}`}
            char={char}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
