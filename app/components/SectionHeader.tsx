"use client";

interface SectionHeaderProps {
  number: string;
  label: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  number,
  label,
  title,
  highlight,
  description,
  align = "left",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`section-header mb-16 md:mb-24 max-w-4xl ${alignClass}`}>
      <div className={`flex items-center gap-4 mb-6 ${align === "center" ? "justify-center" : ""}`}>
        <span className="text-[10px] font-mono text-[#c9a96e]/60 tracking-[0.3em]">{number}</span>
        <div className="h-px w-12 bg-gradient-to-r from-[#c9a96e]/40 to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.35em] text-white/30">{label}</span>
      </div>
      <h2 className="text-4xl md:text-6xl lg:text-7xl font-[family-name:var(--font-display)] text-[#f5f0e8] leading-[1.05]">
        {title}
        {highlight && (
          <>
            <br />
            <span className="text-shimmer italic">{highlight}</span>
          </>
        )}
      </h2>
      {description && (
        <p className={`mt-6 text-base md:text-lg text-white/40 leading-relaxed max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
