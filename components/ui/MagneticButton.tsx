"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
}

export default function MagneticButton({ children, className, onClick, strength = 0.3 }: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    };

    const onLeave = () => {
      btn.style.transform = "translate3d(0, 0, 0)";
      btn.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
      setTimeout(() => { btn.style.transition = ""; }, 500);
    };

    btn.addEventListener("mousemove", onMove);
    btn.addEventListener("mouseleave", onLeave);
    return () => {
      btn.removeEventListener("mousemove", onMove);
      btn.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      className={cn("magnetic-area will-change-transform", className)}
    >
      {children}
    </button>
  );
}
