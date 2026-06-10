"use client";

import { SolarCanvas } from "./components/solar/SolarCanvas";
import { OrbitNav } from "./components/OrbitNav";
import { PlanetOverlay } from "./components/PlanetOverlay";
import { OrbitHint } from "./components/OrbitHint";
import { Hero } from "./sections/Hero";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSection } from "./store";
import { RootState } from "./store";

export default function Home() {
  const dispatch = useDispatch();
  const { viewMode } = useSelector((s: RootState) => s.portfolio);

  useEffect(() => {
    if (viewMode === "orbit") {
      dispatch(setSection("hero"));
    }
  }, [viewMode, dispatch]);

  return (
    <>
      <SolarCanvas />
      {viewMode === "orbit" && (
        <>
          <Hero />
          <OrbitNav />
          <OrbitHint />
        </>
      )}
      <PlanetOverlay />

      {viewMode === "orbit" && (
        <footer className="section-padding py-12 border-t border-white/[0.04] relative z-10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 pr-0 lg:pr-56">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-[#ffaa44]/60 animate-pulse-glow" />
              <span className="text-[10px] text-white/20 font-mono uppercase tracking-[0.3em]">
                © 2026 Kaushik Das · Solar Portfolio
              </span>
            </div>
            <p className="text-[10px] text-white/15 font-mono uppercase tracking-[0.2em]">
              Click planets to explore worlds
            </p>
          </div>
        </footer>
      )}
    </>
  );
}
