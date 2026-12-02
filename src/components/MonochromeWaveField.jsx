"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle cursor-reactive monochrome wave field rendered on a background canvas.
 * Pauses automatically when off-screen or when reduced motion is preferred.
 */
export default function MonochromeWaveField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    let time = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      vx: 0,
      vy: 0,
      active: false,
      strength: 0,
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x >= -120 && x <= rect.width + 120 && y >= -120 && y <= rect.height + 120) {
        if (!pointer.active) {
          pointer.smoothX = x;
          pointer.smoothY = y;
        }
        pointer.vx = x - pointer.x;
        pointer.vy = y - pointer.y;
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer tracking and interaction strength
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.12;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.12;
      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.08;

      const lineCount = 20;
      const stepX = 18;
      const radius = Math.min(280, Math.max(180, width * 0.22));
      const radiusSq = radius * radius;

      for (let i = 0; i < lineCount; i++) {
        const progress = i / (lineCount - 1);
        const baseY = height * (0.14 + progress * 0.74);

        // Soft vertical fade near top and bottom edges
        const edgeFade = Math.sin(progress * Math.PI);
        const alpha = 0.035 + edgeFade * 0.075;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;

        for (let x = 0; x <= width + stepX; x += stepX) {
          // Calm ambient harmonic wave
          const ambient =
            Math.sin(x * 0.0042 + time * 0.9 + i * 0.45) * 9 +
            Math.cos(x * 0.0021 - time * 0.55 + i * 0.28) * 5;

          // Cursor proximity ripple
          let cursorOffset = 0;
          if (pointer.strength > 0.005) {
            const dx = x - pointer.smoothX;
            const dy = baseY - pointer.smoothY;
            const distSq = dx * dx + dy * dy;

            if (distSq < radiusSq) {
              const dist = Math.sqrt(distSq);
              const falloff = Math.pow(1 - dist / radius, 2);
              const ripple = Math.sin(dist * 0.045 - time * 3.4) * 14;
              const push = (dy >= 0 ? 1 : -1) * 26 * falloff;
              cursorOffset = (push + ripple * falloff) * pointer.strength;
            }
          }

          const y = baseY + ambient + cursorOffset;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }
    };

    const tick = () => {
      if (isVisible) {
        time += 0.014;
        drawFrame();
      }
      rafId = requestAnimationFrame(tick);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(canvas);

    if (reducedMotion) {
      drawFrame();
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
