"use client";

import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxOptions {
  y?: number;
  x?: number;
  scale?: number;
  rotate?: number;
  scrub?: number | boolean;
  start?: string;
  end?: string;
}

export function useParallax(
  ref: RefObject<HTMLElement | null>,
  options: ParallaxOptions = {}
) {
  const { y = 80, x = 0, scale, rotate, scrub = 1, start = "top bottom", end = "bottom top" } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const anim: gsap.TweenVars = { ease: "none", scrollTrigger: { trigger: el, start, end, scrub } };
    if (y) anim.y = y;
    if (x) anim.x = x;
    if (scale) anim.scale = scale;
    if (rotate) anim.rotate = rotate;

    const tween = gsap.to(el, anim);
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, y, x, scale, rotate, scrub, start, end]);
}
