"use client";

import { ThreeBackground } from "./components/ThreeBackground";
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
      const progress = (window.scrollY / totalHeight) * 100;
      dispatch(setScrollProgress(progress));

      // Determine current section
      const sections = ["hero", "about", "experience", "skills", "projects", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) dispatch(setSection(current));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dispatch]);

  return (
    <>
      <ThreeBackground />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      
      {/* Footer */}
      <footer className="section-padding py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/50 text-sm">
            © 2026 Kaushik Das. Crafted with Next.js, Three.js & GSAP.
          </div>
          <div className="flex items-center gap-6">
            <a href="#hero" className="text-white/50 hover:text-white text-sm transition-colors" data-cursor-hover>
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}