"use client";

import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { MagnifyText } from "./MagnifyText";

const navLinks = [
  { name: "About", href: "#about", num: "01" },
  { name: "Experience", href: "#experience", num: "02" },
  { name: "Skills", href: "#skills", num: "03" },
  { name: "Projects", href: "#projects", num: "04" },
  { name: "Contact", href: "#contact", num: "05" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currentSection } = useSelector((state: RootState) => state.portfolio);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      ".nav-item",
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", delay: 2.2 }
    );
  }, []);

  return (
    <nav
      className={`fixed top-[clamp(20px,3vh,40px)] left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`section-padding mx-auto max-w-7xl flex items-center justify-between transition-all duration-700 ${
          scrolled ? "glass-strong rounded-full py-3 px-8" : ""
        }`}
      >
        <a
          href="#hero"
          className="nav-item group flex items-center gap-3"
          data-cursor-hover
          data-cursor-text="Home"
        >
          <span className="text-[10px] font-mono text-[#c9a96e]/50 tracking-widest">KD</span>
          <span className="hidden sm:block w-px h-4 bg-white/10" />
          <MagnifyText
            text="Portfolio"
            className="hidden sm:inline-flex text-xs uppercase tracking-[0.25em]"
          />
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = currentSection === link.name.toLowerCase();
            return (
              <a
                key={link.name}
                href={link.href}
                className={`nav-item group relative px-4 py-2 text-xs uppercase tracking-[0.15em] ${
                  active ? "text-[#c9a96e]" : ""
                }`}
                data-cursor-hover
              >
                <span className="text-[9px] font-mono text-white/20 mr-1.5 group-hover:text-[#c9a96e]/50">
                  {link.num}
                </span>
                <MagnifyText text={link.name} active={active} />
                {active && (
                  <span className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />
                )}
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          className="nav-item hidden md:inline-flex btn-cinema-primary text-[10px] !py-2.5 !px-5"
          data-cursor-hover
        >
          <MagnifyText text="Hire Me" className="text-[10px] uppercase tracking-[0.2em]" />
        </a>

        <button
          className="lg:hidden nav-item text-white/60 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
          data-cursor-hover
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden glass-strong mx-6 mt-4 rounded-2xl p-8 border border-white/[0.06]">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center gap-4 text-lg font-[family-name:var(--font-display)] text-white/70 hover:text-[#c9a96e] transition-colors"
                onClick={() => setIsOpen(false)}
                data-cursor-hover
              >
                <span className="text-xs font-mono text-[#c9a96e]/40">{link.num}</span>
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
