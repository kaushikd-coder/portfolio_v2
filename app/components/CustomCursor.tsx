"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const move = (e: MouseEvent) => {
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.5, ease: "power3.out" });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.12, ease: "power2.out" });
      if (document.body.dataset.planetHover) {
        gsap.to(ring, { scale: 2.2, duration: 0.2 });
      } else if (!document.querySelector(":hover[data-cursor-hover]")) {
        gsap.to(ring, { scale: 1, duration: 0.2 });
      }
    };

    const onEnter = () => {
      gsap.to(dot, { scale: 0, duration: 0.2 });
      gsap.to(ring, { scale: 1.8, duration: 0.35, ease: "power3.out" });
    };

    const onLeave = () => {
      gsap.to(dot, { scale: 1, duration: 0.2 });
      gsap.to(ring, { scale: 1, duration: 0.35, ease: "power3.out" });
    };

    window.addEventListener("mousemove", move);

    const els = document.querySelectorAll("a, button, [data-cursor-hover]");
    els.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      els.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 pointer-events-none z-[9999] hidden md:flex items-center justify-center"
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <div className="cursor-ring w-full h-full rounded-full border-2 border-[#60a5fa]/50" />
      </div>

      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1 h-1 pointer-events-none z-[9999] hidden md:block"
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <div className="w-full h-full rounded-full bg-[#ffaa44]" />
      </div>
    </>
  );
}
