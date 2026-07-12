import Reveal from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="relative border-b border-line px-6 py-20 md:px-10 md:py-28">
      <span className="section-index" aria-hidden>
        04
      </span>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label mb-8">Experience</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="font-display max-w-2xl text-3xl font-semibold md:text-4xl">
            Four years of shipping, measured in outcomes.
          </h2>
        </Reveal>

        <div className="mt-14 space-y-0 divide-y divide-line">
          {experience.map((item, i) => (
            <Reveal
              key={item.company}
              delay={0.04 + i * 0.04}
              className="grid gap-6 py-10 md:grid-cols-[220px_1fr] md:gap-12"
            >
              <div>
                <p className="font-mono text-xs text-muted">{item.period}</p>
                <h3 className="font-display mt-2 text-2xl font-semibold">{item.company}</h3>
                <p className="mt-1 text-sm text-muted">
                  {item.role} · {item.location}
                </p>
              </div>

              <div>
                <ul className="space-y-4">
                  {item.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-sm leading-relaxed text-muted md:text-base"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tech.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
