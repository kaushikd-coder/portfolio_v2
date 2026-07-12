import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { profile, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="relative border-b border-line px-6 py-20 md:px-10 md:py-28">
      <span className="section-index" aria-hidden>
        01
      </span>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label mb-8">About</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="font-display max-w-3xl text-3xl leading-snug font-semibold md:text-4xl">
            I own features end-to-end — from API design to the interface users
            actually touch.
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {profile.summary}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.05 + i * 0.05} className="paper-card p-6">
              <p className="font-display text-3xl font-semibold text-accent md:text-4xl">
                <CountUp
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals ?? 0}
                />
              </p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
