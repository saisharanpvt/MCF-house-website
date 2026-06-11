"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { initLenis, destroyLenis } from "@/lib/lenis";

// Core UI Components
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import FloatingNav from "@/components/FloatingNav";
import AtmosphereLayer from "@/components/AtmosphereLayer";

// Primary Sections
import HeroSection from "@/components/HeroSection";
import ManifestoSection from "@/components/ManifestoSection";
import AnthologySection from "@/components/AnthologySection";
import CraftSection from "@/components/CraftSection";
import BespokeCraftSection from "@/components/BespokeCraftSection";
import MaterialitySection from "@/components/MaterialitySection";
import CloudTransition from "@/components/CloudTransition";
import SignatureAmenitiesSection from "@/components/SignatureAmenitiesSection";
import ServicesSection from "@/components/ServicesSection";
import ConciergeSection from "@/components/ConciergeSection";
import PrivateAccessSection from "@/components/PrivateAccessSection";
import AwardsSection from "@/components/AwardsSection";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    /* Initialize Lenis smooth scroll */
    const lenis = initLenis();
    let lenisRaf: ((time: number) => void) | null = null;

    if (lenis) {
      /* Sync Lenis with GSAP ScrollTrigger */
      lenis.on("scroll", ScrollTrigger.update);

      lenisRaf = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(lenisRaf);
      gsap.ticker.lagSmoothing(0);
    }

    /* Refresh ScrollTrigger after layout settles */
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad, { once: true });

    const refreshTimeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    return () => {
      clearTimeout(refreshTimeout);
      window.removeEventListener("load", onLoad);
      if (lenisRaf) gsap.ticker.remove(lenisRaf);
      destroyLenis();
    };
  }, []);

  return (
    <>
      {/* Global overlay systems */}
      <CustomCursor />
      <Preloader />
      <FloatingNav />
      <AtmosphereLayer />

      <main ref={mainRef} id="main-content" role="main" className="relative">
        
        {/* Hero Root Container - holds sticky scroll-scrub Hero canvas */}
        <div id="hero-root" className="relative w-full" style={{ height: "450vh" }}>
          <HeroSection />
        </div>

        {/* Core editorial sequence */}
        <ManifestoSection />
        <AnthologySection />
        <CraftSection />
        <BespokeCraftSection />
        <MaterialitySection />
        <CloudTransition />
        <SignatureAmenitiesSection />
        <ServicesSection />
        <ConciergeSection />
        <PrivateAccessSection />
        <AwardsSection />
        <FinalCTA />

      </main>
    </>
  );
}
