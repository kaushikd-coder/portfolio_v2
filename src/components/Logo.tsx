import { cn } from "@/lib/utils";

export default function Logo({
  className,
  showName = false,
  size = "md",
  decorative = false,
}: {
  className?: string;
  showName?: boolean;
  size?: "sm" | "md" | "lg";
  /** When true, hide from assistive tech (parent link supplies the name). */
  decorative?: boolean;
}) {
  const markSize = size === "sm" ? 32 : size === "lg" ? 52 : 38;

  return (
    <span className={cn("inline-flex items-center", className)}>
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden={decorative || undefined}
        aria-label={decorative ? undefined : "Kaushik Das"}
        role={decorative ? undefined : "img"}
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="10"
          fill="#fffdf8"
          stroke="#e7e2d8"
          strokeWidth="1.5"
        />

        {/* K — vertical stem */}
        <path
          d="M11.5 10.5v15"
          stroke="#1c1917"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* K — upper arm */}
        <path
          d="M11.5 18.2 23.5 10.5"
          stroke="#1c1917"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* K — lower arm */}
        <path
          d="M11.5 18.2 23.5 25.5"
          stroke="#1c1917"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <circle cx="27.5" cy="27.5" r="3" fill="#b45309" />
      </svg>

      {showName && (
        <span className="ml-3 font-display text-lg font-semibold tracking-tight text-foreground md:text-xl">
          Kaushik<span className="text-accent">.</span>
        </span>
      )}
    </span>
  );
}
