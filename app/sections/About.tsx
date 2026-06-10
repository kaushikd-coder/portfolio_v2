"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "../components/SectionHeader";
import { ParallaxLayer } from "../components/ParallaxLayer";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  { label: "Location", value: "Tripura, India", sub: "Remote Worldwide" },
  { label: "Education", value: "B.Tech CSE", sub: "Chitkara University · 9.68 CGPA" },
  { label: "Certification", value: "CockroachDB", sub: "Frontend Foundations" },
  { label: "Specialty", value: "Full Stack", sub: "React · Node · 3D Web" },
];

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" },
        }
      );

      if (stickyRef.current && contentRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: stickyRef.current,
          pinSpacing: false,
        });

        gsap.to(contentRef.current, {
          y: -100,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1.5 },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="section-orbit relative section-padding py-32 md:py-48 min-h-[150vh] lg:pr-56" style={{ "--planet-color": "#9ca3af" } as React.CSSProperties}>
      <ParallaxLayer speed={50} direction="up" className="absolute -right-20 top-40 opacity-30">
        <div className="text-[20rem] font-[family-name:var(--font-display)] text-white/[0.02] leading-none select-none">01</div>
      </ParallaxLayer>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 lg:gap-24">
        <div ref={stickyRef} className="lg:col-span-5 lg:h-screen lg:flex lg:items-center">
          <div className="about-reveal">
            <SectionHeader
              number="01"
              label="About"
              title="Where code meets"
              highlight="cinematic craft"
            />
            <blockquote className="mt-8 pl-6 border-l border-[#c9a96e]/30">
              <p className="text-xl md:text-2xl font-[family-name:var(--font-display)] italic text-white/50 leading-relaxed">
                &ldquo;Every interface is a story waiting to be told.&rdquo;
              </p>
            </blockquote>
          </div>
        </div>

        <div ref={contentRef} className="lg:col-span-7 space-y-16">
          <div className="about-reveal space-y-8 text-white/50 leading-[1.9] text-base md:text-lg font-light">
            <p>
              I&apos;m a Full Stack Software Engineer who thrives at the intersection of
              design and engineering — crafting pixel-perfect React interfaces and
              architecting robust Node.js microservices with equal passion.
            </p>
            <p>
              Currently at <span className="text-[#c9a96e]">Hipster Inc</span>, building scalable
              spa booking systems. Previously at Publiq Studio, I led frontend development
              from scratch and pioneered microfrontend architectures using Module Federation.
            </p>
            <p>
              My obsession lies in immersive digital experiences — 3D web technologies,
              scroll-driven narratives, and backend systems that scale without breaking a sweat.
            </p>
          </div>

          <div className="about-reveal grid sm:grid-cols-2 gap-px bg-white/[0.04] rounded-2xl overflow-hidden">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="group p-8 bg-[#0c0c12]/80 hover:bg-[#0c0c12] transition-all duration-500"
              >
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#c9a96e]/50 mb-3">
                  {item.label}
                </div>
                <div className="text-xl font-[family-name:var(--font-display)] text-[#f5f0e8] group-hover:text-[#c9a96e] transition-colors">
                  {item.value}
                </div>
                <div className="text-sm text-white/25 mt-1">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
