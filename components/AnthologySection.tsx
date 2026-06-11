"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import MagneticButton from "@/components/ui/MagneticButton";

const PROJECTS = [
  {
    id: "villa-01",
    title: "Aura Floating Villa",
    location: "Maldives, Private Atoll",
    year: "MMXXV",
    image: "/images/projects/villa-01.png",
    description: "Suspended above crystalline water, a structure designed to dissolve the boundary between sea and sky.",
    stats: ["1,400 sq.m.", "Zero-edge pool", "Art Vault"]
  },
  {
    id: "tower-01",
    title: "Bronze Monolith Tower",
    location: "Geneva, Switzerland",
    year: "MMXXVI",
    image: "/images/projects/tower-01.png",
    description: "A vertical retreat clad in hand-burnished bronze, piercing the mist above Lake Geneva.",
    stats: ["42 Stories", "Helipad Access", "Private Observatory"]
  },
  {
    id: "estate-01",
    title: "Travertine Crest Estate",
    location: "Kyoto, Japan",
    year: "MMXXIV",
    image: "/images/projects/estate-01.png",
    description: "Carved into the forest ridge, celebrating the raw weight of travertine and the quietness of mountain light.",
    stats: ["3.2 Hectares", "Thermal Onsen", "Tea Pavilion"]
  }
];

export default function AnthologySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const scrollSection = scrollSectionRef.current;
    const track = trackRef.current;
    if (!scrollSection || !track) return;

    const ctx = gsap.context(() => {
      // Calculate how far to scroll horizontally
      const scrollWidth = track.scrollWidth - window.innerWidth;

      // Pin the section and scroll the track horizontally
      gsap.to(track, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: scrollSection,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          invalidateOnRefresh: true
        }
      });

      // Parallax effect on images as we scroll
      imageRefs.current.forEach((imgContainer) => {
        if (!imgContainer) return;
        const img = imgContainer.querySelector("img");
        if (!img) return;

        gsap.fromTo(
          img,
          { xPercent: -12 },
          {
            xPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: imgContainer,
              containerAnimation: gsap.getById("horizontal-scroll") || undefined, // fallback sync
              start: "left right",
              end: "right left",
              scrub: true
            }
          }
        );
      });
    }, scrollSection);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={scrollSectionRef}
      id="anthology"
      className="relative w-full h-screen overflow-hidden bg-[var(--surface)]"
      style={{ zIndex: 12 }}
    >
      <div 
        ref={trackRef} 
        className="absolute top-0 left-0 h-full flex items-center pl-12 md:pl-24 pr-[25vw] py-16 will-change-transform"
      >
        {/* Intro Card */}
        <div className="w-[30vw] min-w-[320px] h-full flex flex-col justify-center pr-12 md:pr-24 flex-shrink-0">
          <SectionLabel number="02" className="mb-6">
            ANTHOLOGY
          </SectionLabel>
          <h2 className="text-section-title text-[var(--ink)] mb-6">
            Impossible<br/>
            <span className="font-editorial italic text-[var(--champagne)]">Worlds</span>
          </h2>
          <p className="text-[var(--muted-ink)] text-sm md:text-base font-light leading-relaxed max-w-sm mb-8">
            Each creation is a private world, designed for those who seek sanctuary, precision, and emotional architecture.
          </p>
          <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-widest text-[var(--ink)]">
            <span>Scroll horizontally</span>
            <div className="w-12 h-[1px] bg-[var(--stone)]" />
          </div>
        </div>

        {/* Project Cards */}
        {PROJECTS.map((project, index) => (
          <div
            key={project.id}
            className="w-[45vw] min-w-[420px] md:min-w-[550px] lg:min-w-[700px] h-[75vh] flex-shrink-0 mr-12 md:mr-24 relative flex flex-col justify-between group"
          >
            {/* Top Info */}
            <div className="flex justify-between items-baseline border-b border-[var(--stone)]/30 pb-4">
              <span className="text-[10px] font-mono text-[var(--muted-ink)] uppercase tracking-[0.2em]">
                Project {index + 1}
              </span>
              <span className="font-editorial italic text-sm text-[var(--champagne)]">
                {project.year}
              </span>
            </div>

            {/* Main Image Frame (Parallax Container) */}
            <div 
              ref={(el) => { imageRefs.current[index] = el; }}
              className="relative w-full h-[60%] overflow-hidden bg-[var(--stone)]/10 rounded-[2px]"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="object-cover scale-110 will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.15]"
              />
              {/* Subtle Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/40 via-transparent to-transparent opacity-80" />
              
              {/* Card Hover Meta */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end text-white">
                <div>
                  <h3 className="font-display font-semibold text-lg md:text-2xl tracking-wide">
                    {project.title}
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-white/70 mt-1">
                    {project.location}
                  </p>
                </div>
                <div className="hidden md:flex gap-4">
                  {project.stats.map((stat, i) => (
                    <div key={i} className="text-right">
                      <span className="block text-[8px] uppercase text-white/50 tracking-wider">
                        {i === 0 ? "Scale" : i === 1 ? "Feature" : "Security"}
                      </span>
                      <span className="text-xs font-light">{stat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Info & CTA */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-4">
              <p className="text-[var(--muted-ink)] text-xs md:text-sm font-light leading-relaxed max-w-md">
                {project.description}
              </p>
              
              <div className="flex-shrink-0">
                <MagneticButton className="px-5 py-2.5 bg-transparent border border-[var(--stone)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white hover:border-[var(--ink)] text-[9px] uppercase tracking-widest font-medium rounded-full transition-all duration-300">
                  Explore World
                </MagneticButton>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
