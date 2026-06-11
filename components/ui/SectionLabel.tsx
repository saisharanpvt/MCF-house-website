"use client";

import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  number?: string;
}

export default function SectionLabel({ children, className, number }: SectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {number && (
        <span className="text-[var(--stone)] text-[10px] tracking-[0.15em] font-mono">
          {number}
        </span>
      )}
      <div className="w-8 h-[1px] bg-[var(--stone)]" />
      <span className="text-section-label">{children}</span>
    </div>
  );
}
