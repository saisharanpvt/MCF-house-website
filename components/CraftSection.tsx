"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ThreeArchitecturalFragment from "./ThreeArchitecturalFragment";
import SectionLabel from "@/components/ui/SectionLabel";

const SEQUENCE_STEPS = [
  {
    title: "Preternatural Geometry",
    italic: "Precision made emotional",
    desc: "Planes of hand-cast travertine and steel floating in suspension. Each line is drawn to align perfectly with the seasonal solstices, sculpting light into a daily ritual."
  },
  {
    title: "The Detail of Bronze",
    italic: "Indestructible sanctuary",
    desc: "Columns clad in hand-burnished, marine-grade bronze. Resistant to centuries, catching the sunrise with warm metallic reflectivity."
  },
  {
    title: "Reflecting Water Pools",
    italic: "Dissolving coordinates",
    desc: "Zero-edge water planes that mirror the sky. By night, the water reflects volumetric projections of astronomical maps, turning the villa into a stellar compass."
  }
];

export default function CraftSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const sticky = stickyRef.current;
    const textGroup = textGroupRef.current;
    if (!container || !sticky || !textGroup) return;

    const textBlocks = textGroup.querySelectorAll(".craft-text-block");

    const ctx = gsap.context(() => {
      // Pin the section while scrolling through the sequence
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        pin: sticky,
        pinSpacing: false,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        }
      });

      // Staggered fade in/out of the text steps
      textBlocks.forEach((block, index) => {
        const triggerStart = `${(index / SEQUENCE_STEPS.length) * 100}%`;
        const triggerEnd = `${((index + 1) / SEQUENCE_STEPS.length) * 100}%`;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: `top+=${(index / SEQUENCE_STEPS.length) * window.innerHeight * 2} top`,
            end: `top+=${((index + 0.8) / SEQUENCE_STEPS.length) * window.innerHeight * 2} top`,
            scrub: 1
          }
        });

        tl.fromTo(
          block,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
        ).to(
          block,
          { opacity: 0, y: -40, duration: 0.4, ease: "power2.in" },
          "+=0.4"
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="craft"
      className="relative w-full bg-[var(--background)]"
      style={{ height: "300vh", zIndex: 11 }}
    >
      {/* Sticky Canvas and Overlay Container */}
      <div 
        ref={stickyRef} 
        className="sticky top-0 w-full h-screen overflow-hidden flex flex-col md:flex-row items-center justify-between"
      >
        {/* Left Side: Editorial Typography Sequence */}
        <div className="relative z-20 w-full md:w-[45vw] h-full flex flex-col justify-center px-8 md:pl-24 pr-8 md:pr-0 pointer-events-none">
          <SectionLabel number="03" className="mb-6">
            CRAFTED REALITY
          </SectionLabel>

          <div ref={textGroupRef} className="relative w-full h-[300px]">
            {SEQUENCE_STEPS.map((step, index) => (
              <div
                key={index}
                className="craft-text-block absolute inset-0 flex flex-col justify-center opacity-0 will-change-transform"
              >
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-display font-medium text-[var(--ink)] tracking-tight mb-3">
                  {step.title}
                </h2>
                <p className="font-editorial italic text-lg md:text-2xl text-[var(--champagne)] mb-6">
                  {step.italic}
                </p>
                <p className="text-[var(--muted-ink)] text-xs md:text-sm font-light leading-relaxed max-w-md">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="absolute bottom-16 left-8 md:left-24 hidden md:flex items-center gap-6">
            <span className="text-[10px] font-mono text-[var(--muted-ink)]">
              {Math.round(scrollProgress * 100)}% EXPLORED
            </span>
            <div className="w-32 h-[1px] bg-[var(--stone)]/30 relative">
              <div 
                className="absolute top-0 left-0 h-full bg-[var(--champagne)] transition-all duration-100"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Side: The 3D Fragment (Interactive backdrop) */}
        <div className="absolute inset-0 md:relative md:w-[55vw] h-full z-10 pointer-events-none md:pointer-events-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-transparent to-transparent z-20 hidden md:block" />
          <ThreeArchitecturalFragment scrollProgress={scrollProgress} />
        </div>
      </div>
    </section>
  );
}
