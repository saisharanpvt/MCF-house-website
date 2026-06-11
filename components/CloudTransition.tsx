"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";

export default function CloudTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cloud1Ref = useRef<HTMLDivElement>(null);
  const cloud2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cloud1 = cloud1Ref.current;
    const cloud2 = cloud2Ref.current;
    if (!cloud1 || !cloud2) return;

    // Continuous smooth looping drift animation using GSAP
    gsap.fromTo(
      cloud1,
      { xPercent: -50 },
      {
        xPercent: 50,
        repeat: -1,
        duration: 45,
        ease: "none"
      }
    );

    gsap.fromTo(
      cloud2,
      { xPercent: 50 },
      {
        xPercent: -50,
        repeat: -1,
        duration: 60,
        ease: "none"
      }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[30vh] overflow-hidden bg-gradient-to-b from-[var(--surface)] to-[var(--background)] pointer-events-none"
      style={{ zIndex: 10 }}
    >
      {/* Cloud layer 1 */}
      <div
        ref={cloud1Ref}
        className="absolute inset-0 opacity-40 mix-blend-screen bg-repeat-x scale-y-[1.3]"
        style={{
          backgroundImage: "url(/images/cloud-overlay.png)",
          backgroundSize: "contain",
          backgroundPosition: "center"
        }}
      />

      {/* Cloud layer 2 (reversed and slower) */}
      <div
        ref={cloud2Ref}
        className="absolute inset-0 opacity-30 mix-blend-screen bg-repeat-x scale-y-[1.1] scale-x-[-1]"
        style={{
          backgroundImage: "url(/images/cloud-overlay.png)",
          backgroundSize: "contain",
          backgroundPosition: "center"
        }}
      />

      {/* Soft gradient edges */}
      <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[var(--surface)] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--background)] to-transparent" />
    </div>
  );
}
