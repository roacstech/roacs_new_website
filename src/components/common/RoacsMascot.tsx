"use client";

import React, { useEffect, useRef, useState } from "react";

interface RoacsMascotProps {
  /** Render size in px (default 76 for launcher, 34 for header avatar) */
  size?: number;
  /** Disable cursor tracking & idle float (e.g. when reduced motion is preferred) */
  reduceMotion?: boolean;
  /** Compact mode for the chat header avatar (subtle gaze, no floor shadow) */
  compact?: boolean;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

export function RoacsMascot({
  size = 76,
  reduceMotion = false,
  compact = false,
}: RoacsMascotProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const visorRef = useRef<SVGGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const earsBackRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Target gaze normalized [-1, 1] and smoothed state
  const targetRef = useRef({ gx: 0, gy: 0, lastMove: 0 });
  const stateRef = useRef({
    gx: 0,
    gy: 0,
    headRx: 0,
    headRy: 0,
    headRz: 0,
    eyeX: 0,
    eyeY: 0,
    visorX: 0,
    visorY: 0,
    hoverBoost: 0,
  });

  // Blink scheduler (3–6s random interval + occasional double-blink)
  const triggerBlink = useRef<() => void>(() => {});

  useEffect(() => {
    if (reduceMotion) return;

    let timerA: ReturnType<typeof setTimeout> | undefined;
    let timerB: ReturnType<typeof setTimeout> | undefined;
    let nextTimer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const doBlink = (allowDouble = true) => {
      if (cancelled) return;
      setIsBlinking(true);
      timerA = setTimeout(() => {
        if (cancelled) return;
        setIsBlinking(false);

        if (allowDouble && Math.random() < 0.28) {
          timerB = setTimeout(() => {
            if (cancelled) return;
            setIsBlinking(true);
            timerA = setTimeout(() => {
              if (!cancelled) setIsBlinking(false);
            }, 115);
          }, 130);
        }
      }, 125);
    };

    triggerBlink.current = () => doBlink(false);

    const scheduleNext = () => {
      const delay = 3000 + Math.random() * 3000; // 3s to 6s
      nextTimer = setTimeout(() => {
        doBlink(true);
        scheduleNext();
      }, delay);
    };

    scheduleNext();

    return () => {
      cancelled = true;
      if (timerA) clearTimeout(timerA);
      if (timerB) clearTimeout(timerB);
      if (nextTimer) clearTimeout(nextTimer);
    };
  }, [reduceMotion]);

  // Pointer tracking + 60fps requestAnimationFrame organic interpolation
  useEffect(() => {
    if (reduceMotion) return;

    const isTouchOnly = window.matchMedia("(pointer: coarse)").matches;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const normX = clamp((e.clientX - cx) / Math.max(window.innerWidth * 0.42, 280), -1, 1);
      const normY = clamp((e.clientY - cy) / Math.max(window.innerHeight * 0.42, 280), -1, 1);

      targetRef.current.gx = normX;
      targetRef.current.gy = normY;
      targetRef.current.lastMove = performance.now();
    };

    if (!isTouchOnly) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const s = stateRef.current;
      const t = targetRef.current;
      const timeSec = now * 0.001;

      // Subtle organic idle micro-drift when user hasn't moved cursor recently or on touch
      const idleSeconds = (now - t.lastMove) * 0.001;
      const idleFactor = isTouchOnly || t.lastMove === 0 ? 1 : clamp((idleSeconds - 2.5) * 0.5, 0, 0.35);

      const desiredGx = t.gx + Math.sin(timeSec * 0.9) * 0.14 * idleFactor;
      const desiredGy = t.gy + Math.cos(timeSec * 0.7) * 0.1 * idleFactor;

      // Exponential smoothing for organic, non-mechanical character motion
      const gazeEase = 1 - Math.exp(-8.5 * dt);
      const headEase = 1 - Math.exp(-5.2 * dt);

      s.gx = lerp(s.gx, desiredGx, gazeEase);
      s.gy = lerp(s.gy, desiredGy, gazeEase);

      // Head turns smoothly toward cursor; eyes lead slightly further for realism
      const maxRy = compact ? 16 : 24;
      const maxRx = compact ? 12 : 18;
      s.headRy = lerp(s.headRy, s.gx * maxRy, headEase);
      s.headRx = lerp(s.headRx, -s.gy * maxRx, headEase);
      s.headRz = lerp(s.headRz, s.gx * (compact ? 3 : 5.5), headEase);

      // Visor & eye parallax inside the 3D sphere
      s.visorX = lerp(s.visorX, s.gx * 3.6, gazeEase);
      s.visorY = lerp(s.visorY, s.gy * 2.6, gazeEase);

      s.eyeX = lerp(s.eyeX, s.gx * 5.8, gazeEase);
      s.eyeY = lerp(s.eyeY, s.gy * 4.4, gazeEase);

      // Gentle floating & breathing
      const floatY = compact ? Math.sin(timeSec * 2.1) * 1.1 : Math.sin(timeSec * 2.0) * 3.4;
      const idleTilt = Math.sin(timeSec * 1.15) * 1.6;
      const hoverScale = lerp(s.hoverBoost, isHovered ? 1 : 0, 1 - Math.exp(-10 * dt));
      s.hoverBoost = hoverScale;

      if (headRef.current) {
        const scale = 1 + hoverScale * 0.015;
        headRef.current.style.transform =
          `perspective(520px) translate3d(0, ${floatY - hoverScale * 1.5}px, 0) ` +
          `rotateX(${s.headRx}deg) rotateY(${s.headRy}deg) rotateZ(${s.headRz + idleTilt}deg) scale(${scale})`;
      }

      if (visorRef.current) {
        visorRef.current.setAttribute(
          "transform",
          `translate(${s.visorX.toFixed(2)}, ${s.visorY.toFixed(2)})`
        );
      }

      if (eyesRef.current) {
        eyesRef.current.setAttribute(
          "transform",
          `translate(${s.eyeX.toFixed(2)}, ${s.eyeY.toFixed(2)})`
        );
      }

      if (earsBackRef.current) {
        // Opposite micro-parallax on ears/antennas reinforces 3D depth
        earsBackRef.current.setAttribute(
          "transform",
          `translate(${(-s.visorX * 0.45).toFixed(2)}, ${(-s.visorY * 0.35).toFixed(2)})`
        );
      }

      if (shadowRef.current && !compact) {
        const shadowScale = 1 - floatY * 0.025;
        const shadowOpacity = 0.24 - floatY * 0.012;
        shadowRef.current.style.transform = `scale(${shadowScale.toFixed(3)})`;
        shadowRef.current.style.opacity = `${clamp(shadowOpacity, 0.12, 0.32).toFixed(3)}`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (!isTouchOnly) {
        window.removeEventListener("pointermove", onPointerMove);
      }
    };
  }, [reduceMotion, compact, isHovered]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (!reduceMotion) {
      triggerBlink.current();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const uid = compact ? "rcb-m-c" : "rcb-m-f";

  return (
    <div
      ref={rootRef}
      className={`rcb-mascot ${compact ? "is-compact" : ""} ${isHovered ? "is-hovered" : ""}`}
      style={{ width: size, height: size }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={headRef} className="rcb-mascot-head">
        <svg
          viewBox="0 0 120 120"
          width={size}
          height={size}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            {/* Ceramic 3D Head Shading */}
            <radialGradient id={`${uid}-shell`} cx="36%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="48%" stopColor="#F1F5F9" />
              <stop offset="82%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </radialGradient>

            {/* Glossy Obsidian Visor */}
            <radialGradient id={`${uid}-visor`} cx="35%" cy="28%" r="75%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="55%" stopColor="#090E1C" />
              <stop offset="100%" stopColor="#040711" />
            </radialGradient>

            {/* Visor Top Glass Reflection */}
            <linearGradient id={`${uid}-shine`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            {/* Eye Glow Filter */}
            <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation={isHovered ? "3.2" : "2.1"} result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Layer 1: Ears & Antennas (with opposite 3D parallax) */}
          <g ref={earsBackRef}>
            {/* Left Antenna */}
            <path
              d="M19 52 L16 32 C15.8 30 18.8 29.5 19.6 31.5 L25 48 Z"
              fill="#E2E8F0"
              stroke="#94A3B8"
              strokeWidth="0.9"
            />
            {/* Right Antenna */}
            <path
              d="M101 52 L104 32 C104.2 30 101.2 29.5 100.4 31.5 L95 48 Z"
              fill="#E2E8F0"
              stroke="#94A3B8"
              strokeWidth="0.9"
            />
            {/* Left Ear Pod + Crimson Accent */}
            <ellipse cx="19" cy="62" rx="7.5" ry="13.5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />
            <ellipse cx="20.5" cy="62" rx="4.5" ry="9.5" fill="#F8FAFC" stroke="#ED1918" strokeWidth="1.6" />
            {/* Right Ear Pod + Crimson Accent */}
            <ellipse cx="101" cy="62" rx="7.5" ry="13.5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />
            <ellipse cx="99.5" cy="62" rx="4.5" ry="9.5" fill="#F8FAFC" stroke="#ED1918" strokeWidth="1.6" />
          </g>

          {/* Layer 2: Main 3D Ceramic White Head */}
          <rect
            x="20"
            y="22"
            width="80"
            height="76"
            rx="38"
            fill={`url(#${uid}-shell)`}
          />
          {/* Subtle top specular highlight */}
          <ellipse cx="52" cy="31" rx="22" ry="6" fill="#FFFFFF" opacity="0.65" />

          {/* Layer 3: Curved Obsidian Glass Visor */}
          <g ref={visorRef}>
            <rect
              x="29"
              y="36"
              width="62"
              height="48"
              rx="22"
              fill={`url(#${uid}-visor)`}
              stroke="#334155"
              strokeWidth="1.2"
            />
            {/* Curved glass sheen */}
            <path
              d="M35 44 C46 38, 72 38, 84 44 C78 52, 42 52, 35 44 Z"
              fill={`url(#${uid}-shine)`}
            />

            {/* Layer 4: Independent Glowing Eyes (Track + Blink) */}
            <g ref={eyesRef} filter={`url(#${uid}-glow)`}>
              <g
                className={`rcb-mascot-eyes ${isBlinking ? "is-blinking" : ""}`}
                style={{ transformOrigin: "60px 60px" }}
              >
                {/* Left Eye */}
                <rect
                  x="41"
                  y="51"
                  width="12.5"
                  height="18"
                  rx="6.25"
                  fill={isHovered ? "#93C5FD" : "#60A5FA"}
                />
                <ellipse cx="45" cy="55.5" rx="2.2" ry="3.2" fill="#EFF6FF" opacity="0.85" />

                {/* Right Eye */}
                <rect
                  x="66.5"
                  y="51"
                  width="12.5"
                  height="18"
                  rx="6.25"
                  fill={isHovered ? "#93C5FD" : "#60A5FA"}
                />
                <ellipse cx="70.5" cy="55.5" rx="2.2" ry="3.2" fill="#EFF6FF" opacity="0.85" />
              </g>
            </g>
          </g>
        </svg>
      </div>

      {!compact && <div ref={shadowRef} className="rcb-mascot-shadow" aria-hidden="true" />}
    </div>
  );
}
