"use client";

import { ThreeBackground } from "./components/ThreeBackground";
import { SceneDivider } from "./components/SceneDivider";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Contact } from "./sections/Contact";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setSection, setScrollProgress } from "./store";

export default function Home() {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      dispatch(setScrollProgress(progress));

      const sections = ["hero", "about", "experience", "skills", "projects", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) dispatch(setSection(current));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dispatch]);

  return (
    <>
      <ThreeBackground />
      <Hero />
      <SceneDivider from="Intro" to="Story" />
      <About />
      <SceneDivider from="Story" to="Journey" />
      <Experience />
      <SceneDivider from="Journey" to="Arsenal" />
      <Skills />
      <SceneDivider from="Arsenal" to="Work" />
      <Projects />
      <SceneDivider from="Work" to="Connect" />
      <Contact />

      <footer className="section-padding py-16 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-[family-name:var(--font-display)] text-[#c9a96e]/40">KD</span>
            <span className="text-[10px] text-white/20 font-mono uppercase tracking-[0.3em]">
              © 2026 Kaushik Das
            </span>
          </div>
          <p className="text-[10px] text-white/15 font-mono uppercase tracking-[0.2em]">
            Crafted with precision · Next.js · Three.js · GSAP
          </p>
          <a
            href="#hero"
            className="text-[10px] uppercase tracking-[0.3em] text-white/25 hover:text-[#c9a96e] transition-colors font-mono"
            data-cursor-hover
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
