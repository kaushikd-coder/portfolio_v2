"use client";

import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { Menu, X, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import gsap from "gsap";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currentSection } = useSelector((state: RootState) => state.portfolio);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      ".nav-item",
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" }
    );
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong py-4" : "py-6 bg-transparent"
      }`}
    >
      <div className="section-padding flex items-center justify-between">
        <a
          href="#"
          className="text-2xl font-bold font-[family-name:var(--font-space)] tracking-tighter"
          data-cursor-hover
        >
          <span className="text-gradient">KD</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-item text-sm font-medium transition-colors hover:text-blue-400 ${
                currentSection === link.name.toLowerCase()
                  ? "text-blue-400"
                  : "text-white/70"
              }`}
              data-cursor-hover
            >
              {link.name}
            </a>
          ))}
          <div className="nav-item flex items-center gap-4 ml-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-blue-400 transition-colors"
              data-cursor-hover
            >
              <GitHubIcon size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-blue-400 transition-colors"
              data-cursor-hover
            >
              <LinkedInIcon size={20} />
            </a>
            <a
              href="mailto:kaushik@example.com"
              className="text-white/70 hover:text-blue-400 transition-colors"
              data-cursor-hover
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          data-cursor-hover
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-strong absolute top-full left-0 right-0 p-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-white/80 hover:text-blue-400 transition-colors"
                onClick={() => setIsOpen(false)}
                data-cursor-hover
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}