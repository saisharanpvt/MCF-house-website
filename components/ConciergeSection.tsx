"use client";

import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitTextReveal from "@/components/ui/SplitTextReveal";
import MagneticButton from "@/components/ui/MagneticButton";

const CONCIERGE_OFFERINGS = [
  {
    title: "Sovereign Discretion",
    desc: "Private office operations structured through off-shore trusts, providing absolute asset protection and nondisclosure compliance."
  },
  {
    title: "Operational Redundancy",
    desc: "Each world runs on independent power grids, deep water wells, private communications satellites, and secure supply chain protocols."
  },
  {
    title: "Silent Staffing",
    desc: "Estate keepers, security details, and culinary teams trained under absolute silence directives. They maintain the sanctuary without footprint."
  }
];

export default function ConciergeSection() {
  return (
    <section 
      id="concierge"
      className="relative min-h-screen py-24 bg-[var(--surface)] flex items-center"
      style={{ zIndex: 11 }}
    >
      <div className="max-w-7xl mx-auto w-full px-6 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
        
        {/* Left Side: Content */}
        <div className="flex flex-col text-left order-2 lg:order-1">
          <SectionLabel number="06b" className="mb-6">
            STEWARDSHIP
          </SectionLabel>

          <h2 className="text-3xl md:text-5xl font-display font-medium text-[var(--ink)] tracking-tight leading-tight mb-8">
            Invisible<br/>
            <span className="font-editorial italic text-[var(--champagne)]">Stewardship</span>
          </h2>

          <p className="text-[var(--muted-ink)] text-sm md:text-base font-light leading-relaxed mb-12 max-w-lg">
            Commissioning an estate is only the beginning. Our Private Office ensures it remains a sovereign world, operating with seamless security, absolute discretion, and complete off-grid reliability.
          </p>

          <div className="flex flex-col gap-8 mb-12">
            {CONCIERGE_OFFERINGS.map((offering, index) => (
              <div key={index} className="flex gap-4 items-start border-l-2 border-[var(--champagne)]/30 pl-6">
                <div>
                  <h3 className="text-base md:text-lg font-display font-medium text-[var(--ink)] mb-2">
                    {offering.title}
                  </h3>
                  <p className="text-[var(--muted-ink)] text-xs font-light leading-relaxed max-w-md">
                    {offering.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <MagneticButton className="px-6 py-3 bg-[var(--ink)] text-white hover:bg-[var(--champagne)] hover:text-[var(--ink)] text-[9px] uppercase tracking-widest font-semibold rounded-full transition-all duration-300">
              Establish Inquiry
            </MagneticButton>
          </div>
        </div>

        {/* Right Side: Imagery */}
        <div className="relative w-full h-[65vh] md:h-[75vh] bg-[var(--stone)]/10 rounded-[2px] overflow-hidden group order-1 lg:order-2">
          <Image
            src="/images/editorial/living.png"
            alt="Panoramic luxury sunlit living room"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-1000 ease-[var(--ease-out-aureon)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/40 via-transparent to-transparent pointer-events-none" />
          
          <div className="absolute bottom-8 left-8 text-white text-left">
            <span className="text-[9px] uppercase tracking-widest font-semibold text-[var(--champagne)] mb-2 block">
              PANORAMA SPACE
            </span>
            <p className="font-editorial italic text-lg max-w-xs leading-relaxed">
              "A sunlit travertine pavilion framing the endless shoreline."
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
