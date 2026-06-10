"use client";

import { useRef, ReactNode } from "react";
import { useParallax } from "../hooks/useParallax";

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  direction?: "up" | "down" | "left" | "right";
  scale?: number;
}

export function ParallaxLayer({
  children,
  className = "",
  speed = 60,
  direction = "up",
  scale,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  const y = direction === "up" ? speed : direction === "down" ? -speed : 0;
  const x = direction === "left" ? speed : direction === "right" ? -speed : 0;

  useParallax(ref, { y, x, scale, scrub: 1.2 });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
