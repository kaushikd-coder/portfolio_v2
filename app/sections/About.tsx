"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, GraduationCap, Award, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-content",
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".about-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-grid",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const highlights = [
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: "Tripura, India (Remote)",
    },
    {
      icon: <GraduationCap size={20} />,
      label: "Education",
      value: "B.Tech CSE, Chitkara University (9.68 CGPA)",
    },
    {
      icon: <Award size={20} />,
      label: "Certification",
      value: "CockroachDB, Frontend Foundations",
    },
    {
      icon: <Zap size={20} />,
      label: "Focus",
      value: "Scalable Systems & 3D Web",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        <div className="about-content mb-16">
          <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
            About Me
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-space)] text-white mb-6">
            Building the future, <br />
            <span className="text-gradient">one pixel at a time</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="about-content space-y-6 text-white/70 leading-relaxed">
            <p className="text-lg">
              I&apos;m a Full Stack Software Engineer who thrives at the intersection of 
              design and engineering. From crafting pixel-perfect React interfaces to 
              architecting robust Node.js microservices, I handle the full spectrum 
              of web development.
            </p>
            <p>
              Currently at Hipster Inc, I&apos;m developing scalable spa booking systems 
              and membership management platforms. Previously at Publiq Studio, I led 
              frontend development from scratch and pioneered microfrontend architectures 
              using Module Federation.
            </p>
            <p>
              My passion lies in creating immersive digital experiences—whether that&apos;s 
              through 3D web technologies, smooth animations, or highly optimized backend 
              systems that scale effortlessly.
            </p>
          </div>

          <div className="about-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="about-card glass p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="text-blue-400 mb-3 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="text-sm text-white/50 mb-1">{item.label}</div>
                <div className="text-white font-semibold">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}