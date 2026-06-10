"use client";

import { useDispatch } from "react-redux";
import { ArrowLeft } from "lucide-react";
import { returnToOrbit } from "../store";

export function ReturnToOrbit() {
  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(returnToOrbit())}
      className="fixed top-24 left-6 md:left-12 z-50 flex items-center gap-3 px-4 py-2.5 rounded-full glass border border-white/10 text-[10px] font-mono uppercase tracking-[0.25em] text-white/60 hover:text-[#60a5fa] hover:border-[#60a5fa]/30 transition-all"
      data-cursor-hover
    >
      <ArrowLeft size={14} />
      Return to Solar System
    </button>
  );
}
