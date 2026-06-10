"use client";

import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import gsap from "gsap";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { scrollProgress } = useSelector((state: RootState) => state.portfolio);

  useEffect(() => {
    if (barRef.current) {
      gsap.to(barRef.current, {
        scaleX: scrollProgress / 100,
        duration: 0.15,
        ease: "power2.out",
      });
    }
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        left: `${scrollProgress}%`,
        duration: 0.15,
        ease: "power2.out",
      });
    }
  }, [scrollProgress]);

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-white/[0.04]">
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-[#c9a96e] via-[#e8d5b0] to-[#c9a96e]"
        style={{ transform: "scaleX(0)" }}
      />
      <div
        ref={glowRef}
        className="absolute top-0 w-8 h-[2px] -translate-x-1/2 bg-[#e8d5b0] blur-sm"
        style={{ left: "0%" }}
      />
    </div>
  );
}
