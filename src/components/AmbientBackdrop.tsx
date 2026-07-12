export default function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden>
      <div className="ambient-seal ambient-seal--top" />
      <div className="ambient-seal ambient-seal--bottom" />
      <div className="ambient-orb ambient-orb--amber" />
      <div className="ambient-orb ambient-orb--teal" />
      <div className="ambient-orb ambient-orb--cream" />
      <svg
        className="ambient-mesh"
        viewBox="-600 -500 2200 2100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="mesh-amber" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(180, 83, 9, 0.18)" />
            <stop offset="55%" stopColor="rgba(217, 119, 6, 0.07)" />
            <stop offset="100%" stopColor="rgba(180, 83, 9, 0)" />
          </linearGradient>
          <linearGradient id="mesh-teal" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(47, 143, 111, 0.15)" />
            <stop offset="55%" stopColor="rgba(47, 143, 111, 0.06)" />
            <stop offset="100%" stopColor="rgba(47, 143, 111, 0)" />
          </linearGradient>
        </defs>

        <g className="ambient-wave ambient-wave--teal">
          <path
            d="M-600 560 C80 500 300 660 520 600 S880 460 1600 540 L1600 1600 L-600 1600 Z"
            fill="url(#mesh-teal)"
          />
        </g>
        <g className="ambient-wave ambient-wave--amber">
          <path
            d="M-600 280 C120 220 320 360 580 300 S940 180 1600 240 L1600 -500 L-600 -500 Z"
            fill="url(#mesh-amber)"
          />
        </g>

        <g transform="translate(1180 320)">
          <g className="ambient-rings ambient-rings--amber">
            <ellipse cx="0" cy="0" rx="280" ry="180" />
            <ellipse cx="0" cy="0" rx="220" ry="140" />
            <ellipse cx="0" cy="0" rx="160" ry="100" />
          </g>
        </g>
        <g transform="translate(180 900)">
          <g className="ambient-rings ambient-rings--teal">
            <ellipse cx="0" cy="0" rx="240" ry="160" />
            <ellipse cx="0" cy="0" rx="180" ry="120" />
          </g>
        </g>
      </svg>
      <div className="ambient-dots" />
    </div>
  );
}
