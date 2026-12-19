"use client";

import { useEffect, useRef } from "react";

const TARGET_SELECTOR =
  'a, button, [role="button"], [data-cursor-target], .insights-editorial-link, .edial-v2-cta';
const TEXT_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"]';

const IDLE_SIZE = 34;
const TARGET_PADDING = 6;
const LERP = 0.22;

export function TargetCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReducedMotion) {
      return;
    }

    const dotEl = dotRef.current;
    const reticleEl = reticleRef.current;
    if (!dotEl || !reticleEl) return;

    document.documentElement.classList.add("has-target-cursor");

    let rafId = 0;
    let visible = false;
    let pressed = false;
    let hoveredTarget: Element | null = null;

    const mouse = { x: -100, y: -100 };
    const reticle = {
      x: -100,
      y: -100,
      w: IDLE_SIZE,
      h: IDLE_SIZE,
    };

    const setVisibility = (show: boolean) => {
      if (visible === show) return;
      visible = show;
      const opacity = show ? "1" : "0";
      dotEl.style.opacity = opacity;
      reticleEl.style.opacity = opacity;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest(TEXT_INPUT_SELECTOR)) {
        setVisibility(false);
        return;
      }

      if (!visible) {
        reticle.x = mouse.x - IDLE_SIZE / 2;
        reticle.y = mouse.y - IDLE_SIZE / 2;
      }
      setVisibility(true);

      const target = el?.closest(TARGET_SELECTOR) ?? null;
      if (target !== hoveredTarget) {
        hoveredTarget = target;
        reticleEl.dataset.locked = target ? "true" : "false";
      }
    };

    const onMouseDown = () => {
      pressed = true;
      dotEl.dataset.pressed = "true";
    };

    const onMouseUp = () => {
      pressed = false;
      dotEl.dataset.pressed = "false";
    };

    const onMouseLeave = () => {
      hoveredTarget = null;
      reticleEl.dataset.locked = "false";
      setVisibility(false);
      document.documentElement.classList.remove("has-target-cursor");
    };

    const onDocumentEnter = (e: MouseEvent) => {
      document.documentElement.classList.add("has-target-cursor");
      onMouseMove(e);
    };

    const onWindowFocus = () => {
      if (document.documentElement.matches(":hover")) {
        document.documentElement.classList.add("has-target-cursor");
        setVisibility(true);
      }
    };

    const render = () => {
      // Instant 1:1 tracking for the center dot so clicking feels crisp
      const dotScale = pressed ? 0.72 : 1;
      dotEl.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;

      let goalX = mouse.x - IDLE_SIZE / 2;
      let goalY = mouse.y - IDLE_SIZE / 2;
      let goalW = IDLE_SIZE;
      let goalH = IDLE_SIZE;

      if (hoveredTarget && hoveredTarget.isConnected) {
        const rect = hoveredTarget.getBoundingClientRect();
        // Avoid locking onto giant full-page containers
        if (rect.width > 0 && rect.height > 0 && rect.width < window.innerWidth * 0.85) {
          goalX = rect.left - TARGET_PADDING;
          goalY = rect.top - TARGET_PADDING;
          goalW = rect.width + TARGET_PADDING * 2;
          goalH = rect.height + TARGET_PADDING * 2;
        }
      }

      reticle.x += (goalX - reticle.x) * LERP;
      reticle.y += (goalY - reticle.y) * LERP;
      reticle.w += (goalW - reticle.w) * LERP;
      reticle.h += (goalH - reticle.h) * LERP;

      reticleEl.style.transform = `translate3d(${reticle.x}px, ${reticle.y}px, 0)`;
      reticleEl.style.width = `${reticle.w}px`;
      reticleEl.style.height = `${reticle.h}px`;

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onDocumentEnter);
    window.addEventListener("blur", onMouseLeave);
    window.addEventListener("focus", onWindowFocus);

    rafId = requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove("has-target-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onDocumentEnter);
      window.removeEventListener("blur", onMouseLeave);
      window.removeEventListener("focus", onWindowFocus);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="target-cursor-root">
      <div ref={reticleRef} className="target-cursor-reticle" data-locked="false">
        <span className="target-cursor-corner target-cursor-tl" />
        <span className="target-cursor-corner target-cursor-tr" />
        <span className="target-cursor-corner target-cursor-bl" />
        <span className="target-cursor-corner target-cursor-br" />
      </div>
      <div ref={dotRef} className="target-cursor-dot" data-pressed="false" />
    </div>
  );
}
