"use client";

import { useSelector } from "react-redux";
import { RootState } from "../store";
import { CELESTIAL_BODIES } from "../lib/planets";

export function OrbitHint() {
  const { viewMode } = useSelector((s: RootState) => s.portfolio);

  if (viewMode !== "orbit") return null;

  return (
    <div className="fixed bottom-8 right-8 xl:right-64 z-30 hidden md:block pointer-events-none">
      <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/25 mb-3">
        Click to explore
      </p>
      <div className="flex flex-col gap-2">
        {CELESTIAL_BODIES.map((b) => (
          <div key={b.id} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: b.color }} />
            <span className="text-[8px] font-mono text-white/20 tracking-wider">
              {b.name} → {b.sectionLabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
