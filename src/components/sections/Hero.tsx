"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { profile, stats } from "@/lib/data";
import RotatingWords from "@/components/RotatingWords";
import SmoothLink from "@/components/SmoothLink";
import AmbientBackdrop from "@/components/AmbientBackdrop";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <AmbientBackdrop />,
});

function shouldUseScrollNarrative() {
  if (typeof window === "undefined") return false;
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !window.matchMedia("(pointer: coarse)").matches
  );
}

function subscribeScrollNarrative(onStoreChange: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer: coarse)");
  const handler = () => onStoreChange();
  reduced.addEventListener("change", handler);
  coarse.addEventListener("change", handler);
  return () => {
    reduced.removeEventListener("change", handler);
    coarse.removeEventListener("change", handler);
  };
}

function getScrollNarrativeSnapshot() {
  return shouldUseScrollNarrative();
}

function getScrollNarrativeServerSnapshot() {
  return false;
}

function stageLabel(progress: number) {
  if (progress < 0.26) return "Architecture overview";
  if (progress < 0.5) return "API gateway layer";
  if (progress < 0.72) return "Services & cache";
  return "Data pipeline";
}

function HeroScrollHint({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const opacity = useTransform(scrollProgress, [0, 0.1, 0.18], [1, 1, 0]);
  const y = useTransform(scrollProgress, [0, 0.18], [0, 10]);

  return (
    <motion.div
      className="hero-scroll-hint"
      style={{ opacity, y }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6 }}
    >
      <span>Scroll to explore</span>
      <ChevronDown className="size-4 text-accent-soft" aria-hidden />
    </motion.div>
  );
}

function HeroScrollStage({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const [label, setLabel] = useState("Architecture overview");
  const opacity = useTransform(scrollProgress, [0.06, 0.14, 0.88, 0.98], [0, 1, 1, 0]);

  useMotionValueEvent(scrollProgress, "change", (value) => {
    setLabel(stageLabel(value));
  });

  return (
    <motion.p className="hero-scroll-stage" style={{ opacity }} aria-live="polite">
      {label}
    </motion.p>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollNarrative = useSyncExternalStore(
    subscribeScrollNarrative,
    getScrollNarrativeSnapshot,
    getScrollNarrativeServerSnapshot,
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const contentY = useTransform(scrollYProgress, [0, 0.55, 1], [0, -36, -72]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.42, 0.82], [1, 0.82, 0.45]);

  return (
    <section
      ref={sectionRef}
      id="top"
      tabIndex={-1}
      className={`relative isolate border-b border-line ${
        scrollNarrative ? "min-h-[240dvh]" : "min-h-[100dvh]"
      }`}
    >
      <div className="sticky top-0 h-[100dvh] min-h-[100dvh] overflow-hidden px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <HeroScene scrollProgress={scrollNarrative ? scrollYProgress : undefined} />

        <motion.div
          className="relative z-[1] mx-auto flex h-full max-w-6xl flex-col justify-end"
          style={scrollNarrative ? { y: contentY, opacity: contentOpacity } : undefined}
        >
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
            <div>
              <motion.p
                className="section-label mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                Full Stack Software Engineer
              </motion.p>

              <motion.h1
                className="font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[1.08] font-semibold tracking-tight text-foreground"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7 }}
              >
                Building reliable systems
                <br />
                <span className="text-foreground">that </span>
                <RotatingWords />
              </motion.h1>

              <motion.p
                className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.6 }}
              >
                I&apos;m {profile.name} — 4+ years shipping production web apps across
                React, Node.js, and NestJS. From API architecture to polished UI.
              </motion.p>

              <motion.div
                className="mt-10 flex flex-wrap items-center gap-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                <SmoothLink
                  href="#work"
                  className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-[transform,box-shadow] hover:shadow-[0_8px_28px_rgba(180,83,9,0.35)]"
                >
                  View my work
                  <ArrowRight className="size-4" />
                </SmoothLink>
                <SmoothLink
                  href="#contact"
                  className="magnetic-btn inline-flex items-center gap-2 rounded-full border border-line bg-elevated/80 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-[border-color,transform] hover:border-accent/40"
                >
                  Get in touch
                </SmoothLink>
              </motion.div>

              <motion.div
                className="mt-8 flex items-center gap-2 text-sm text-muted"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05, duration: 0.5 }}
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-2 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent-2" />
                </span>
                Open to opportunities
                <span className="text-line">·</span>
                <MapPin className="size-3.5" />
                {profile.location}
              </motion.div>
            </div>

            <motion.div
              className="paper-card relative overflow-hidden p-8 md:p-10"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.7 }}
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-accent/8 blur-2xl"
                aria-hidden
              />
              <p className="font-mono text-xs tracking-widest text-muted uppercase">
                At a glance
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl font-semibold text-foreground md:text-4xl">
                      {stat.value}
                      {stat.suffix}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="section-divider mt-8" />
              <div className="mt-6 grid gap-3 text-sm text-muted">
                <p>
                  <span className="font-medium text-foreground">Stack</span> — React,
                  Next.js, Node.js, NestJS
                </p>
                <p>
                  <span className="font-medium text-foreground">Focus</span> —
                  Microfrontends, performance, API design
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {scrollNarrative && (
          <>
            <HeroScrollHint scrollProgress={scrollYProgress} />
            <HeroScrollStage scrollProgress={scrollYProgress} />
          </>
        )}
      </div>
    </section>
  );
}
