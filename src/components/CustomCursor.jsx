"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const isCoarse =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse) return;

    document.body.classList.add("cursor-none-desktop");

    let rafId;
    const mouse = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let hovering = false;
    let visible = false;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) {
        trail.x = e.clientX;
        trail.y = e.clientY;
        visible = true;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = "1";
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;
      hovering = Boolean(
        target.closest("a, button, [role='button'], input, textarea, select")
      );
    };

    const onMouseLeave = () => {
      visible = false;
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (dotRef.current) dotRef.current.style.opacity = "0";
    };

    const tick = () => {
      trail.x += (mouse.x - trail.x) * 0.18;
      trail.y += (mouse.y - trail.y) * 0.18;

      if (ringRef.current && visible) {
        const scale = hovering ? 1.65 : 1;
        ringRef.current.style.opacity = "1";
        ringRef.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("cursor-none-desktop");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 w-7 h-7 rounded-full border border-white mix-blend-difference pointer-events-none z-[100] opacity-0 transition-opacity duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white mix-blend-difference pointer-events-none z-[100] opacity-0 will-change-transform"
      />
    </>
  );
}
