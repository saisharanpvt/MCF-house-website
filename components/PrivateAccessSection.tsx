"use client";

import { useEffect, useRef, useState, MouseEvent } from "react";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import MagneticButton from "@/components/ui/MagneticButton";

export default function PrivateAccessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isInside, setIsInside] = useState(false);
  const rafRef = useRef<number>(0);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Lerp loop for luxury smooth lag effect
    const tick = () => {
      const ease = 0.08; // heavy, luxurious delay
      
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      if (spotlightRef.current) {
        // Update clipping circle position
        spotlightRef.current.style.clipPath = `circle(160px at ${currentPos.current.x}px ${currentPos.current.y}px)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    targetPos.current = { x, y };
  };

  const handleMouseEnter = () => {
    setIsInside(true);
    // Initialize position instantly on enter to prevent jumping
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "1";
    }
  };

  const handleMouseLeave = () => {
    setIsInside(false);
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <section
      ref={sectionRef}
      id="private-access"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-screen bg-[#17130F] overflow-hidden flex items-center justify-center cursor-none"
      style={{ zIndex: 12 }}
    >
      {/* BACKGROUND LAYER 1 - Dark near-black base with subtle typography */}
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        <SectionLabel number="07" className="text-white/20 mb-6">
          PRIVATE ARCHITECTURAL ACCESS
        </SectionLabel>
        
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium text-white/10 tracking-tight leading-none mb-6">
          Worlds Hiding In<br/>
          <span className="font-editorial italic text-white/5">Plain Sight</span>
        </h2>
        
        <p className="text-white/10 text-xs md:text-sm font-light max-w-sm tracking-wide">
          Move your cursor across the darkness to project light onto our private estate.
        </p>
      </div>

      {/* FOREGROUND LAYER 2 - Spotlight Reveal layer (Clips/Masks images and bright content) */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 z-10 w-full h-full pointer-events-none transition-opacity duration-700 ease-out"
        style={{
          clipPath: "circle(0px at 50% 50%)",
          opacity: 0,
          willChange: "clip-path"
        }}
      >
        {/* The revealed Image */}
        <Image
          src="/images/private-mansion.png"
          alt="Aureon Mansion"
          fill
          sizes="100vw"
          className="object-cover scale-105"
        />

        {/* Revealed bright content overlaid exactly on top */}
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-xl">
            <span className="text-[10px] font-mono text-[var(--champagne)] tracking-[0.2em] font-semibold mb-4 block">
              ESTATE DIRECTORY MMXXV
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium text-white tracking-tight leading-none mb-6">
              The Sovereign<br/>
              <span className="font-editorial italic text-[var(--champagne)]">Mansion Estate</span>
            </h2>
            <p className="text-white/80 text-xs md:text-sm font-light leading-relaxed max-w-md mx-auto mb-8">
              A private compound suspended high above the cliffside. Complete visual concealment, off-grid water extraction, and concrete blast-attenuating shells. Crafted for those who seek absolute sanctuary.
            </p>
            
            <div className="inline-block pointer-events-auto">
              <MagneticButton className="px-6 py-3 bg-[var(--champagne)] text-[var(--ink)] font-semibold text-[9px] uppercase tracking-widest rounded-full hover:bg-white hover:text-[var(--ink)] transition-colors duration-300">
                Request Biometric Entry
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Fallback spotlight movement on mobile/touch devices where mouseMove is missing */}
      <div className="absolute inset-0 md:hidden z-10 bg-radial-spotlight pointer-events-none" 
        style={{
          background: "radial-gradient(circle 180px at 50% 45%, transparent 99%, rgba(23,19,15,0.92) 100%)"
        }}
      />
      
      {/* Mobile-only static card content beneath */}
      <div className="absolute bottom-16 left-6 right-6 md:hidden z-20 text-center flex flex-col items-center">
        <h3 className="text-white font-display text-lg mb-2">The Sovereign Mansion</h3>
        <p className="text-white/60 text-[10px] uppercase tracking-widest mb-4">Discreet Sanctuary</p>
        <button className="px-4 py-2 border border-white/20 text-white text-[9px] uppercase tracking-widest font-semibold rounded-full bg-white/5 backdrop-blur-xs">
          View Dossier
        </button>
      </div>
    </section>
  );
}
