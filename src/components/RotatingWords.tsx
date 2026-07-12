"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const words = ["scale.", "ship.", "perform."];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function RotatingWords() {
  const [index, setIndex] = useState(0);
  const [reducedMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 2800);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <span className="italic text-accent">
        {words[0]}
      </span>
    );
  }

  return (
    <span className="relative inline-flex min-w-[9.5ch] italic text-accent">
      <span className="sr-only">scale, ship, perform</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          aria-hidden
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
