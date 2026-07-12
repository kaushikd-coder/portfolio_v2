import Reveal from "@/components/Reveal";
import SkillMarquee from "@/components/SkillMarquee";
import SkillBentoCard from "@/components/SkillBentoCard";
import { skillGroups } from "@/lib/data";

const bentoLayout = [
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-2 lg:col-span-3",
];

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="relative border-b border-line px-6 py-20 md:px-10 md:py-28">
      <span className="section-index" aria-hidden>
        03
      </span>

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label mb-8">Capabilities</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="font-display max-w-2xl text-3xl font-semibold text-foreground md:text-4xl">
            The stack behind{" "}
            <span className="italic text-accent">every ship.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            From typed frontends to hardened APIs — tools I reach for when speed and
            reliability both matter.
          </p>
        </Reveal>

        <Reveal delay={0.16} className="mt-12">
          <SkillMarquee />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {skillGroups.map((group, i) => (
            <SkillBentoCard
              key={group.title}
              title={group.title}
              items={group.items}
              className={bentoLayout[i]}
              delay={i * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
