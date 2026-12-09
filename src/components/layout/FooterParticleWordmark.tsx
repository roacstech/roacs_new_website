"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

const PALETTE = [
  "#ED1918",
  "#DC2626",
  "#EF4444",
  "#F87171",
  "#B91C1C",
];

export function FooterParticleWordmark() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let particles: Particle[] = [];
    let hasAssembled = false;
    const mouse = { x: -9999, y: -9999, radius: 65 };

    const initParticles = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(Math.floor(rect.width), 320);
      const h = Math.max(Math.floor(rect.height), 120);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen canvas to sample /logos/roacs-logo.png pixels & colors
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = "/logos/roacs-logo.png";
      img.onload = () => {
        const offscreen = document.createElement("canvas");
        offscreen.width = w;
        offscreen.height = h;
        const offCtx = offscreen.getContext("2d");
        if (!offCtx) return;

        const targetH = Math.min(h * 0.85, 145);
        const aspect = img.width / Math.max(img.height, 1);
        const targetW = Math.min(targetH * aspect, w * 0.72);
        const drawH = targetW / aspect;
        const offsetX = (w - targetW) / 2;
        const offsetY = (h - drawH) / 2;

        offCtx.clearRect(0, 0, w, h);
        offCtx.drawImage(img, offsetX, offsetY, targetW, drawH);

        const imageData = offCtx.getImageData(0, 0, w, h).data;
        const gap = w < 640 ? 3 : 4;
        const nextParticles: Particle[] = [];

        for (let y = 0; y < h; y += gap) {
          for (let x = 0; x < w; x += gap) {
            const idx = (y * w + x) * 4;
            const r = imageData[idx];
            const g = imageData[idx + 1];
            const b = imageData[idx + 2];
            const a = imageData[idx + 3];
            if (a > 120) {
              nextParticles.push({
                x: hasAssembled ? x : x + (Math.random() - 0.5) * 260,
                y: hasAssembled ? y : y + (Math.random() - 0.5) * 180,
                originX: x,
                originY: y,
                vx: 0,
                vy: 0,
                size: w < 640 ? 1.7 : 2.1,
                color: `rgb(${r}, ${g}, ${b})`,
              });
            }
          }
        }

        particles = nextParticles;
      };
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          const push = force * 5;
          p.vx -= Math.cos(angle) * push;
          p.vy -= Math.sin(angle) * push;
        }

        if (hasAssembled) {
          // Spring back to origin
          p.vx += (p.originX - p.x) * 0.07;
          p.vy += (p.originY - p.y) * 0.07;
        }

        // Damping
        p.vx *= 0.82;
        p.vy *= 0.82;

        p.x += p.vx;
        p.y += p.vy;

        // Subtle 3D scale boost when displaced
        const disp = Math.sqrt(
          (p.x - p.originX) * (p.x - p.originX) +
            (p.y - p.originY) * (p.y - p.originY)
        );
        const scale = 1 + Math.min(disp * 0.025, 0.85);
        const s = p.size * scale;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    initParticles();
    animate();

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          hasAssembled = true;
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", initParticles);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener("resize", initParticles);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      style={{
        width: "100%",
        paddingTop: "1.5rem",
        paddingBottom: "1rem",
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label="ROACS"
        style={{
          width: "100%",
          height: "clamp(110px, 16vw, 190px)",
          display: "block",
          cursor: "crosshair",
        }}
      />
    </div>
  );
}
