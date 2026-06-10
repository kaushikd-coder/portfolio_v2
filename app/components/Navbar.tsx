"use client";

import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { enterPlanet, returnToOrbit } from "../store";
import { CELESTIAL_BODIES } from "../lib/planets";
import type { PlanetId } from "../lib/planets";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { MagnifyText } from "./MagnifyText";

const navLinks = CELESTIAL_BODIES.map((b, i) => ({
  name: b.sectionLabel,
  section: b.section,
  planetId: b.id,
  num: String(i + 1).padStart(2, "0"),
}));

export function Navbar() {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currentSection, viewMode } = useSelector((state: RootState) => state.portfolio);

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

  const goToPlanet = (id: PlanetId) => {
    dispatch(enterPlanet(id));
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled || viewMode === "planet" ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`section-padding mx-auto max-w-7xl flex items-center justify-between transition-all duration-700 ${
          scrolled || viewMode === "planet" ? "glass-strong rounded-full py-3 px-8" : ""
        }`}
      >
        <button
          onClick={() => dispatch(returnToOrbit())}
          className="nav-item group flex items-center gap-3"
          data-cursor-hover
        >
          <span className="text-[10px] font-mono text-[#ffaa44]/50 tracking-widest">KD</span>
          <span className="hidden sm:block w-px h-4 bg-white/10" />
          <MagnifyText
            text="Solar System"
            className="hidden sm:inline-flex text-xs uppercase tracking-[0.25em]"
          />
        </button>

        <div className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = currentSection === link.section;
            return (
              <button
                key={link.name}
                onClick={() => goToPlanet(link.planetId)}
                className={`nav-item group relative px-4 py-2 text-xs uppercase tracking-[0.15em] ${
                  active ? "text-[#ffaa44]" : "text-white/60"
                }`}
                data-cursor-hover
              >
                <span className="text-[9px] font-mono text-white/20 mr-1.5 group-hover:text-[#60a5fa]/50">
                  {link.num}
                </span>
                <MagnifyText text={link.name} active={active} />
                {active && (
                  <span className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#ffaa44] to-transparent" />
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => goToPlanet("saturn")}
          className="nav-item hidden lg:inline-flex btn-space-primary text-[10px] !py-2.5 !px-5"
          data-cursor-hover
        >
          <MagnifyText text="Hire Me" className="text-[10px] uppercase tracking-[0.2em]" />
        </button>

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
              <button
                key={link.name}
                onClick={() => goToPlanet(link.planetId)}
                className="flex items-center gap-4 text-lg font-[family-name:var(--font-display)] text-white/70 hover:text-[#60a5fa] transition-colors text-left"
                data-cursor-hover
              >
                <span className="text-xs font-mono text-[#ffaa44]/40">{link.num}</span>
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
