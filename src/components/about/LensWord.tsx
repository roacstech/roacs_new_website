"use client";

import React, { useRef, useState } from "react";

interface LensWordProps {
  text: string;
  fillColor: string;
  ringColor: string;
}

export function LensWord({ text, fillColor, ringColor }: LensWordProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <span
      ref={ref}
      className={`ab-mv-word ab-lens-wrap ${pos.active ? "is-active" : ""}`}
      aria-hidden
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      style={
        {
          "--lx": `${pos.x}px`,
          "--ly": `${pos.y}px`,
        } as React.CSSProperties
      }
    >
      <span className="ab-lens-outline">{text}</span>
      <span
        className="ab-lens-fill"
        style={{ color: fillColor }}
      >
        {text}
      </span>
      <span
        className="ab-lens-ring"
        style={{ borderColor: ringColor }}
      />
    </span>
  );
}
