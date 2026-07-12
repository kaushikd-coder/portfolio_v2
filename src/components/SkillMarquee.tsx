"use client";

import { marqueeSkills } from "@/lib/data";

const accents = ["text-foreground", "text-accent", "text-accent-2", "text-muted"];

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const items = [...marqueeSkills, ...marqueeSkills];

  return (
    <div className="flex overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex shrink-0 items-center gap-5 pr-5 md:gap-7 md:pr-7 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
        style={{ animationDuration: reverse ? "42s" : "36s" }}
      >
        {items.map((skill, i) => (
          <span key={`${skill}-${i}`} className="flex items-center gap-5 md:gap-7">
            <span
              className={`font-mono text-sm whitespace-nowrap transition-colors md:text-[0.9rem] ${accents[i % accents.length]}`}
            >
              {skill}
            </span>
            <span className="font-mono text-xs text-line" aria-hidden>
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SkillMarquee() {
  return (
    <div className="skills-marquee-band relative overflow-hidden rounded-2xl border border-line bg-elevated/70 py-6 md:py-8">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(180,83,9,0.04),transparent_40%,rgba(47,143,111,0.04))]"
        aria-hidden
      />
      <MarqueeRow />
      <div className="mt-3">
        <MarqueeRow reverse />
      </div>
    </div>
  );
}
