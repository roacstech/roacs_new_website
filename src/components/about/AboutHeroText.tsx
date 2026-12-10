"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/common/Button";
import { ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;
const HEADLINE_WORDS = "We build the systems your business runs on.".split(" ");

export function AboutHeroText() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      <h1
        className="ab-h1"
        style={{
          display: "flex",
          flexWrap: "wrap",
          columnGap: "0.24em",
          rowGap: "0.05em",
        }}
      >
        {HEADLINE_WORDS.map((word, idx) => (
          <motion.span
            key={`${idx}-${word}`}
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                : { opacity: 0, scale: 1.22, filter: "blur(10px)" }
            }
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{
              duration: 0.65,
              delay: idx * 0.08,
              ease: EASE,
            }}
            style={{ display: "inline-block" }}
          >
            {word}
          </motion.span>
        ))}
      </h1>

      <motion.p
        className="ab-lead"
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.5, ease: EASE }}
      >
        Roacs Corporation is a software engineering and IT consulting company. We design and run platforms,
        cloud infrastructure, and automation for organizations in India, the United States, and beyond.
      </motion.p>

      <motion.div
        className="ab-actions"
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.65, ease: EASE }}
      >
        <Button href="/contact" variant="primary" icon={<ArrowRight size={16} />}>
          Talk to our team
        </Button>
        <Button href="/services" variant="secondary">
          Explore services
        </Button>
      </motion.div>
    </div>
  );
}

export function AboutHeroDiagram({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.figure
      className="ab-diagram"
      style={{ margin: 0 }}
      initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 90 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.95, delay: 0.3, ease: EASE }}
    >
      {children}
    </motion.figure>
  );
}
