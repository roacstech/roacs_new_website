"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { Container } from "@/components/common/Container";

interface WaveRibbonSpec {
  amp: number;
  freq: number;
  speed: number;
  phase: number;
  yOffset: number;
  width: number;
  color: string;
  alpha: number;
}

const WAVE_RIBBONS: WaveRibbonSpec[] = [
  { amp: 48, freq: 0.0022, speed: 0.72, phase: 0.0, yOffset: 0.56, width: 26, color: "59, 130, 246", alpha: 0.24 },
  { amp: 40, freq: 0.0028, speed: 0.9, phase: 1.1, yOffset: 0.52, width: 18, color: "129, 140, 248", alpha: 0.34 },
  { amp: 54, freq: 0.0019, speed: -0.64, phase: 2.2, yOffset: 0.62, width: 32, color: "147, 51, 234", alpha: 0.22 },
  { amp: 34, freq: 0.0033, speed: 1.05, phase: 0.6, yOffset: 0.48, width: 12, color: "196, 181, 253", alpha: 0.38 },
  { amp: 44, freq: 0.0025, speed: -0.82, phase: 3.1, yOffset: 0.58, width: 22, color: "225, 29, 72", alpha: 0.24 },
  { amp: 30, freq: 0.0036, speed: 1.18, phase: 4.4, yOffset: 0.54, width: 9, color: "244, 114, 182", alpha: 0.3 },
  { amp: 52, freq: 0.0021, speed: 0.58, phase: 5.1, yOffset: 0.64, width: 28, color: "56, 189, 248", alpha: 0.18 },
  { amp: 38, freq: 0.003, speed: -0.95, phase: 1.8, yOffset: 0.5, width: 14, color: "237, 25, 24", alpha: 0.2 },
  { amp: 26, freq: 0.004, speed: 1.32, phase: 2.7, yOffset: 0.55, width: 6, color: "224, 231, 255", alpha: 0.36 },
  { amp: 46, freq: 0.0024, speed: 0.78, phase: 3.9, yOffset: 0.6, width: 20, color: "168, 85, 247", alpha: 0.26 },
  { amp: 32, freq: 0.0031, speed: -0.7, phase: 0.3, yOffset: 0.46, width: 10, color: "96, 165, 250", alpha: 0.3 },
  { amp: 42, freq: 0.0027, speed: 0.88, phase: 2.0, yOffset: 0.66, width: 16, color: "251, 113, 133", alpha: 0.22 },
];

export function ProductsWaveBanner() {
  const shouldReduceMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPlayingRef = useRef(true);
  const timeRef = useRef(0);

  useEffect(() => {
    isPlayingRef.current = isPlaying && !shouldReduceMotion;
  }, [isPlaying, shouldReduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w <= 0 || h <= 0) return;

      // Deep cosmic navy-purple canvas backdrop
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#050412");
      bg.addColorStop(0.5, "#0B0724");
      bg.addColorStop(1, "#140822");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "screen";

      for (let i = 0; i < WAVE_RIBBONS.length; i++) {
        const rib = WAVE_RIBBONS[i];
        const baseY = h * rib.yOffset;
        const step = Math.max(10, Math.round(w / 95));

        // Soft glow pass + core strand pass
        for (let pass = 0; pass < 2; pass++) {
          ctx.beginPath();
          for (let x = -20; x <= w + 20; x += step) {
            const waveA = Math.sin(x * rib.freq + t * rib.speed + rib.phase);
            const waveB = Math.cos(x * rib.freq * 0.62 - t * rib.speed * 0.65 + i);
            const envelope = 0.55 + 0.45 * Math.sin((x / w) * Math.PI);
            const y = baseY + (waveA * 0.72 + waveB * 0.28) * (rib.amp * 1.45) * envelope;
            if (x === -20) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }

          if (pass === 0) {
            ctx.strokeStyle = `rgba(${rib.color}, ${rib.alpha * 0.35})`;
            ctx.lineWidth = rib.width * 2.1;
          } else {
            ctx.strokeStyle = `rgba(${rib.color}, ${rib.alpha})`;
            ctx.lineWidth = rib.width * 0.65;
          }
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.stroke();
        }
      }

      // Subtle vertical blend into black at very top edge and dark base
      ctx.globalCompositeOperation = "source-over";
      const topFade = ctx.createLinearGradient(0, 0, 0, h * 0.28);
      topFade.addColorStop(0, "rgba(0, 0, 0, 0.75)");
      topFade.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = topFade;
      ctx.fillRect(0, 0, w, h * 0.28);
    };

    resize();
    drawFrame(timeRef.current);

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isPlayingRef.current) {
        timeRef.current += dt * 1.15;
        drawFrame(timeRef.current);
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      aria-label="Roacs AI & Platform Engineering Highlight"
      style={{
        backgroundColor: "#000000",
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        minHeight: "calc(100svh - 70px)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Solid Black Band with Periwinkle-Indigo Headline + Play/Pause Toggle */}
      <div
        style={{
          backgroundColor: "#000000",
          paddingTop: "clamp(3rem, 5.5vw, 4.75rem)",
          paddingBottom: "clamp(2.25rem, 4vw, 3.25rem)",
          position: "relative",
        }}
      >
        <Container wide>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "2rem",
              flexWrap: "wrap",
            }}
          >
            <h1
              className="wave-banner-shimmer-text"
              style={{
                fontFamily: "var(--font-heading), sans-serif",
                fontSize: "clamp(2.25rem, 4.8vw, 4.25rem)",
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                maxWidth: "1080px",
                margin: 0,
                animationPlayState: isPlaying && !shouldReduceMotion ? "running" : "paused",
              }}
            >
              Intelligent platforms built
              <br />
              for modern enterprises
            </h1>

            {!shouldReduceMotion && (
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? "Pause background motion" : "Play background motion"}
                title={isPlaying ? "Pause wave motion" : "Play wave motion"}
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(255, 255, 255, 0.22)",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  color: "#FFFFFF",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "background-color 0.2s ease, border-color 0.2s ease",
                }}
              >
                {isPlaying ? <Pause size={14} strokeWidth={2.4} /> : <Play size={14} strokeWidth={2.4} />}
              </button>
            )}
          </div>
        </Container>
      </div>

      {/* Lower Moving Wave Video/Canvas Band extending cleanly to fill first screen */}
      <div
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          minHeight: "clamp(300px, 38vh, 460px)",
          display: "flex",
          alignItems: "center",
          borderTop: "1px solid rgba(255, 255, 255, 0.07)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "block",
            pointerEvents: "none",
          }}
        />

        {/* Subtle legibility gradient behind right-aligned copy */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(5, 4, 18, 0.05) 0%, rgba(5, 4, 18, 0.42) 45%, rgba(5, 4, 18, 0.56) 100%)",
            pointerEvents: "none",
          }}
        />

        <Container wide style={{ position: "relative", zIndex: 2, paddingTop: "2.5rem", paddingBottom: "2.5rem" }}>
          <div
            style={{
              maxWidth: "560px",
              marginLeft: "auto",
              paddingRight: "clamp(0px, 4vw, 3.5rem)",
            }}
          >
            <p
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: "clamp(1.15rem, 1.8vw, 1.52rem)",
                fontWeight: 400,
                lineHeight: 1.55,
                color: "#FFFFFF",
                margin: 0,
                textShadow: "0 2px 16px rgba(0, 0, 0, 0.55)",
              }}
            >
              Roacs Corporation transforms deep engineering expertise into specialized software and AI systems built for dependable, scalable results.
            </p>
          </div>
        </Container>
      </div>

      <style>{`
        .wave-banner-shimmer-text {
          background-image: linear-gradient(
            90deg,
            #7E88B5 0%,
            #7E88B5 26%,
            #A5B4FC 38%,
            #F0ABFC 48%,
            #93C5FD 58%,
            #7E88B5 72%,
            #7E88B5 100%
          );
          background-size: 240% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          animation: waveTextColorShift 4.5s ease-in-out infinite;
        }
        @keyframes waveTextColorShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </section>
  );
}
