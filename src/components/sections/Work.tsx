import Reveal from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

export default function Work() {
  return (
    <section id="work" className="border-b border-line px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label mb-8">Selected Work</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="font-display max-w-2xl text-3xl font-semibold md:text-4xl">
            Production systems with measurable impact.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={0.05 + i * 0.05}
              className={project.size === "large" ? "md:col-span-2" : ""}
            >
              <article className="paper-card group flex h-full flex-col p-8">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-medium tracking-wide text-accent uppercase">
                    {project.category}
                  </p>
                  <ArrowUpRight className="size-4 text-muted transition-colors group-hover:text-accent" />
                </div>

                <h3 className="font-display mt-4 text-2xl font-semibold md:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted md:text-base">
                  {project.description}
                </p>

                <div className="mt-6 flex items-baseline gap-2 border-t border-line pt-5">
                  <span className="font-display text-2xl font-semibold text-foreground">
                    {project.metric.value}
                  </span>
                  <span className="text-xs text-muted">{project.metric.label}</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
