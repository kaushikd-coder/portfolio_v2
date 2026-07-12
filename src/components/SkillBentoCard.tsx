"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const groupAccents: Record<string, string> = {
  Languages: "bg-accent-soft",
  Frontend: "bg-accent",
  Backend: "bg-accent-2",
  "DevOps & Tools": "bg-accent-soft",
  Practices: "bg-muted",
};

export default function SkillBentoCard({
  title,
  items,
  className,
  delay = 0,
}: {
  title: string;
  items: string[];
  className?: string;
  delay?: number;
}) {
  const dot = groupAccents[title] ?? "bg-muted";

  return (
    <motion.article
      className={cn("paper-card group relative overflow-hidden p-6 md:p-8", className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="pointer-events-none absolute -right-6 -top-6 size-28 rounded-full bg-accent/6 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />

      <div className="flex items-center gap-2.5">
        <span className={cn("size-1.5 rounded-full", dot)} />
        <h3 className="font-display text-xl font-semibold">{title}</h3>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge
            key={item}
            className="transition-all duration-300 hover:border-accent/35 hover:bg-accent/5 hover:text-foreground"
          >
            {item}
          </Badge>
        ))}
      </div>
    </motion.article>
  );
}
