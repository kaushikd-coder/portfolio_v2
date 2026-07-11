import { cn } from "@/lib/utils";

const visuals = [
  {
    className: "project-visual-booking",
    label: "Scheduling",
    svg: (
      <svg viewBox="0 0 400 160" className="h-full w-full" aria-hidden>
        <defs>
          <pattern id="grid-booking" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="rgba(47,143,111,0.18)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="160" fill="url(#grid-booking)" />
        <circle cx="72" cy="80" r="28" fill="rgba(47,143,111,0.2)" />
        <rect x="130" y="52" width="180" height="12" rx="6" fill="rgba(180,83,9,0.25)" />
        <rect x="130" y="76" width="120" height="8" rx="4" fill="rgba(28,25,23,0.08)" />
        <rect x="130" y="96" width="150" height="8" rx="4" fill="rgba(28,25,23,0.06)" />
      </svg>
    ),
  },
  {
    className: "project-visual-mfe",
    label: "Architecture",
    svg: (
      <svg viewBox="0 0 400 160" className="h-full w-full" aria-hidden>
        <rect x="24" y="24" width="90" height="56" rx="10" fill="rgba(180,83,9,0.18)" />
        <rect x="130" y="24" width="90" height="56" rx="10" fill="rgba(47,143,111,0.16)" />
        <rect x="236" y="24" width="90" height="56" rx="10" fill="rgba(180,83,9,0.12)" />
        <rect x="77" y="96" width="90" height="56" rx="10" fill="rgba(47,143,111,0.2)" />
        <rect x="183" y="96" width="90" height="56" rx="10" fill="rgba(180,83,9,0.22)" />
        <path
          d="M69 52H130M175 52H236M122 80V96M218 80V96"
          stroke="rgba(28,25,23,0.12)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>
    ),
  },
  {
    className: "project-visual-payments",
    label: "Payments",
    svg: (
      <svg viewBox="0 0 400 160" className="h-full w-full" aria-hidden>
        <path
          d="M0 110 Q100 60 200 110 T400 90"
          fill="none"
          stroke="rgba(180,83,9,0.3)"
          strokeWidth="3"
        />
        <path
          d="M0 130 Q120 80 240 130 T400 110"
          fill="none"
          stroke="rgba(47,143,111,0.25)"
          strokeWidth="2"
        />
        <rect x="48" y="40" width="200" height="48" rx="12" fill="rgba(255,253,248,0.7)" stroke="rgba(180,83,9,0.2)" />
        <rect x="68" y="58" width="80" height="8" rx="4" fill="rgba(180,83,9,0.35)" />
        <rect x="160" y="58" width="60" height="8" rx="4" fill="rgba(28,25,23,0.08)" />
      </svg>
    ),
  },
  {
    className: "project-visual-ops",
    label: "Operations",
    svg: (
      <svg viewBox="0 0 400 160" className="h-full w-full" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect
              x={32 + i * 68}
              y={100 - i * 14}
              width="48"
              height={40 + i * 8}
              rx="6"
              fill={`rgba(180,83,9,${0.12 + i * 0.04})`}
            />
          </g>
        ))}
        <line x1="32" y1="130" x2="368" y2="130" stroke="rgba(28,25,23,0.1)" strokeWidth="1" />
      </svg>
    ),
  },
  {
    className: "project-visual-vendor",
    label: "Integrations",
    svg: (
      <svg viewBox="0 0 400 160" className="h-full w-full" aria-hidden>
        <circle cx="200" cy="80" r="18" fill="rgba(180,83,9,0.25)" />
        {[
          [80, 50],
          [320, 50],
          [80, 110],
          [320, 110],
          [200, 30],
          [200, 130],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <line x1="200" y1="80" x2={cx} y2={cy} stroke="rgba(47,143,111,0.2)" strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r="10" fill="rgba(47,143,111,0.18)" />
          </g>
        ))}
      </svg>
    ),
  },
];

export default function ProjectVisual({ index }: { index: number }) {
  const visual = visuals[index % visuals.length];

  return (
    <div
      className={cn(
        "project-visual relative -mx-8 -mt-8 mb-6 h-36 overflow-hidden rounded-t-[19px] border-b border-line md:-mx-8",
        visual.className
      )}
    >
      <div className="absolute inset-0 opacity-90 transition-transform duration-500 group-hover:scale-[1.03]">
        {visual.svg}
      </div>
      <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-widest text-muted/70 uppercase">
        {visual.label}
      </span>
    </div>
  );
}
