"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, MapPin, Send, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/SocialIcons";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-content",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setFormData({ name: "", email: "", message: "" });
    alert("Message sent! I'll get back to you soon.");
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-padding py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="contact-content">
            <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
              Get In Touch
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-space)] text-white mb-6">
              Let&apos;s build something <br />
              <span className="text-gradient">extraordinary</span>
            </h3>
            <p className="text-white/60 mb-8 leading-relaxed">
              Whether you have a project in mind, want to collaborate, or just want to
              say hi—I&apos;m always open to discussing new opportunities and creative ideas.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 text-white/70">
                <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-sm text-white/50">Email</div>
                  <a href="mailto:kaushik@example.com" className="hover:text-blue-400 transition-colors" data-cursor-hover>
                    kaushik@example.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white/70">
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-sm text-white/50">Location</div>
                  <span>Tripura, India (Remote Worldwide)</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg glass hover:bg-white/10 transition-all text-white/80 hover:text-white"
                data-cursor-hover
              >
                <GitHubIcon size={18} />
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg glass hover:bg-white/10 transition-all text-white/80 hover:text-white"
                data-cursor-hover
              >
                <LinkedInIcon size={18} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="contact-content">
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-500 hover:to-cyan-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed glow"
                data-cursor-hover
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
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