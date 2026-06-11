"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";

const MANIFESTO_TEXT = "We do not build homes. We summon private worlds suspended between earth and sky, between memory and longing for those who have seen everything and still expect to be moved.";

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wordsContainer = wordsRef.current;
    if (!section || !wordsContainer) return;

    const words = wordsContainer.querySelectorAll(".manifesto-word");

    const ctx = gsap.context(() => {
      // Pin the section
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=200%",
        pin: true,
        pinSpacing: true,
      });

      // Animate each word with staggered reveal
      gsap.fromTo(
        words,
        {
          opacity: 0.08,
          scale: 0.96,
          filter: "blur(4px)",
        },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=180%",
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const words = MANIFESTO_TEXT.split(" ");

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-16 lg:px-24 bg-[var(--background)]"
    >
      {/* Radial warm glow */}
      <div className="absolute inset-0 gradient-radial-warm pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <SectionLabel number="01" className="justify-center mb-12">
          MANIFESTO
        </SectionLabel>

        <div ref={wordsRef} className="text-manifesto text-[var(--ink)]">
          {words.map((word, i) => (
            <span
              key={i}
              className="manifesto-word inline-block mr-[0.3em] will-change-transform"
            >
              {word}
            </span>
          ))}
        </div>

        <div className="mt-16 flex items-center justify-center gap-6">
          <div className="w-16 h-[1px] bg-[var(--stone)]" />
          <span className="font-editorial italic text-[var(--champagne)] text-lg tracking-wide">
            Est. MMXXIV
          </span>
          <div className="w-16 h-[1px] bg-[var(--stone)]" />
        </div>
      </div>
    </section>
  );
}
