"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesEditorialHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="What We Do — Custom Software Engineering"
      className="services-edhero-section"
    >
      <div className="services-edhero-container">
        {/* Top Giant Muted Display Title (Behind Centerpiece) */}
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="services-edhero-bg-title"
        >
          Custom Software
        </motion.h1>

        {/* Center 3D Sculpture + Overlapping Frosted Glass Callouts */}
        <div className="services-edhero-stage">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            animate={
              shouldReduceMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1, y: [0, -8, 0] }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.6 }
                : {
                    opacity: { duration: 0.8, ease: EASE },
                    scale: { duration: 0.8, ease: EASE },
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  }
            }
            className="services-edhero-sculpture-wrap"
          >
            <Image
              src="/images/services/services-hero-sculpture.jpg"
              alt="Roacs Enterprise Software Engineering Sculpture"
              fill
              priority
              quality={95}
              sizes="(max-width: 768px) 280px, 400px"
              className="services-edhero-sculpture-img"
            />
          </motion.div>

          {/* Left Frosted Glass Card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
            className="services-edhero-card services-edhero-card-left"
          >
            <p>
              Systems engineered for how your business actually runs.
            </p>
          </motion.div>

          {/* Right Frosted Glass Card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: EASE }}
            className="services-edhero-card services-edhero-card-right"
          >
            <p>
              Clear scope.
              <br />
              Weekly sprints.
            </p>
          </motion.div>
        </div>

        {/* Bottom Bold + Muted Editorial Statement */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="services-edhero-bottom"
        >
          <p className="services-edhero-bottom-primary">
            engineering for enterprises
          </p>
          <p className="services-edhero-bottom-secondary">
            that outgrew off-the-shelf tools
          </p>
        </motion.div>
      </div>
    </section>
  );
}
