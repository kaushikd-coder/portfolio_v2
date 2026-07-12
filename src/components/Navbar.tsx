"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navShadow = useTransform(
    scrollY,
    [0, 80],
    ["0 0 0 rgba(0,0,0,0)", "0 4px 24px rgba(120,96,40,0.08)"]
  );

  useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 24));
  }, [scrollY]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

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
          onClick={() => setMenuOpen(false)}
        >
          <Logo decorative />
        </SmoothLink>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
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

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="hidden rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-[transform,opacity] hover:scale-[1.03] hover:opacity-90 sm:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-foreground transition-colors hover:border-accent/40 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            className="border-t border-line bg-background/98 px-6 py-5 backdrop-blur-lg md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col gap-4">
              {links.map((link) => (
                <li key={link.href}>
                  <SmoothLink
                    href={link.href}
                    className="block text-base text-foreground transition-colors hover:text-accent"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </SmoothLink>
                </li>
              ))}
              <li className="border-t border-line pt-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
