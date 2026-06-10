"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Code2, Layout, Server, Wrench } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const skillsData = {
  languages: ["JavaScript", "TypeScript", "HTML", "CSS", "Java"],
  frontend: ["React.js", "Next.js", "Redux", "Zustand", "Tailwind CSS"],
  backend: ["Node.js", "NestJS", "Express.js", "MongoDB"],
  tools: ["Git", "GitHub", "Docker", "AWS", "Heroku", "Vercel"],
};

const categories = [
  {
    key: "languages",
    name: "Languages",
    items: skillsData.languages,
    icon: Code2,
    accent: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.4)",
    gradient: "from-blue-500/20 via-blue-500/5 to-transparent",
    border: "border-blue-500/30",
    text: "text-blue-400",
    pill: "bg-blue-500/15 text-blue-300 border-blue-500/25 hover:bg-blue-500/25 hover:border-blue-400/50",
    orbitDuration: 38,
    orbitRadius: 140,
  },
  {
    key: "frontend",
    name: "Frontend",
    items: skillsData.frontend,
    icon: Layout,
    accent: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.4)",
    gradient: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    border: "border-cyan-500/30",
    text: "text-cyan-400",
    pill: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25 hover:bg-cyan-500/25 hover:border-cyan-400/50",
    orbitDuration: 32,
    orbitRadius: 185,
  },
  {
    key: "backend",
    name: "Backend",
    items: skillsData.backend,
    icon: Server,
    accent: "#10b981",
    glow: "rgba(16, 185, 129, 0.4)",
    gradient: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    pill: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/25 hover:border-emerald-400/50",
    orbitDuration: 44,
    orbitRadius: 230,
  },
  {
    key: "tools",
    name: "Tools & Platforms",
    items: skillsData.tools,
    icon: Wrench,
    accent: "#8b5cf6",
    glow: "rgba(139, 92, 246, 0.4)",
    gradient: "from-purple-500/20 via-purple-500/5 to-transparent",
    border: "border-purple-500/30",
    text: "text-purple-400",
    pill: "bg-purple-500/15 text-purple-300 border-purple-500/25 hover:bg-purple-500/25 hover:border-purple-400/50",
    orbitDuration: 50,
    orbitRadius: 275,
  },
];

const allSkills = categories.flatMap((cat) =>
  cat.items.map((skill) => ({ skill, accent: cat.accent, glow: cat.glow }))
);

function SkillConstellation({ activeCategory }: { activeCategory: string | null }) {
  return (
    <div className="skills-constellation relative h-[340px] md:h-[420px] w-full">
      {/* Perspective grid */}
      <div className="skills-grid-plane absolute inset-0 opacity-40" />

      {/* Radial glow pulses */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="skills-pulse-ring w-32 h-32 rounded-full border border-blue-500/20" />
        <div className="skills-pulse-ring skills-pulse-ring-delay w-48 h-48 rounded-full border border-cyan-500/15" />
        <div className="skills-pulse-ring skills-pulse-ring-delay-2 w-64 h-64 rounded-full border border-purple-500/10" />
      </div>

      {/* Center core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="skills-core relative w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 via-cyan-500/20 to-purple-500/30 blur-sm" />
          <div className="relative w-full h-full rounded-full border border-white/20 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center">
            <span className="text-[10px] md:text-xs text-white/40 uppercase tracking-[0.2em]">Stack</span>
            <span className="text-xl md:text-2xl font-bold font-[family-name:var(--font-space)] text-gradient">
              {allSkills.length}
            </span>
            <span className="text-[10px] text-white/40">skills</span>
          </div>
        </div>
      </div>

      {/* Orbiting rings */}
      {categories.map((cat) => {
        const isActive = activeCategory === null || activeCategory === cat.key;
        return (
          <div
            key={cat.key}
            className="skills-orbit absolute top-1/2 left-1/2"
            style={{
              width: cat.orbitRadius * 2,
              height: cat.orbitRadius * 2,
              animationDuration: `${cat.orbitDuration}s`,
              opacity: isActive ? 1 : 0.25,
              transition: "opacity 0.5s ease",
            }}
          >
            <div
              className="absolute inset-0 rounded-full border border-dashed"
              style={{ borderColor: `${cat.accent}33` }}
            />
            {cat.items.map((skill, i) => {
              const angle = (i / cat.items.length) * 360;
              return (
                <div
                  key={skill}
                  className="skills-orbit-node absolute top-1/2 left-1/2"
                  style={{
                    transform: `rotate(${angle}deg) translateX(${cat.orbitRadius}px) rotate(-${angle}deg)`,
                  }}
                >
                  <span
                    className="skills-node-pill whitespace-nowrap text-[10px] md:text-xs font-medium px-2.5 py-1 rounded-full border backdrop-blur-sm transition-all duration-300"
                    style={{
                      background: `${cat.accent}18`,
                      borderColor: `${cat.accent}44`,
                      color: cat.accent,
                      boxShadow: isActive ? `0 0 20px ${cat.glow}` : "none",
                    }}
                  >
                    {skill}
                  </span>
                </div>
              );
            })}
          </div>
        );
      })}

      {/* Scan line */}
      <div className="skills-scanline absolute inset-0 pointer-events-none overflow-hidden rounded-2xl" />

      {/* Corner HUD accents */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-blue-500/40 rounded-tl-lg" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-cyan-500/40 rounded-tr-lg" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-emerald-500/40 rounded-bl-lg" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-purple-500/40 rounded-br-lg" />
    </div>
  );
}

export function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-header",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".skills-hologram",
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".skills-hologram",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".skills-category",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".skills-categories",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section-padding py-24 md:py-32 relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="skills-header mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-[0.25em]">
              Technical Arsenal
            </span>
          </div>
          <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-space)] text-white mb-6">
            Skills & <span className="text-gradient">Technologies</span>
          </h3>
          <p className="text-white/50 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            A comprehensive toolkit built over 3+ years of professional development,
            from frontend frameworks to cloud infrastructure.
          </p>
        </div>

        {/* Holographic constellation */}
        <div className="skills-hologram relative mb-12 rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-sm">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.08)_0%,_transparent_70%)]" />
          <SkillConstellation activeCategory={activeCategory} />

          {/* Status bar */}
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 py-3 border-t border-white/5 bg-black/30 backdrop-blur-md text-[10px] md:text-xs text-white/40 font-mono">
            <span>SYS::SKILL_MATRIX_v2.0</span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ALL SYSTEMS ONLINE
            </span>
            <span>{allSkills.length} NODES ACTIVE</span>
          </div>
        </div>

        {/* Category panels */}
        <div className="skills-categories grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <motion.div
                key={cat.key}
                className={`skills-category group relative rounded-2xl p-5 md:p-6 border ${cat.border} bg-gradient-to-br ${cat.gradient} backdrop-blur-md cursor-default transition-all duration-500 ${isActive ? "scale-[1.02] shadow-lg" : ""}`}
                style={{
                  boxShadow: isActive ? `0 0 40px ${cat.glow}, inset 0 1px 0 rgba(255,255,255,0.05)` : "inset 0 1px 0 rgba(255,255,255,0.05)",
                }}
                onMouseEnter={() => setActiveCategory(cat.key)}
                onMouseLeave={() => setActiveCategory(null)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-16 h-16 opacity-20 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at top right, ${cat.accent}, transparent 70%)`,
                  }}
                />

                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2.5 rounded-xl border transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: `${cat.accent}15`,
                        borderColor: `${cat.accent}33`,
                        color: cat.accent,
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className={`text-sm font-semibold ${cat.text}`}>{cat.name}</h4>
                      <span className="text-[10px] text-white/30 font-mono">
                        {`0${index + 1} · ${cat.items.length} items`}
                      </span>
                    </div>
                  </div>
                  <span
                    className="text-2xl font-bold font-[family-name:var(--font-space)] opacity-20 group-hover:opacity-40 transition-opacity"
                    style={{ color: cat.accent }}
                  >
                    {cat.items.length}
                  </span>
                </div>

                {/* Animated bar */}
                <div className="h-0.5 w-full bg-white/5 rounded-full mb-5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${cat.accent}, transparent)` }}
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: index * 0.15, ease: "easeOut" }}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all duration-300 ${cat.pill}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
