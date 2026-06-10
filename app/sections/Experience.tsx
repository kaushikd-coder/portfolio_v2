"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "../components/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    company: "Hipster Inc",
    role: "Senior Software Engineer",
    period: "Nov 2025 — Present",
    location: "Remote",
    highlights: [
      "Scalable spa booking system with real-time availability",
      "Membership management with secure APIs & payment workflows",
      "Optimized Node.js services for API & database efficiency",
    ],
    tech: ["Node.js", "React", "MongoDB", "AWS"],
    accent: "#c9a96e",
  },
  {
    company: "Publiq Studio",
    role: "Full Stack Developer",
    period: "Aug 2023 — Nov 2025",
    location: "Remote",
    highlights: [
      "Frontend from scratch — React, TypeScript, Tailwind CSS",
      "Microfrontend architecture via Module Federation",
      "Mentored interns & delivered core platform modules",
    ],
    tech: ["React", "TypeScript", "Redux", "Node.js"],
    accent: "#7c6aed",
  },
  {
    company: "Spenza",
    role: "Full Stack Developer",
    period: "Aug 2022 — Apr 2023",
    location: "Remote",
    highlights: [
      "Vendor integration workflows & monitoring systems",
      "Scalable NestJS backend with modular REST APIs",
      "Jest testing for API reliability & code quality",
    ],
    tech: ["NestJS", "Node.js", "TypeScript", "Jest"],
    accent: "#5eead4",
  },
];

export function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const scrollWidth = track.scrollWidth - window.innerWidth + 200;

        gsap.to(track, {
          x: -scrollWidth,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            end: () => `+=${scrollWidth}`,
            invalidateOnRefresh: true,
          },
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          ".exp-panel",
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 70%", toggleActions: "play none none reverse" },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="section-orbit relative overflow-hidden lg:pr-56" style={{ "--planet-color": "#c1440e" } as React.CSSProperties}>
      <div className="section-padding py-24 md:py-32">
        <SectionHeader
          number="02"
          label="Experience"
          title="A journey through"
          highlight="every chapter"
        />
      </div>

      <div ref={trackRef} className="flex gap-8 px-6 md:px-12 lg:px-20 pb-24 lg:w-max">
        {experiences.map((exp, i) => (
          <div
            key={exp.company}
            className="exp-panel relative flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] xl:w-[38vw]"
          >
            <div className="glass rounded-3xl p-8 md:p-12 h-full flex flex-col justify-between min-h-[420px] group hover:glow-gold transition-all duration-700">
              <div>
                <div className="flex items-start justify-between mb-10">
                  <span className="text-6xl md:text-8xl font-[family-name:var(--font-display)] text-white/[0.04] leading-none">
                    0{i + 1}
                  </span>
                  <span
                    className="text-[10px] uppercase tracking-[0.3em] font-mono px-3 py-1 rounded-full border"
                    style={{ color: exp.accent, borderColor: `${exp.accent}33` }}
                  >
                    {exp.period}
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] text-[#f5f0e8] mb-2 group-hover:text-shimmer transition-all">
                  {exp.company}
                </h3>
                <p className="text-lg text-white/40 mb-1">{exp.role}</p>
                <p className="text-sm text-white/20 font-mono">{exp.location}</p>
              </div>

              <div className="mt-10">
                <ul className="space-y-3 mb-8">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-white/40 text-sm leading-relaxed">
                      <span className="w-1 h-1 rounded-full mt-2.5 shrink-0" style={{ background: exp.accent }} />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-[10px] uppercase tracking-wider font-mono border border-white/[0.06] text-white/30 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="exp-panel flex-shrink-0 w-[40vw] hidden lg:flex items-center justify-center">
          <p className="text-[10px] uppercase tracking-[0.5em] text-white/15 font-mono -rotate-90 whitespace-nowrap">
            End of Timeline
          </p>
        </div>
      </div>
    </section>
  );
}
