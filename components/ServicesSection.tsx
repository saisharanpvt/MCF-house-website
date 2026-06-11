"use client";

import { useState } from "react";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import { MoveRight } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const SERVICES = [
  {
    id: "buy",
    title: "Summon",
    label: "AUREON BUY",
    image: "/images/buy.png",
    description: "Commissioning bespoke worlds. We guide you from geological search and initial structural concept through to key delivery of your custom private sanctuary.",
    offerings: [
      "Geological scouting & site sourcing",
      "Bespoke architectural commissioning",
      "Legal structuring & offshore zoning",
      "Artisan and engineering orchestration"
    ]
  },
  {
    id: "rent",
    title: "Inhabit",
    label: "AUREON RENT",
    image: "/images/rent.png",
    description: "Temporary residence in our curated anthology of completed properties. Fully staffed private worlds available for seasonal leasing to approved patrons.",
    offerings: [
      "Ultra-private seasonal estates",
      "Full estate staffing (concierge, chef, security)",
      "Aviation & yacht landing integration",
      "Invisible discretion protocols"
    ]
  },
  {
    id: "sell",
    title: "Transfer",
    label: "AUREON SELL",
    image: "/images/sell.png",
    description: "Facilitating the discreet transfer of architectural assets. Our private network ensures worlds are passed directly between patrons without public listing.",
    offerings: [
      "Direct off-market transactions",
      "Discreet visual assets preparation",
      "High-net-worth portfolio matchmaking",
      "Global wealth transfer orchestration"
    ]
  }
];

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="relative w-full h-screen bg-[var(--ink)] overflow-hidden flex flex-col justify-end"
      style={{ zIndex: 12 }}
    >
      {/* Header Overlay - Sticky feel */}
      <div className="absolute top-16 left-6 md:left-24 z-20 pointer-events-none">
        <SectionLabel number="06" className="text-white/40 mb-3">
          PRIVATE OFFICE
        </SectionLabel>
        <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight">
          Services <span className="font-editorial italic text-[var(--champagne)]">Without Public Record</span>
        </h2>
      </div>

      {/* 3-Column Accordion */}
      <div className="w-full h-full flex flex-col md:flex-row">
        {SERVICES.map((service, index) => {
          const isHovered = hoveredIndex === index;
          const isAnyHovered = hoveredIndex !== null;
          
          // Width calculation
          let colWidth = "md:w-1/3";
          if (isAnyHovered) {
            colWidth = isHovered ? "md:w-[50vw]" : "md:w-[25vw]";
          }

          return (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative h-1/3 md:h-full flex flex-col justify-end p-8 md:p-16 border-b md:border-b-0 md:border-r border-white/10 transition-all duration-700 ease-aureon-out overflow-hidden group ${colWidth}`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`object-cover transition-all duration-1000 ease-[var(--ease-out-aureon)] ${
                    isHovered ? "scale-105 opacity-55 grayscale-0" : "scale-110 opacity-20 grayscale"
                  }`}
                />
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-[var(--ink)]/40 to-transparent" />
              </div>

              {/* Content Panel */}
              <div className="relative z-10 flex flex-col justify-end h-[60%] w-full text-white text-left">
                {/* Serial marker */}
                <span className="text-[10px] font-mono text-[var(--champagne)] tracking-[0.2em] font-semibold mb-2">
                  {service.label}
                </span>

                {/* Title */}
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium tracking-tight mb-4 flex items-center gap-3">
                  {service.title}
                  <MoveRight className="w-6 h-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out text-[var(--champagne)]" />
                </h3>

                {/* Description - always visible but slides down slightly on unhover */}
                <p className="text-white/70 text-xs md:text-sm font-light leading-relaxed max-w-sm mb-6 transition-all duration-500">
                  {service.description}
                </p>

                {/* Offerings list - slides up on hover */}
                <div
                  className={`transition-all duration-700 ease-[var(--ease-out-aureon)] overflow-hidden ${
                    isHovered ? "max-h-[220px] opacity-100 mb-8 border-t border-white/10 pt-6" : "max-h-0 opacity-0 mb-0"
                  }`}
                >
                  <ul className="flex flex-col gap-3">
                    {service.offerings.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs text-white/80 font-light">
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--champagne)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA */}
                <div className="h-0 opacity-0 overflow-hidden group-hover:h-auto group-hover:opacity-100 transition-all duration-500">
                  <MagneticButton className="px-6 py-3 bg-[var(--champagne)] text-[var(--ink)] font-semibold text-[9px] uppercase tracking-widest rounded-full hover:bg-white hover:text-[var(--ink)] transition-colors duration-300">
                    Acquire Access
                  </MagneticButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
