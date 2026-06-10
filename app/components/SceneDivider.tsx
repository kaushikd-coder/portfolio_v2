"use client";

interface SceneDividerProps {
  from: string;
  to: string;
}

export function SceneDivider({ from, to }: SceneDividerProps) {
  return (
    <div className="scene-divider relative h-32 md:h-48 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#c9a96e]/[0.03] to-transparent" />
      <div className="flex items-center gap-6 text-[10px] font-mono uppercase tracking-[0.4em] text-white/20">
        <span>{from}</span>
        <div className="flex items-center gap-2">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a96e]/30" />
          <div className="w-1.5 h-1.5 rotate-45 border border-[#c9a96e]/40" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a96e]/30" />
        </div>
        <span>{to}</span>
      </div>
    </div>
  );
}
