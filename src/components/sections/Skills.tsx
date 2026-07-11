import Reveal from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { skillGroups, marqueeSkills } from "@/lib/data";

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const items = [...marqueeSkills, ...marqueeSkills];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex shrink-0 items-center gap-6 pr-6 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {items.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="font-mono text-sm whitespace-nowrap text-muted/60"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line py-20 md:py-28">
      <div className="px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="section-label mb-8">Capabilities</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              Tools I use to ship fast.
            </h2>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-12">
        <MarqueeRow />
        <div className="mt-3">
          <MarqueeRow reverse />
        </div>
      </Reveal>

      <div className="mt-16 px-6 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.04} className="border-t border-line pt-8">
              <h3 className="font-display text-xl font-semibold">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
