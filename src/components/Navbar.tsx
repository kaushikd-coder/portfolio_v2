"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile } from "@/lib/data";
import Logo from "@/components/Logo";
import SmoothLink from "@/components/SmoothLink";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const navShadow = useTransform(
    scrollY,
    [0, 80],
    ["0 0 0 rgba(0,0,0,0)", "0 4px 24px rgba(120,96,40,0.08)"]
  );

  useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 24));
  }, [scrollY]);

  return (
    <motion.header
      className={`sticky top-0 z-50 border-b px-6 transition-[background,border-color] duration-300 md:px-10 ${
        scrolled
          ? "border-line/80 bg-background/95 backdrop-blur-lg"
          : "border-line bg-background/90 backdrop-blur-md"
      }`}
      style={{ boxShadow: navShadow }}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between py-4">
        <SmoothLink
          href="#top"
          className="transition-opacity hover:opacity-85"
          aria-label="Kaushik Das — back to top"
        >
          <Logo />
        </SmoothLink>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <SmoothLink
              key={link.href}
              href={link.href}
              className="nav-link text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </SmoothLink>
          ))}
        </nav>

        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-[transform,opacity] hover:scale-[1.03] hover:opacity-90"
        >
          Contact
        </a>
      </div>
    </motion.header>
  );
}
