"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CELESTIAL_BODIES } from "../lib/planets";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2 });

      tl.fromTo(".hero-line", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power4.out" })
        .fromTo(".hero-meta", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.7, stagger: 0.08 }, "-=0.5")
        .fromTo(".hero-scroll", { opacity: 0 }, { opacity: 1, duration: 0.5 }, "-=0.2");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="hero" className="relative min-h-screen flex items-center section-padding overflow-hidden z-10 pointer-events-none">
      <div className="hero-panel relative w-full max-w-xl pt-28 pb-24 pointer-events-none">
        <div className="hero-meta flex items-center gap-3 mb-8">
          <span className="px-2 py-1 rounded border border-[#ff9500]/20 bg-[#ff9500]/5 text-[9px] font-mono uppercase tracking-[0.35em] text-[#ffaa44]">
            Solar System Online
          </span>
          <span className="text-[10px] font-mono text-white/25 tracking-widest">5 WORLDS</span>
        </div>

        <h1 className="mb-6">
          <span className="hero-line block text-[clamp(2.5rem,7vw,4.5rem)] font-[family-name:var(--font-space)] font-medium leading-[1.05] text-white tracking-tight">
            Kaushik Das
          </span>
          <span className="hero-line block text-sm md:text-base font-mono text-[#60a5fa]/70 mt-4 tracking-wide">
            Full Stack Engineer · Orbital Architect
          </span>
        </h1>

        <p className="hero-line text-base text-white/40 leading-relaxed mb-10 max-w-md font-light">
          Click the Sun or any planet in the solar system to enter its world — each celestial body
          holds a different chapter of my journey, with its own atmosphere and weather.
        </p>

        <div className="hero-meta grid grid-cols-2 gap-2 mb-10 max-w-sm">
          {CELESTIAL_BODIES.map((b) => (
            <div key={b.id} className="flex items-center gap-2 px-2 py-1.5">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: b.color, boxShadow: `0 0 6px ${b.color}66` }} />
              <span className="text-[9px] font-mono text-white/30 tracking-wide">
                {b.name} · {b.sectionLabel}
              </span>
            </div>
          ))}
        </div>

        <div className="hero-meta grid grid-cols-3 gap-4 py-5 border-y border-white/[0.04] max-w-sm">
          {[
            { val: "3+", label: "Years" },
            { val: "15+", label: "Projects" },
            { val: "9.68", label: "CGPA" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-xl font-mono text-[#ffaa44]">{s.val}</div>
              <div className="text-[8px] uppercase tracking-[0.3em] text-white/20 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll absolute bottom-10 left-8 flex items-center gap-3 text-white/20">
        <span className="text-[8px] uppercase tracking-[0.4em] font-mono">Click a planet to begin</span>
        <div className="w-8 h-px bg-gradient-to-r from-[#60a5fa]/40 to-transparent" />
      </div>
    </section>
  );
}
