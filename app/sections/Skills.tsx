"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "../components/SectionHeader";
import { ParallaxLayer } from "../components/ParallaxLayer";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    num: "01",
    name: "Languages",
    desc: "Core programming foundations",
    items: ["JavaScript", "TypeScript", "HTML", "CSS", "Java"],
  },
  {
    num: "02",
    name: "Frontend",
    desc: "Interfaces & user experiences",
    items: ["React.js", "Next.js", "Redux", "Zustand", "Tailwind CSS"],
  },
  {
    num: "03",
    name: "Backend",
    desc: "Servers, APIs & data layers",
    items: ["Node.js", "NestJS", "Express.js", "MongoDB"],
  },
  {
    num: "04",
    name: "Tools & Platforms",
    desc: "DevOps, cloud & workflow",
    items: ["Git", "GitHub", "Docker", "AWS", "Heroku", "Vercel"],
  },
];

const marqueeSkills = categories.flatMap((c) => c.items);

export function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-reveal",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const rows = gsap.utils.toArray<HTMLElement>(".skill-row");
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      if (listRef.current) {
        gsap.to(listRef.current, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const totalSkills = categories.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section-orbit section-padding py-32 md:py-48 relative overflow-hidden lg:pr-56"
      style={{ "--planet-color": "#2563eb" } as React.CSSProperties}
    >
      <ParallaxLayer speed={40} direction="up" className="absolute -right-10 top-20 pointer-events-none">
        <span className="text-[14rem] font-[family-name:var(--font-display)] text-white/[0.02] leading-none select-none">
          03
        </span>
      </ParallaxLayer>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left — intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <div className="skills-reveal">
              <SectionHeader
                number="03"
                label="Technical Arsenal"
                title="The tools behind"
                highlight="the craft"
                description="Every technology here has been battle-tested across real products — from booking platforms to 3D experiences."
              />
            </div>
            <div className="skills-reveal mt-10 pt-8 border-t border-white/[0.06]">
              <div className="text-5xl font-[family-name:var(--font-display)] text-[#c9a96e] mb-2">
                {totalSkills}
              </div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/25 font-mono">
                Technologies mastered
              </p>
            </div>
          </div>

          {/* Right — editorial skill list */}
          <div ref={listRef} className="lg:col-span-8">
            <div className="divide-y divide-white/[0.06]">
              {categories.map((cat) => (
                <div
                  key={cat.num}
                  className="skill-row group py-10 md:py-14 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
                    <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-2 md:w-24 shrink-0">
                      <span className="text-[10px] font-mono text-[#c9a96e]/50 tracking-widest">
                        {cat.num}
                      </span>
                      <span className="hidden md:block w-8 h-px bg-[#c9a96e]/20 group-hover:w-16 group-hover:bg-[#c9a96e]/40 transition-all duration-500" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
                        <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-display)] text-[#f5f0e8] group-hover:text-shimmer transition-all duration-500">
                          {cat.name}
                        </h3>
                        <span className="text-sm text-white/25 font-light italic">
                          {cat.desc}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-x-6 gap-y-3">
                        {cat.items.map((skill, i) => (
                          <span
                            key={skill}
                            className="skill-tag relative text-sm md:text-base text-white/40 hover:text-[#e8d5b0] transition-colors duration-300 cursor-default"
                            style={{ transitionDelay: `${i * 30}ms` }}
                          >
                            <span className="text-[#c9a96e]/30 mr-2 font-mono text-[10px]">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Elegant marquee */}
        <div className="skills-reveal mt-20 md:mt-28 pt-10 border-t border-white/[0.06] overflow-hidden">
          <div className="skills-marquee-track flex gap-12 whitespace-nowrap">
            {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="text-sm md:text-base uppercase tracking-[0.25em] text-white/10 font-mono shrink-0"
              >
                {skill}
                <span className="mx-6 text-[#c9a96e]/20">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
