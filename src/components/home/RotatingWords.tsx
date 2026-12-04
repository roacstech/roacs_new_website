"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export type RotatingWordVariant = "word-rotate" | "flip-words" | "text-loop";

interface RotatingWordsProps {
  words: string[];
  variant: RotatingWordVariant;
  durationMs?: number;
  color?: string;
}

export function RotatingWords({
  words,
  variant,
  durationMs = 2400,
  color = "#EE1719",
}: RotatingWordsProps) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, durationMs);
    return () => clearInterval(id);
  }, [words.length, durationMs]);

  const currentWord = words[index];

  if (shouldReduceMotion) {
    return <span style={{ color }}>{currentWord}</span>;
  }

  // 1. Magic UI WordRotate: vertical slide-and-fade
  if (variant === "word-rotate") {
    return (
      <span
        style={{
          display: "inline-flex",
          overflow: "hidden",
          verticalAlign: "bottom",
          color,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={currentWord}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -28 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "inline-block" }}
          >
            {currentWord}
          </motion.span>
        </AnimatePresence>
      </span>
    );
  }

  // 2. Aceternity UI FlipWords: letter-by-letter spring + subtle blur
  if (variant === "flip-words") {
    return (
      <span
        style={{
          display: "inline-block",
          position: "relative",
          color,
        }}
      >
        <AnimatePresence mode="popLayout">
          <motion.span
            key={currentWord}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: -26,
              filter: "blur(6px)",
              scale: 1.15,
              position: "absolute",
              left: 0,
              top: 0,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            style={{ display: "inline-block", whiteSpace: "nowrap" }}
          >
            {currentWord.split("").map((letter, idx) => (
              <motion.span
                key={`${currentWord}-${idx}`}
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  delay: idx * 0.035,
                  duration: 0.28,
                }}
                style={{ display: "inline-block" }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </span>
    );
  }

  // 3. Motion Primitives TextLoop: clean vertical loop with smooth inline width layout
  return (
    <motion.span
      layout
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "inline-flex",
        overflow: "hidden",
        verticalAlign: "bottom",
        color,
        textShadow: "none",
      }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={currentWord}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "inline-block",
            whiteSpace: "nowrap",
            textShadow: "none",
          }}
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
