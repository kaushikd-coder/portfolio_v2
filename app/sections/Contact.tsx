"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, MapPin, Send, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/SocialIcons";
import { SectionHeader } from "../components/SectionHeader";
import { ParallaxLayer } from "../components/ParallaxLayer";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setFormData({ name: "", email: "", message: "" });
    alert("Message sent! I'll get back to you soon.");
  };

  return (
    <section ref={sectionRef} id="contact" className="section-orbit relative section-padding py-32 md:py-48 min-h-screen flex items-center overflow-hidden lg:pr-56" style={{ "--planet-color": "#fde68a" } as React.CSSProperties}>
      <ParallaxLayer speed={60} direction="down" className="absolute -left-20 bottom-0">
        <div className="text-[16rem] font-[family-name:var(--font-display)] text-white/[0.015] leading-none select-none">
          Fin
        </div>
      </ParallaxLayer>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="contact-reveal">
            <SectionHeader
              number="05"
              label="Contact"
              title="Let&apos;s create"
              highlight="something timeless"
            />
            <p className="text-white/40 leading-relaxed mb-12 max-w-md -mt-8">
              Have a project in mind or want to collaborate? I&apos;m always open to
              discussing new opportunities and bold ideas.
            </p>

            <div className="space-y-6 mb-10">
              <a
                href="mailto:kaushik@example.com"
                className="flex items-center gap-5 group"
                data-cursor-hover
              >
                <div className="p-3 rounded-xl border border-[#c9a96e]/20 text-[#c9a96e] group-hover:glow-gold transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/20">Email</div>
                  <div className="text-white/70 group-hover:text-[#c9a96e] transition-colors">
                    kaushik@example.com
                  </div>
                </div>
              </a>
              <div className="flex items-center gap-5">
                <div className="p-3 rounded-xl border border-white/[0.06] text-white/40">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/20">Location</div>
                  <div className="text-white/70">Tripura, India — Remote Worldwide</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[
                { Icon: GitHubIcon, label: "GitHub", href: "https://github.com" },
                { Icon: LinkedInIcon, label: "LinkedIn", href: "https://linkedin.com" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cinema text-[10px] !py-3 !px-5"
                  data-cursor-hover
                >
                  <Icon size={14} />
                  <span className="relative z-10">{label}</span>
                  <ArrowUpRight size={12} className="relative z-10 opacity-40" />
                </a>
              ))}
            </div>
          </div>

          <div className="contact-reveal">
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 md:p-10 space-y-6 border border-white/[0.06]">
              {[
                { key: "name", label: "Name", type: "text", placeholder: "Your name" },
                { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-white/30 mb-3">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="w-full px-0 py-3 bg-transparent border-b border-white/[0.08] text-[#f5f0e8] placeholder:text-white/15 focus:outline-none focus:border-[#c9a96e]/40 transition-colors"
                    placeholder={field.placeholder}
                  />
                </div>
              ))}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/30 mb-3">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-0 py-3 bg-transparent border-b border-white/[0.08] text-[#f5f0e8] placeholder:text-white/15 focus:outline-none focus:border-[#c9a96e]/40 transition-colors resize-none"
                  placeholder="Tell me about your vision..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-cinema-primary w-full justify-center mt-4 disabled:opacity-40"
                data-cursor-hover
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-[#c9a96e]/30 border-t-[#c9a96e] rounded-full animate-spin" />
                ) : (
                  <>
                    <span className="relative z-10">Send Message</span>
                    <Send size={14} className="relative z-10" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
