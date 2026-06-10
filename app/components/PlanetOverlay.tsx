"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { getBodyById } from "../lib/planets";
import { ReturnToOrbit } from "./ReturnToOrbit";
import { About } from "../sections/About";
import { Experience } from "../sections/Experience";
import { Skills } from "../sections/Skills";
import { Projects } from "../sections/Projects";
import { Contact } from "../sections/Contact";

const SECTION_MAP = {
  about: About,
  experience: Experience,
  skills: Skills,
  projects: Projects,
  contact: Contact,
} as const;

export function PlanetOverlay() {
  const { viewMode, activePlanet } = useSelector((s: RootState) => s.portfolio);
  const body = getBodyById(activePlanet);

  useEffect(() => {
    if (viewMode === "planet") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [viewMode]);

  if (viewMode !== "planet" || !activePlanet || !body) return null;

  const Section = SECTION_MAP[body.section as keyof typeof SECTION_MAP];

  return (
    <div className="fixed inset-0 z-20 flex flex-col pointer-events-none">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 30% 50%, ${body.env.fogColor}88 0%, transparent 55%), linear-gradient(to right, rgba(0,0,8,0.75) 0%, rgba(0,0,8,0.35) 45%, transparent 70%)`,
        }}
      />
      <ReturnToOrbit />
      <div className="relative flex-1 overflow-y-auto pointer-events-auto planet-scroll">
        <div className="min-h-full max-w-3xl ml-6 md:ml-12 lg:ml-20 mr-6 py-28">
          <div className="mb-8 flex items-center gap-3">
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: body.color, boxShadow: `0 0 16px ${body.color}` }}
            />
            <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-white/40">
              {body.name} · {body.sectionLabel}
            </span>
          </div>
          <Section />
        </div>
      </div>
    </div>
  );
}
