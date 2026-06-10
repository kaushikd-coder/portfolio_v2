"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "../components/SocialIcons";
import { SectionHeader } from "../components/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Spa Booking Management",
    subtitle: "Real-time scheduling platform",
    description:
      "Scalable booking platform with dynamic slot management, calendar integration, and seamless frontend-backend synchronization.",
    tech: ["React", "Node.js", "MongoDB", "Redux", "Tailwind"],
    accent: "#c9a96e",
    num: "01",
    github: "#",
    live: "#",
  },
  {
    title: "Microfrontend Platform",
    subtitle: "Module Federation architecture",
    description:
      "Modular frontend architecture enabling independent deployment cycles and improved scalability across multiple teams.",
    tech: ["React", "TypeScript", "Webpack", "Module Federation"],
    accent: "#7c6aed",
    num: "02",
    github: "#",
    live: "#",
  },
  {
    title: "Vendor Integration System",
    subtitle: "Enterprise monitoring",
    description:
      "Scalable integration workflows for third-party vendors with monitoring dashboards for performance and reliability.",
    tech: ["NestJS", "Node.js", "TypeScript", "Jest"],
    accent: "#5eead4",
    num: "03",
    github: "#",
    live: "#",
  },
  {
    title: "3D Portfolio Experience",
    subtitle: "Immersive web narrative",
    description:
      "Cinematic portfolio with Three.js particle systems, GSAP scroll animations, and interactive 3D elements.",
    tech: ["Next.js", "Three.js", "GSAP", "Tailwind"],
    accent: "#f0abfc",
    num: "04",
    github: "#",
    live: "#",
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".project-panel");

      panels.forEach((panel) => {
        const image = panel.querySelector(".project-visual");
        const content = panel.querySelector(".project-content");

        gsap.fromTo(
          content,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 75%", toggleActions: "play none none reverse" },
          }
        );

        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.2, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 1.4,
              ease: "power3.out",
              scrollTrigger: { trigger: panel, start: "top 80%", toggleActions: "play none none reverse" },
            }
          );

          gsap.to(image, {
            y: -60,
            ease: "none",
            scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: 1.5 },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="section-orbit section-padding py-32 md:py-48 lg:pr-56" style={{ "--planet-color": "#d97706" } as React.CSSProperties}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="04"
          label="Selected Work"
          title="Projects that"
          highlight="leave a mark"
          description="Enterprise systems and immersive experiences — each built to solve real problems at scale."
        />

        <div className="space-y-32 md:space-y-48">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`project-panel grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                i % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <div className={`project-visual relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.06]"
                  style={{ background: `linear-gradient(135deg, ${project.accent}08, transparent 60%)` }}
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: `radial-gradient(circle at 30% 40%, ${project.accent}40, transparent 60%)`,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-[8rem] md:text-[12rem] font-[family-name:var(--font-display)] leading-none opacity-[0.06]"
                      style={{ color: project.accent }}
                    >
                      {project.num}
                    </span>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
                      {project.subtitle}
                    </span>
                    <div className="flex gap-3">
                      <a href={project.github} className="text-white/30 hover:text-white transition-colors" data-cursor-hover>
                        <GitHubIcon size={18} />
                      </a>
                      <a href={project.live} className="text-white/30 hover:text-white transition-colors" data-cursor-hover>
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`project-content ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <span
                  className="text-[10px] font-mono uppercase tracking-[0.3em] mb-4 block"
                  style={{ color: `${project.accent}99` }}
                >
                  Project {project.num}
                </span>
                <h3 className="text-3xl md:text-5xl font-[family-name:var(--font-display)] text-[#f5f0e8] mb-4 leading-tight">
                  {project.title}
                </h3>
                <p className="text-white/40 leading-relaxed mb-8 max-w-md">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 text-[10px] uppercase tracking-wider font-mono text-white/30 border border-white/[0.06] rounded-full hover:border-white/15 transition-colors"
                    >
                      {t}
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
