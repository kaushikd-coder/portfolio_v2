import Reveal from "@/components/Reveal";
import { GraduationCap, Award } from "lucide-react";
import { education, certifications } from "@/lib/data";

export default function Education() {
  return (
    <section className="relative border-b border-line px-6 py-20 md:px-10 md:py-28">
      <span className="section-index" aria-hidden>
        05
      </span>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label mb-8">Education</p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className="paper-card p-8 md:p-10">
            <GraduationCap className="size-5 text-accent-2" />
            <h3 className="font-display mt-5 text-2xl font-semibold">{education.school}</h3>
            <p className="mt-2 text-muted">{education.degree}</p>
            <p className="mt-1 text-sm text-muted">
              {education.period} · {education.location}
            </p>
            <p className="mt-6 inline-block rounded-full bg-background px-4 py-2 font-display text-lg font-semibold text-accent">
              {education.gpa}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="paper-card p-8 md:p-10">
            <Award className="size-5 text-accent" />
            <h3 className="font-display mt-5 text-2xl font-semibold">Certifications</h3>
            <ul className="mt-6 space-y-5">
              {certifications.map((cert) => (
                <li key={cert.title} className="border-l-2 border-line pl-4">
                  <p className="font-medium text-foreground">{cert.title}</p>
                  <p className="mt-1 text-sm text-muted">
                    {cert.org}
                    {cert.year ? ` · ${cert.year}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
