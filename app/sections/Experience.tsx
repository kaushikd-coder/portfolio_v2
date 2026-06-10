"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Calendar, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    company: "Hipster Inc",
    role: "Senior Software Engineer",
    period: "Nov 2025 - Present",
    location: "Remote",
    highlights: [
      "Developed scalable spa booking management system with real-time availability",
      "Built membership management module with secure APIs and payment workflows",
      "Optimized Node.js backend services, improving API efficiency and database interactions",
    ],
    tech: ["Node.js", "React", "MongoDB", "AWS"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    company: "Publiq Studio",
    role: "Full Stack Developer",
    period: "Aug 2023 - Nov 2025",
    location: "Remote",
    highlights: [
      "Spearheaded frontend development from scratch using React, TypeScript, Tailwind CSS",
      "Architected microfrontend integration using Module Federation",
      "Mentored interns and ensured successful delivery of core modules",
      "Built Node.js API panel for Service Provider operations",
    ],
    tech: ["React", "TypeScript", "Redux", "Node.js", "Tailwind"],
    color: "from-purple-500 to-pink-500",
  },
  {
    company: "Spenza",
    role: "Full Stack Developer",
    period: "Aug 2022 - Apr 2023",
    location: "Remote",
    highlights: [
      "Designed vendor integration workflows and monitoring systems",
      "Built scalable backend services with NestJS and modular REST APIs",
      "Implemented Jest testing for API reliability and code quality",
    ],
    tech: ["NestJS", "Node.js", "TypeScript", "Jest"],
    color: "from-emerald-500 to-teal-500",
  },
];

export function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-card",
        { x: -100, opacity: 0, rotateY: 15 },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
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
      id="experience"
      className="section-padding py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
            Experience
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-space)] text-white">
            Professional <span className="text-gradient">Journey</span>
          </h3>
        </div>

        <div className="relative space-y-8">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-emerald-500 hidden md:block" />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="exp-card relative md:pl-20 group"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-8 top-8 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-[#0a0a0a] hidden md:block group-hover:scale-150 transition-transform" />

              <div className="glass rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-all duration-500 group/card">
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <Briefcase size={18} className="text-blue-400" />
                      <h4 className="text-xl font-bold text-white group-hover/card:text-blue-400 transition-colors">
                        {exp.company}
                      </h4>
                    </div>
                    <p className="text-lg text-white/80 font-medium mb-1">
                      {exp.role}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-white/50">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                      <span>•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-white/30 group-hover/card:text-blue-400 transition-colors mt-2 md:mt-0"
                  />
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-white/70 text-sm leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${exp.color} text-white`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}