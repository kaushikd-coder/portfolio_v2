"use client";

import { useRef, useCallback } from "react";
import gsap from "gsap";

interface MagnifyTextProps {
  text: string;
  className?: string;
  active?: boolean;
}

export function MagnifyText({ text, className = "", active = false }: MagnifyTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  const resetLetters = useCallback(() => {
    const chars = containerRef.current?.querySelectorAll("[data-mag-char]");
    if (!chars) return;
    gsap.to(chars, {
      scale: 1,
      y: 0,
      opacity: 1,
      color: active ? "#c9a96e" : "rgba(255,255,255,0.4)",
      duration: 0.35,
      ease: "power3.out",
      stagger: 0.01,
    });
  }, [active]);

  const handleMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const chars = containerRef.current?.querySelectorAll("[data-mag-char]");
    if (!chars) return;

    chars.forEach((char) => {
      const el = char as HTMLElement;
      if (el.textContent === "\u00A0") return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const dist = Math.abs(e.clientX - centerX);
      const influence = Math.max(rect.width * 0.55, 10);
      const t = Math.max(0, 1 - dist / influence);

      const scale = 1 + t * 1.1;
      const y = -t * 4;
      const opacity = 0.35 + t * 0.65;
      const color = t > 0.15
        ? active
          ? `rgba(232, 213, 176, ${0.6 + t * 0.4})`
          : `rgba(245, 240, 232, ${0.5 + t * 0.5})`
        : active
          ? "rgba(201, 169, 110, 0.7)"
          : "rgba(255, 255, 255, 0.35)";

      gsap.to(el, {
        scale,
        y,
        opacity,
        color,
        duration: 0.08,
        ease: "power2.out",
        overwrite: true,
      });
    });
  };

  return (
    <span
      ref={containerRef}
      className={`inline-flex ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={resetLetters}
    >
      {text.split("").map((char, i) => {
        const isSpace = char === " ";
        return (
          <span
            key={`${char}-${i}`}
            data-mag-char
            className={`inline-block origin-bottom will-change-transform ${
              isSpace ? "w-[0.4em]" : ""
            }`}
            style={{
              color: active ? "rgba(201, 169, 110, 0.7)" : "rgba(255, 255, 255, 0.35)",
            }}
          >
            {isSpace ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
}
