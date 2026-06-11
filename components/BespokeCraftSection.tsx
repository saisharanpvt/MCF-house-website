"use client";

import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitTextReveal from "@/components/ui/SplitTextReveal";
import MagneticButton from "@/components/ui/MagneticButton";

const CRAFT_ASPECTS = [
  {
    num: "I",
    title: "Structural Hermetics",
    desc: "Off-grid mechanical chambers, advanced geothermal extraction, and subterranean seismic dampening units designed to last for centuries."
  },
  {
    num: "II",
    title: "Celestial Mapping",
    desc: "Planes and facades calculated to align precisely with astronomical cycles. Living spaces are illuminated by natural solstices, and private observatories capture the cosmos."
  },
  {
    num: "III",
    title: "Acoustic Silence",
    desc: "Architectural geometries designed to isolate sound down to zero decibels. Hand-fitted acoustic basalt buffers eliminate all exterior frequency pollution."
  }
];

export default function BespokeCraftSection() {
  return (
    <section 
      id="bespoke-craft"
      className="relative min-h-screen py-24 bg-[var(--background)] flex items-center"
      style={{ zIndex: 11 }}
    >
      <div className="max-w-7xl mx-auto w-full px-6 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
        
        {/* Left Side: Imagery */}
        <div className="relative w-full h-[65vh] md:h-[75vh] bg-[var(--stone)]/10 rounded-[2px] overflow-hidden group">
          <Image
            src="/images/editorial/staircase.png"
            alt="Travertine spiral staircase detail"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-1000 ease-[var(--ease-out-aureon)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/40 via-transparent to-transparent pointer-events-none" />
          
          <div className="absolute bottom-8 left-8 text-white text-left">
            <span className="text-[9px] uppercase tracking-widest font-semibold text-[var(--champagne)] mb-2 block">
              TRAVERTINE DETAIL
            </span>
            <p className="font-editorial italic text-lg max-w-xs leading-relaxed">
              "The spiral staircase, carved from travertine block, winding slowly towards zenith light."
            </p>
          </div>
        </div>

        {/* Right Side: Editorial specifications */}
        <div className="flex flex-col text-left">
          <SectionLabel number="03b" className="mb-6">
            ENGINEERING SPECIFICATION
          </SectionLabel>

          <h2 className="text-3xl md:text-5xl font-display font-medium text-[var(--ink)] tracking-tight leading-tight mb-8">
            Preternatural<br/>
            <span className="font-editorial italic text-[var(--champagne)]">Architecture</span>
          </h2>

          <p className="text-[var(--muted-ink)] text-sm md:text-base font-light leading-relaxed mb-12 max-w-lg">
            Luxury is not skin-deep. It is the meticulous layering of structural hermetics, astronomical mapping, and high-frequency insulation that converts a physical structure into a sovereign world.
          </p>

          {/* Staggered lists */}
          <div className="flex flex-col gap-8 mb-12">
            {CRAFT_ASPECTS.map((aspect) => (
              <div key={aspect.num} className="flex gap-6 border-b border-[var(--stone)]/30 pb-6">
                <span className="font-editorial italic text-2xl text-[var(--champagne)] font-semibold w-8 flex-shrink-0">
                  {aspect.num}
                </span>
                <div>
                  <h3 className="text-lg font-display font-medium text-[var(--ink)] mb-2">
                    {aspect.title}
                  </h3>
                  <p className="text-[var(--muted-ink)] text-xs font-light leading-relaxed max-w-md">
                    {aspect.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <MagneticButton className="px-6 py-3 bg-transparent border border-[var(--stone)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white hover:border-[var(--ink)] text-[9px] uppercase tracking-widest font-semibold rounded-full transition-all duration-300">
              Request Dossier
            </MagneticButton>
          </div>
        </div>

      </div>
    </section>
  );
}
