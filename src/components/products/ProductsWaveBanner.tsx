"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { Container } from "@/components/common/Container";

interface WaveColorPalette {
  rgb: string;
  freqScale: number;
  phaseOffset: number;
}

const WAVE_PALETTES: WaveColorPalette[] = [
  { rgb: "129, 140, 248", freqScale: 0.92, phaseOffset: 0.0 },
  { rgb: "103, 232, 249", freqScale: 1.15, phaseOffset: 1.4 },
  { rgb: "244, 114, 182", freqScale: 0.85, phaseOffset: 2.8 },
  { rgb: "253, 186, 116", freqScale: 1.08, phaseOffset: 4.1 },
  { rgb: "167, 139, 250", freqScale: 1.24, phaseOffset: 5.3 },
  { rgb: "225, 29, 72", freqScale: 0.98, phaseOffset: 0.7 },
];

const NUM_WAVE_LAYERS = 18;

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

      // Deep rich indigo-violet obsidian backdrop
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#040413");
      bg.addColorStop(0.5, "#0B0724");
      bg.addColorStop(1, "#160824");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Sort layers back-to-front by continuous depth d (0 = horizon, 1 = front camera)
      const layers: { d: number; idx: number }[] = [];
      for (let i = 0; i < NUM_WAVE_LAYERS; i++) {
        const d = (i / NUM_WAVE_LAYERS + t * 0.085) % 1;
        layers.push({ d, idx: i });
      }
      layers.sort((a, b) => a.d - b.d);

      const step = Math.max(12, Math.round(w / 90));

      for (const { d, idx } of layers) {
        const palette = WAVE_PALETTES[idx % WAVE_PALETTES.length];
        // Depth fade: emerge softly in background, peak mid-front, dissolve cleanly before passing camera
        const depthAlpha =
          d < 0.18
            ? d / 0.18
            : d > 0.84
            ? Math.max(0, (1 - d) / 0.16)
            : 1;
        if (depthAlpha <= 0.01) continue;

        // Perspective scaling as wave sweeps from top-center background down toward foreground
        const persp = 0.52 + d * 1.15;
        const baseY = h * (0.34 + d * 0.28);
        const amp = h * (0.32 + d * 0.30);
        const baseFreq = (0.0046 / persp) * palette.freqScale;
        const waveDrift = t * 0.95 + palette.phaseOffset + d * 3.4;

        const points: [number, number][] = [];
        for (let x = -24; x <= w + 24; x += step) {
          const nx = x - w * 0.5;
          const s1 = Math.sin(nx * baseFreq + waveDrift);
          const s2 = Math.sin(nx * baseFreq * 1.72 - t * 0.68 + idx * 0.9);
          const s3 = Math.cos(nx * baseFreq * 0.52 + d * 5.2 - t * 0.45);
          const y = baseY + (s1 * 0.54 + s2 * 0.3 + s3 * 0.16) * amp;
          points.push([x, y]);
        }

        // Translucent silk curtain fill beneath the approaching wave crest
        ctx.globalCompositeOperation = "screen";
        const curtainGrad = ctx.createLinearGradient(0, baseY - amp, 0, h);
        curtainGrad.addColorStop(0, `rgba(${palette.rgb}, ${(0.14 * depthAlpha).toFixed(3)})`);
        curtainGrad.addColorStop(0.55, `rgba(${palette.rgb}, ${(0.05 * depthAlpha).toFixed(3)})`);
        curtainGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.beginPath();
        ctx.moveTo(points[0][0], h + 10);
        for (let p = 0; p < points.length; p++) {
          ctx.lineTo(points[p][0], points[p][1]);
        }
        ctx.lineTo(points[points.length - 1][0], h + 10);
        ctx.closePath();
        ctx.fillStyle = curtainGrad;
        ctx.fill();

        // Outer soft luminous ribbon pass + crisp core filament
        for (let pass = 0; pass < 2; pass++) {
          ctx.beginPath();
          for (let p = 0; p < points.length; p++) {
            const [px, py] = points[p];
            if (p === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          if (pass === 0) {
            ctx.strokeStyle = `rgba(${palette.rgb}, ${(0.18 * depthAlpha).toFixed(3)})`;
            ctx.lineWidth = (10 + d * 18);
          } else {
            ctx.strokeStyle = `rgba(${palette.rgb}, ${(0.46 * depthAlpha).toFixed(3)})`;
            ctx.lineWidth = (2.2 + d * 4.5);
          }
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.stroke();
        }
      }

      // Subtle edge blending without a harsh black strip
      ctx.globalCompositeOperation = "source-over";
      const topFade = ctx.createLinearGradient(0, 0, 0, h * 0.08);
      topFade.addColorStop(0, "rgba(11, 7, 36, 0.35)");
      topFade.addColorStop(1, "rgba(11, 7, 36, 0)");
      ctx.fillStyle = topFade;
      ctx.fillRect(0, 0, w, h * 0.08);
    };

    resize();
    drawFrame(timeRef.current);

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isPlayingRef.current) {
        timeRef.current += dt * 0.35;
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
        backgroundColor: "#FFFFFF",
        color: "#101D35",
        position: "relative",
        overflow: "hidden",
        minHeight: "calc(100svh - 70px)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top White Editorial Header Band with Animated Gradient Headline + Play/Pause Toggle */}
      <div
        style={{
          background: "radial-gradient(ellipse at top right, #F1F5FF 0%, #FFFFFF 62%)",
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
                  border: "1px solid rgba(16, 29, 53, 0.22)",
                  backgroundColor: "rgba(16, 29, 53, 0.05)",
                  color: "#101D35",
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
          overflow: "hidden",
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
            filter: "blur(5.5px)",
            transform: "scale(1.04)",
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
                fontFamily: 'var(--font-bona-nova), Georgia, serif',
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
            #101D35 0%,
            #101D35 26%,
            #4338CA 38%,
            #A81010 48%,
            #2563EB 58%,
            #101D35 72%,
            #101D35 100%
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
