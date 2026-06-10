"use client";

import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
}

export default function SectionWrapper({ children, id }: SectionWrapperProps) {
  return (
    <div id={id} className="relative w-full">
      {children}
    </div>
  );
}
