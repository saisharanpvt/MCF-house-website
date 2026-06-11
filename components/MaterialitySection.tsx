"use client";

import { useRef, MouseEvent } from "react";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import { gsap } from "@/lib/gsap";

const MATERIALS = [
  {
    id: "travertine",
    name: "Tivoli Travertine",
    type: "Stone",
    origin: "Tivoli, Italy",
    image: "/images/materials/travertine.png",
    description: "Formed over millennia by mineral springs, our travertine is left unfilled to preserve its raw volcanic pores. It absorbs rather than reflects the light, shifting tone throughout the day."
  },
  {
    id: "bronze",
    name: "Honed Bronze",
    type: "Metal",
    origin: "Valais Foundry, Switzerland",
    image: "/images/materials/bronze.png",
    description: "Hot-oxidized and hand-rubbed with organic wax. As it is touched by water and wind, it develops a deep green-brown patina, recording the passage of time."
  },
  {
    id: "oak",
    name: "Fumed Mountain Oak",
    type: "Timber",
    origin: "Black Forest, Germany",
    image: "/images/materials/oak.png",
    description: "Sourced from slow-growth mountain forests, fumed with ammonia, and wire-brushed. The fuming deepens the natural grain to a velvety near-black charcoal tone."
  }
];

export default function MaterialitySection() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const img = card.querySelector(".material-image");
    if (!img) return;

    // Calculate mouse position relative to card bounds
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert to percentage values (-0.5 to 0.5 range)
    const px = (x / rect.width) - 0.5;
    const py = (y / rect.height) - 0.5;

    // Subtle parallax shift + scale magnification
    gsap.to(img, {
      x: px * 40,
      y: py * 40,
      scale: 1.12,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const img = card.querySelector(".material-image");
    if (!img) return;

    // Smooth reset
    gsap.to(img, {
      x: 0,
      y: 0,
      scale: 1.0,
      duration: 0.6,
      ease: "power3.out"
    });
  };

  return (
    <section 
      id="materiality"
      className="relative min-h-screen py-24 bg-[var(--surface)] flex flex-col justify-center px-6 md:px-16 lg:px-24"
      style={{ zIndex: 12 }}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[var(--stone)]/30 pb-12">
          <div>
            <SectionLabel number="04" className="mb-6">
              MATERIALITY
            </SectionLabel>
            <h2 className="text-section-title text-[var(--ink)]">
              Tactile<br/>
              <span className="font-editorial italic text-[var(--champagne)]">Honesty</span>
            </h2>
          </div>
          <p className="text-[var(--muted-ink)] text-sm md:text-base font-light leading-relaxed max-w-md">
            Luxury is not decoration. It is the precise selection of elements that age with dignity and respond directly to the natural climate.
          </p>
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {MATERIALS.map((material, index) => (
            <div
              key={material.id}
              ref={(el) => { cardRefs.current[index] = el; }}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
              className="relative h-[65vh] min-h-[480px] bg-[var(--background)] border border-[var(--stone)]/20 overflow-hidden flex flex-col justify-between p-8 group cursor-none"
            >
              {/* background image container */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <Image
                  src={material.image}
                  alt={material.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="material-image object-cover opacity-60 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-85 will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--surface)]/80 via-transparent to-[var(--ink)]/40" />
              </div>

              {/* Top Meta */}
              <div className="relative z-10 flex justify-between items-baseline">
                <span className="text-[9px] uppercase tracking-widest text-[var(--muted-ink)] font-semibold border-b border-[var(--stone)]/40 pb-1">
                  {material.type}
                </span>
                <span className="text-[10px] font-mono text-[var(--muted-ink)] font-light">
                  {material.origin}
                </span>
              </div>

              {/* Bottom Details */}
              <div className="relative z-10 text-left">
                <h3 className="text-xl md:text-2xl font-display font-medium text-[var(--ink)] mb-4">
                  {material.name}
                </h3>
                
                {/* Description - slides up and fades in on group hover */}
                <div className="h-0 opacity-0 overflow-hidden group-hover:h-auto group-hover:opacity-100 transition-all duration-700 ease-[var(--ease-out-aureon)]">
                  <p className="text-[var(--ink)] text-xs font-light leading-relaxed max-w-sm pt-2 border-t border-[var(--stone)]/30">
                    {material.description}
                  </p>
                </div>
                
                <span className="block mt-4 text-[9px] uppercase tracking-widest font-semibold text-[var(--champagne)] group-hover:opacity-0 transition-opacity duration-300">
                  Reveal Essence
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
