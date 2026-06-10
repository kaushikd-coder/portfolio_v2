"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Layers, Box, Database, Sparkles } from "lucide-react";
import { GitHubIcon } from "../components/SocialIcons";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Spa Booking Management System",
    description:
      "A scalable booking platform enabling real-time appointment scheduling with therapists. Features dynamic slot management, calendar integration, and seamless frontend-backend synchronization.",
    tech: ["React", "Node.js", "MongoDB", "Redux Toolkit", "Tailwind"],
    icon: <Layers size={32} />,
    color: "from-blue-500 to-cyan-500",
    github: "#",
    live: "#",
  },
  {
    title: "Microfrontend Architecture Platform",
    description:
      "Led the development of a modular frontend architecture using Module Federation. Enabled independent deployment cycles and improved scalability across multiple teams.",
    tech: ["React", "TypeScript", "Webpack", "Module Federation", "Redux"],
    icon: <Box size={32} />,
    color: "from-purple-500 to-pink-500",
    github: "#",
    live: "#",
  },
  {
    title: "Vendor Integration & Monitoring System",
    description:
      "Designed scalable integration workflows for third-party vendors. Built monitoring dashboards to track performance, reliability, and operational efficiency.",
    tech: ["NestJS", "Node.js", "TypeScript", "Jest", "MongoDB"],
    icon: <Database size={32} />,
    color: "from-emerald-500 to-teal-500",
    github: "#",
    live: "#",
  },
  {
    title: "3D Portfolio Experience",
    description:
      "An immersive portfolio website featuring Three.js particle systems, GSAP scroll animations, and interactive 3D elements. Built with Next.js 15 and modern web technologies.",
    tech: ["Next.js", "Three.js", "GSAP", "Tailwind", "Redux"],
    icon: <Sparkles size={32} />,
    color: "from-amber-500 to-orange-500",
    github: "#",
    live: "#",
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { y: 60, opacity: 0, rotateX: 10 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.15,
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
      id="projects"
      className="section-padding py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
            Featured Work
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-space)] text-white mb-6">
            Projects that <span className="text-gradient">define me</span>
          </h3>
          <p className="text-white/60 max-w-2xl">
            A selection of projects showcasing my expertise in full-stack development,
            from enterprise booking systems to cutting-edge 3D web experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group relative glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                transform: hoveredIndex === index ? "translateY(-8px)" : "translateY(0)",
                transition: "transform 0.3s ease",
              }}
            >
              {/* Gradient border effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              />

              <div className="relative p-6 md:p-8">
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-r ${project.color} text-white`}
                  >
                    {project.icon}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      className="text-white/50 hover:text-white transition-colors"
                      data-cursor-hover
                    >
                      <GitHubIcon size={20} />
                    </a>
                    <a
                      href={project.live}
                      className="text-white/50 hover:text-white transition-colors"
                      data-cursor-hover
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/5 text-white/70 border border-white/10"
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