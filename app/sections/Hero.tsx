"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, Code2, Terminal, Sparkles } from "lucide-react";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".hero-badge",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
        .fromTo(
          ".hero-title",
          { y: 50, opacity: 0, rotateX: 45 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          ".hero-subtitle",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ".hero-cta",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          ".hero-stats",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
          "-=0.3"
        );

      // Floating animation for decorative elements
      gsap.to(".float-element", {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden"
    >
      {/* Decorative floating elements */}
      <div className="float-element absolute top-20 left-10 md:left-20 text-blue-500/20">
        <Code2 size={60} />
      </div>
      <div className="float-element absolute bottom-32 right-10 md:right-20 text-cyan-500/20">
        <Terminal size={50} />
      </div>
      <div className="float-element absolute top-40 right-20 md:right-40 text-emerald-500/20">
        <Sparkles size={40} />
      </div>

      <div ref={textRef} className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-medium text-white/80">
            Available for opportunities
          </span>
        </div>

        <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-bold font-[family-name:var(--font-space)] leading-tight mb-6">
          <span className="block text-white">Kaushik Das</span>
          <span className="block text-gradient mt-2">Full Stack Engineer</span>
        </h1>

        <p className="hero-subtitle text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          I architect scalable web applications from frontend to backend. 
          Specializing in React ecosystems, Node.js microservices, and immersive 3D web experiences.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#projects"
            className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all hover:scale-105 glow"
            data-cursor-hover
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full glass text-white font-semibold hover:bg-white/10 transition-all hover:scale-105"
            data-cursor-hover
          >
            Get In Touch
          </a>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="hero-stats text-center">
            <div className="text-3xl md:text-4xl font-bold text-gradient">3+</div>
            <div className="text-sm text-white/50 mt-1">Years Exp.</div>
          </div>
          <div className="hero-stats text-center">
            <div className="text-3xl md:text-4xl font-bold text-gradient">15+</div>
            <div className="text-sm text-white/50 mt-1">Projects</div>
          </div>
          <div className="hero-stats text-center">
            <div className="text-3xl md:text-4xl font-bold text-gradient">9.68</div>
            <div className="text-sm text-white/50 mt-1">CGPA</div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce"
        data-cursor-hover
      >
        <ArrowDown size={24} />
      </a>
    </section>
  );
}