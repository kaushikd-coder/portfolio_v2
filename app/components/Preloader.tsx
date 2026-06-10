"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    tl.fromTo(".preloader-counter", { opacity: 0 }, { opacity: 1, duration: 0.4 })
      .to(".preloader-counter", {
        innerText: 100,
        duration: 1.6,
        snap: { innerText: 1 },
        ease: "power2.inOut",
        onUpdate: function () {
          const el = document.querySelector(".preloader-counter");
          if (el) el.textContent = String(Math.round(Number(this.targets()[0].innerText))).padStart(3, "0");
        },
      })
      .to(".preloader-line", { scaleX: 1, duration: 0.8, ease: "power4.inOut" }, "-=0.4")
      .to(".preloader-curtain", { scaleY: 0, duration: 1, ease: "power4.inOut", transformOrigin: "top" })
      .to(".preloader-wrap", { opacity: 0, duration: 0.3 }, "-=0.2");

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div className="preloader-wrap fixed inset-0 z-[200] flex items-center justify-center bg-[#050508]">
      <div className="text-center">
        <div className="preloader-counter text-6xl md:text-8xl font-[family-name:var(--font-display)] text-[#e8d5b0] tracking-widest mb-8">
          000
        </div>
        <div className="w-48 h-px bg-white/10 mx-auto overflow-hidden">
          <div className="preloader-line h-full w-full bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent origin-left" style={{ transform: "scaleX(0)" }} />
        </div>
        <p className="mt-6 text-[10px] uppercase tracking-[0.4em] text-white/30 font-mono">
          Loading Experience
        </p>
      </div>
      <div className="preloader-curtain absolute inset-0 bg-[#050508] origin-top" style={{ transform: "scaleY(1)" }} />
    </div>
  );
}
