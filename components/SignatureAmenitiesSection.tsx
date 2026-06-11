"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

const AMENITIES = [
  {
    id: "spa",
    title: "Basalt Thermal Spa",
    subtitle: "Sanctuary for the Senses",
    desc: "Carved entirely from local dark basalt stone. Heated by geo-exchange pipes, featuring zero-light float chambers, cold plunge wells, and high-frequency acoustic sound therapy baths.",
    stats: ["38.5°C Pool", "Acoustic Bath", "Sound Therapy"],
    image: "/images/amenities/spa.png"
  },
  {
    id: "vault",
    title: "Climate Art Vault",
    subtitle: "Securing Legacies",
    desc: "A subterranean, biometric-secured art vault with military-grade climate control. Designed to preserve physical masterworks, high-value collections, and digital archives across generations.",
    stats: ["18°C Stable", "45% Humidity", "Biometric Lock"],
    image: "/images/amenities/vault.png"
  },
  {
    id: "pool",
    title: "Infinity Sky Pool",
    subtitle: "Suspended Horizon",
    desc: "A sixty-meter infinity-edge pool cantilevering over the valley. The glass floor gives the sensation of swimming directly through the clouds, dissolving the boundary between water and sky.",
    stats: ["60m Cantilever", "Glass Bottom", "Salt Filtered"],
    image: "/images/amenities/pool.png"
  }
];

export default function SignatureAmenitiesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftStickyRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const curtainRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const leftSticky = leftStickyRef.current;
    if (!container || !leftSticky) return;

    const ctx = gsap.context(() => {
      // Pin the left panel while the right panel scrolls
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        pin: leftSticky,
        pinSpacing: false
      });

      // Track active index based on right panel positions
      AMENITIES.forEach((_, index) => {
        const item = itemRefs.current[index];
        const curtain = curtainRefs.current[index];
        if (!item || !curtain) return;

        // Curtain reveal animation (clipping reveal)
        gsap.fromTo(
          curtain,
          { scaleY: 1 },
          {
            scaleY: 0,
            transformOrigin: "top",
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: item,
              start: "top 75%",
              end: "top 35%",
              scrub: true
            }
          }
        );

        // Image parallax shift
        const img = item.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -15 },
            {
              yPercent: 15,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: true
              }
            }
          );
        }

        // Active index sync
        ScrollTrigger.create({
          trigger: item,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => {
            if (self.isActive) {
              setActiveIndex(index);
            }
          }
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="amenities"
      className="relative w-full bg-[var(--background)] flex flex-col md:flex-row"
      style={{ zIndex: 12 }}
    >
      {/* Left Column - Sticky Editorial Detail */}
      <div
        ref={leftStickyRef}
        className="w-full md:w-[40vw] h-screen flex flex-col justify-center px-8 md:pl-24 md:pr-12 bg-[var(--background)] border-r border-[var(--stone)]/20"
      >
        <SectionLabel number="05" className="mb-6">
          SIGNATURE AMENITIES
        </SectionLabel>

        {/* Info transition wrapper */}
        <div className="relative h-[320px] w-full">
          {AMENITIES.map((amenity, index) => (
            <div
              key={amenity.id}
              className={`absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-[var(--ease-out-aureon)] ${
                activeIndex === index
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 translate-y-8 pointer-events-none"
              }`}
            >
              <span className="text-[10px] font-mono text-[var(--champagne)] uppercase tracking-[0.2em] font-semibold mb-2">
                {amenity.subtitle}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-[var(--ink)] tracking-tight mb-6">
                {amenity.title}
              </h2>
              <p className="text-[var(--muted-ink)] text-xs md:text-sm font-light leading-relaxed max-w-sm mb-8">
                {amenity.desc}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 border-t border-[var(--stone)]/30 pt-6">
                {amenity.stats.map((stat, i) => (
                  <div key={i} className="text-left">
                    <span className="block text-[8px] uppercase tracking-wider text-[var(--muted-ink)] mb-1">
                      {i === 0 ? "Specification" : i === 1 ? "Class" : "Feature"}
                    </span>
                    <span className="text-xs font-semibold text-[var(--ink)]">
                      {stat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Progress indicator */}
        <div className="mt-12 flex gap-2">
          {AMENITIES.map((_, i) => (
            <div
              key={i}
              className={`h-[2px] rounded-full transition-all duration-500 ${
                activeIndex === i ? "w-8 bg-[var(--champagne)]" : "w-2 bg-[var(--stone)]/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Column - Scrolling Media */}
      <div 
        ref={rightScrollRef}
        className="w-full md:w-[60vw] flex flex-col px-6 md:px-24 py-[25vh] gap-[25vh]"
      >
        {AMENITIES.map((amenity, index) => (
          <div
            key={amenity.id}
            ref={(el) => { itemRefs.current[index] = el; }}
            className="relative w-full h-[65vh] md:h-[70vh] bg-[var(--stone)]/10 overflow-hidden rounded-[2px]"
          >
            {/* Curtain Mask overlay */}
            <div
              ref={(el) => { curtainRefs.current[index] = el; }}
              className="absolute inset-0 bg-[var(--surface)] z-10 origin-top pointer-events-none"
            />

            {/* Parallax Image */}
            <Image
              src={amenity.image}
              alt={amenity.title}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover scale-125 will-change-transform"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
