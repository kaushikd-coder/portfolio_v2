"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParallaxLayer } from "../components/ParallaxLayer";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2 });

      tl.fromTo(".hero-line", { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power4.out" })
        .fromTo(".hero-meta", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }, "-=0.6")
        .fromTo(".hero-cta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.4")
        .fromTo(".hero-scroll", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.2");

      if (bgTextRef.current) {
        gsap.to(bgTextRef.current, {
          y: 200,
          ease: "none",
          scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1.5 },
        });
      }

      gsap.to(".hero-content", {
        y: -80,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1 },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-end pb-20 md:pb-28 section-padding overflow-hidden"
    >
      <ParallaxLayer speed={40} direction="down" className="absolute top-32 right-0 md:right-20">
        <div className="w-64 h-64 md:w-96 md:h-96 rounded-full bg-[#7c6aed]/[0.04] blur-3xl" />
      </ParallaxLayer>

      <div ref={bgTextRef} className="parallax-bg-text top-1/4 -left-10 md:left-10">
        ENGINEER
      </div>

      <div className="hero-content relative z-10 max-w-7xl mx-auto w-full">
        <div className="hero-meta flex items-center gap-6 mb-8 md:mb-12">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-white/40 font-mono">
              Available Worldwide
            </span>
          </div>
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-[#c9a96e]/30 to-transparent" />
          <span className="text-[10px] font-mono text-white/20">2026</span>
        </div>

        <h1 className="mb-8 md:mb-12">
          <span className="hero-line block text-[clamp(3.5rem,12vw,10rem)] font-[family-name:var(--font-display)] leading-[0.9] text-[#f5f0e8]">
            Kaushik
          </span>
          <span className="hero-line block text-[clamp(3.5rem,12vw,10rem)] font-[family-name:var(--font-display)] italic leading-[0.9] text-shimmer">
            Das
          </span>
        </h1>

        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-end">
          <div className="md:col-span-7">
            <p className="hero-line text-lg md:text-xl text-white/40 leading-relaxed max-w-xl font-light">
              Full Stack Engineer crafting cinematic digital experiences —
              from immersive frontends to bulletproof backend architectures.
            </p>
          </div>

          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="hero-meta grid grid-cols-3 gap-4 border-t border-white/[0.06] pt-6">
              {[
                { val: "3+", label: "Years" },
                { val: "15+", label: "Projects" },
                { val: "9.68", label: "CGPA" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl md:text-3xl font-[family-name:var(--font-display)] text-[#c9a96e]">{s.val}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/25 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="hero-cta flex flex-wrap gap-4">
              <a href="#projects" className="btn-cinema-primary" data-cursor-hover data-cursor-text="Explore">
                <span className="relative z-10">View Work</span>
              </a>
              <a href="#contact" className="btn-cinema" data-cursor-hover data-cursor-text="Connect">
                <span className="relative z-10">Get in Touch</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/20 hover:text-[#c9a96e]/60 transition-colors"
        data-cursor-hover
      >
        <span className="text-[9px] uppercase tracking-[0.4em] font-mono">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#c9a96e]/40 to-transparent animate-pulse" />
      </a>
    </section>
  );
}
