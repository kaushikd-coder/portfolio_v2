"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { enterPlanet, returnToOrbit } from "../store";
import { ORBITAL_PLANETS, type PlanetId } from "../lib/planets";

const navAngles = [-70, -35, 0, 35, 70];

export function OrbitNav() {
  const dispatch = useDispatch();
  const { currentSection, viewMode } = useSelector((state: RootState) => state.portfolio);

  const handleSelect = (id: PlanetId) => {
    if (viewMode === "planet") {
      dispatch(enterPlanet(id));
    } else {
      dispatch(enterPlanet(id));
    }
  };

  return (
    <nav className="fixed right-8 xl:right-12 top-1/2 -translate-y-1/2 z-40 hidden xl:block" aria-label="Orbital navigation">
      <div className="relative w-[220px] h-[300px]">
        {[1.95, 2.65, 3.45, 4.25].map((r, i) => (
          <div
            key={r}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]"
            style={{ width: 40 + i * 22, height: 40 + i * 22 }}
          />
        ))}

        <button
          onClick={() => (viewMode === "orbit" ? handleSelect("sun") : dispatch(returnToOrbit()))}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center"
          data-cursor-hover
          aria-label="Sun - About"
        >
          <div className="relative w-7 h-7 mx-auto">
            <div className="absolute inset-0 rounded-full bg-[#ff9500] opacity-90 animate-pulse-glow" />
            <div className="absolute -inset-4 rounded-full bg-[#ff6b00]/10 blur-lg" />
          </div>
          <span className="block mt-3 text-[7px] font-mono uppercase tracking-[0.4em] text-[#ffaa44]/50">Sun</span>
        </button>

        <div className="absolute inset-0">
          {ORBITAL_PLANETS.map((planet, i) => {
            const active = currentSection === planet.section;
            const angle = navAngles[i];
            const dist = 100;

            return (
              <button
                key={planet.id}
                onClick={() => handleSelect(planet.id)}
                data-cursor-hover
                className="absolute top-1/2 left-1/2"
                style={{
                  transform: `rotate(${angle}deg) translateX(${dist}px) rotate(-${angle}deg)`,
                }}
                aria-current={active ? "page" : undefined}
                aria-label={`${planet.name} - ${planet.sectionLabel}`}
              >
                <div className="group flex flex-col items-center gap-1.5 transition-all duration-300" style={{ opacity: active ? 1 : 0.5 }}>
                  <div className="relative">
                    {planet.rings && (
                      <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22px] h-[6px] rounded-full border rotate-[20deg]"
                        style={{ borderColor: `${planet.color}33` }}
                      />
                    )}
                    <span
                      className="block rounded-full transition-all duration-300 group-hover:scale-125"
                      style={{
                        width: active ? 12 : 8,
                        height: active ? 12 : 8,
                        background: `radial-gradient(circle at 30% 30%, ${planet.color}, ${planet.emissive})`,
                        boxShadow: active ? `0 0 20px ${planet.color}` : `0 0 8px ${planet.color}44`,
                      }}
                    />
                  </div>
                  <span
                    className="text-[8px] font-mono uppercase tracking-wider whitespace-nowrap"
                    style={{ color: active ? planet.color : "rgba(255,255,255,0.3)" }}
                  >
                    {planet.name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
