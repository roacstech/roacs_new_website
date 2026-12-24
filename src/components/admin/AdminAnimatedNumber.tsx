"use client";

import React, { useEffect, useRef, useState } from "react";

export function AnimatedMetricNumber({
  value,
  durationMs = 2200,
  formatter,
}: {
  value: number;
  durationMs?: number;
  formatter?: (val: number) => string;
}) {
  const [display, setDisplay] = useState(0);
  const prevTargetRef = useRef(0);

  useEffect(() => {
    const startVal = prevTargetRef.current === value ? 0 : prevTargetRef.current;
    prevTargetRef.current = value;
    const startTime = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 2.6);
      const current = startVal + (value - startVal) * eased;
      setDisplay(progress >= 1 ? value : current);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  const rounded = Math.round(display);
  return (
    <span style={{ fontVariantNumeric: "tabular-nums" }}>
      {formatter ? formatter(rounded) : rounded.toLocaleString("en-US")}
    </span>
  );
}
