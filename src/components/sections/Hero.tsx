"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import { profile, stats } from "@/lib/data";
import RotatingWords from "@/components/RotatingWords";
import SmoothLink from "@/components/SmoothLink";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  return (
    <section
      id="top"
      tabIndex={-1}
      className="relative overflow-hidden border-b border-line px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24"
    >
      <HeroScene />

      <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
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
    </section>
  );
}
