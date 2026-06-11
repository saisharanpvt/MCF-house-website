"use client";

import SectionLabel from "@/components/ui/SectionLabel";

const AWARDS = [
  {
    institution: "Global Architecture Review",
    year: "MMXXV",
    award: "Sovereign Structural Design Award",
    project: "Aura Floating Villa"
  },
  {
    institution: "Palladio Architectural Council",
    year: "MMXXIV",
    award: "Excellence in Travertine Craftsmanship",
    project: "Travertine Crest Estate"
  },
  {
    institution: "International Architectural Association",
    year: "MMXXV",
    award: "Private World Commission of the Year",
    project: "Bronze Monolith Tower"
  }
];

export default function AwardsSection() {
  return (
    <section 
      id="awards"
      className="relative py-24 bg-[var(--background)] border-t border-[var(--stone)]/20"
      style={{ zIndex: 11 }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="mb-16 text-center md:text-left">
          <SectionLabel number="04b" className="mb-3 justify-center md:justify-start">
            RECOGNITION
          </SectionLabel>
          <h2 className="text-2xl md:text-3xl font-display font-medium text-[var(--ink)] tracking-tight">
            Accolades <span className="font-editorial italic text-[var(--champagne)]">of Integrity</span>
          </h2>
        </div>

        {/* Awards List */}
        <div className="flex flex-col border-t border-[var(--stone)]/30">
          {AWARDS.map((item, index) => (
            <div 
              key={index} 
              className="flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-b border-[var(--stone)]/20 gap-4 group hover:bg-[rgba(200,169,106,0.02)] px-4 transition-colors duration-300"
            >
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-mono text-[var(--muted-ink)] uppercase tracking-[0.25em] mb-1">
                  {item.institution}
                </span>
                <h3 className="text-base md:text-lg font-display font-medium text-[var(--ink)]">
                  {item.award}
                </h3>
              </div>

              <div className="flex items-center gap-8 text-left md:text-right w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-[var(--stone)]/10 pt-4 md:pt-0">
                <div className="flex flex-col">
                  <span className="text-[8px] uppercase tracking-wider text-[var(--muted-ink)] mb-0.5">
                    COMMISSION
                  </span>
                  <span className="text-xs font-light text-[var(--ink)]">
                    {item.project}
                  </span>
                </div>

                <span className="font-editorial italic text-base text-[var(--champagne)] font-medium">
                  {item.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
