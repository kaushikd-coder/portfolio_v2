import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";

const socials = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
];

export default function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="relative px-6 py-20 md:px-10 md:py-28">
      <span className="section-index" aria-hidden>
        06
      </span>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label mb-8">Contact</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="font-display max-w-2xl text-3xl font-semibold md:text-5xl">
            Let&apos;s build something{" "}
            <span className="italic text-accent">worth shipping.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-10 inline-flex items-center gap-3 text-xl text-foreground transition-colors hover:text-accent md:text-2xl"
          >
            {profile.email}
            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-wrap gap-6">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </Reveal>

        <footer className="mt-20 flex flex-col justify-between gap-3 border-t border-line pt-8 text-sm text-muted md:flex-row">
          <span>© {new Date().getFullYear()} Kaushik Das</span>
          <span>{profile.location} · Remote worldwide</span>
        </footer>
      </div>
    </section>
  );
}
