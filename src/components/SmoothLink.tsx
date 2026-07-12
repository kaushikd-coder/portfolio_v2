"use client";

import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";

const NAV_OFFSET = -88; // matches globals.css section[id] scroll-margin-top (5.5rem)
const SCROLL_DURATION_MS = 1400;

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

function focusSection(target: Element) {
  if (!(target instanceof HTMLElement)) return;
  if (!target.hasAttribute("tabindex")) {
    target.tabIndex = -1;
  }
  target.focus({ preventScroll: true });
}

type SmoothLinkProps = React.ComponentProps<"a">;

export default function SmoothLink({
  href = "",
  className,
  children,
  onClick,
  ...props
}: SmoothLinkProps) {
  const lenis = useLenis();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !href.startsWith("#")) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const afterScroll = () => focusSection(target);

    if (lenis) {
      lenis.scrollTo(href, {
        offset: NAV_OFFSET,
        duration: 1.4,
        easing: easeOutExpo,
        onComplete: afterScroll,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(afterScroll, SCROLL_DURATION_MS);
    }
  };

  return (
    <a href={href} className={cn(className)} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
