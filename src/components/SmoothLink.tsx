"use client";

import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";

const NAV_OFFSET = -80;

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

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

    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(href, {
        offset: NAV_OFFSET,
        duration: 1.4,
        easing: easeOutExpo,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <a href={href} className={cn(className)} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
