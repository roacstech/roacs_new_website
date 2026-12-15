"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function ProductsCtaThree({ children }: { children: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = wrapRef.current;
    if (!canvas || !container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const width = container.clientWidth || 1000;
    const height = container.clientHeight || 320;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 2.6, 11.5);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const vertexShader = `
      uniform float uTime;
      uniform vec2 uMouse;
      varying vec2 vUv;
      varying float vWave;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float w1 = sin(pos.x * 0.45 + uTime * 1.15 + uMouse.x * 1.4) * 0.65;
        float w2 = cos(pos.y * 0.7 - uTime * 0.9 + uMouse.y * 1.1) * 0.45;
        float w3 = sin((pos.x - pos.y) * 0.35 + uTime * 0.65) * 0.35;
        pos.z += w1 + w2 + w3;
        vWave = pos.z;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const fragmentShader = `
      varying vec2 vUv;
      varying float vWave;

      void main() {
        vec3 cobalt = vec3(0.145, 0.388, 0.922);  // #2563EB
        vec3 ice = vec3(0.576, 0.773, 0.992);     // #93C5FD
        vec3 crimson = vec3(0.929, 0.098, 0.094); // #ED1918

        float t = clamp((vWave + 1.4) / 2.8, 0.0, 1.0);
        vec3 col = mix(cobalt, ice, smoothstep(0.25, 0.75, t));
        col = mix(col, crimson, smoothstep(0.58, 1.0, vUv.x * 0.65 + t * 0.35) * 0.72);

        float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x)
                       * smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
        gl_FragColor = vec4(col, edgeFade * 0.24);
      }
    `;

    const geometry = new THREE.PlaneGeometry(26, 10, 72, 28);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      wireframe: true,
    });

    const auroraMesh = new THREE.Mesh(geometry, material);
    auroraMesh.rotation.x = -0.85;
    auroraMesh.position.set(0, -1.5, 0);
    scene.add(auroraMesh);

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener("mousemove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = () => {
      if (!reducedMotion) {
        uniforms.uTime.value += 0.016;
        uniforms.uMouse.value.x += (targetX - uniforms.uMouse.value.x) * 0.05;
        uniforms.uMouse.value.y += (targetY - uniforms.uMouse.value.y) * 0.05;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="material-cta-card"
      style={{
        position: "relative",
        overflow: "hidden",
        marginTop: "4.5rem",
        backgroundColor: "var(--color-primary-navy)",
        color: "#FFFFFF",
        borderRadius: "var(--radius-lg)",
        padding: "clamp(2rem, 5vw, 3.5rem) clamp(1.25rem, 4vw, 2.5rem)",
        textAlign: "center",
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
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(11, 16, 32, 0.82) 0%, rgba(11, 16, 32, 0.42) 58%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      <div style={{ position: "relative", zIndex: 2 }}>{children}</div>
    </div>
  );
}
