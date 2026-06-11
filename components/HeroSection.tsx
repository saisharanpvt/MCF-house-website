"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/* ── Config ── */
const TOTAL_FRAMES = 240;
const FRAME_PATH = "/hero-frames/ezgif-frame-";
const FRAME_EXT = ".png";
const pad = (n: number) => String(n).padStart(3, "0");
const frameUrl = (i: number) => `${FRAME_PATH}${pad(i + 1)}${FRAME_EXT}`;

const COPY_SEQUENCE = [
  { text: "AUREON", type: "title" as const, start: 0, end: 15 },
  { text: "Some structures are built.", type: "line" as const, start: 12, end: 26 },
  { text: "Others are summoned.", type: "line" as const, start: 23, end: 36 },
  { text: "Private worlds.", type: "accent" as const, start: 33, end: 46 },
  { text: "Suspended beyond expectation.", type: "line" as const, start: 43, end: 58 },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const finalTextRef = useRef<HTMLDivElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);
  const cloudBackRef = useRef<HTMLDivElement>(null);
  const cloudMidRef = useRef<HTMLDivElement>(null);
  const cloudForeRef = useRef<HTMLDivElement>(null);
  const cloudUltraRef = useRef<HTMLDivElement>(null);

  const images = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrame = useRef(0);
  const [loadProgress, setLoadProgress] = useState(0);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = images.current[index];
    if (!canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
  }, []);

  /* ── Canvas resize + frame preload ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      drawFrame(currentFrame.current);
    };

    resize();
    window.addEventListener("resize", resize);

    let loadedCount = 0;
    let cancelled = false;

    const loadImage = (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled || images.current[index]) { resolve(); return; }
        const img = new Image();
        img.onload = () => {
          if (cancelled) { resolve(); return; }
          images.current[index] = img;
          loadedCount++;
          const currentProgress = Math.round((loadedCount / TOTAL_FRAMES) * 100);
          setLoadProgress(currentProgress);
          window.dispatchEvent(new CustomEvent("hero-progress", { detail: { percent: currentProgress } }));
          if (index === currentFrame.current) drawFrame(index);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameUrl(index);
      });

    const indices = (step: number) =>
      Array.from({ length: Math.ceil(TOTAL_FRAMES / step) }, (_, k) => k * step);

    const preload = async () => {
      await loadImage(0);
      drawFrame(0);
      if (cancelled) return;
      await Promise.all(indices(20).map(loadImage));
      if (cancelled) return;
      await Promise.all(indices(10).map(loadImage));
      if (cancelled) return;
      await Promise.all(indices(5).map(loadImage));
      for (let i = 0; i < TOTAL_FRAMES; i += 60) {
        if (cancelled) return;
        await Promise.all(
          Array.from({ length: 30 }, (_, k) => i + k * 2).filter((n) => n < TOTAL_FRAMES).map(loadImage)
        );
      }
      for (let i = 0; i < TOTAL_FRAMES; i += 30) {
        if (cancelled) return;
        await Promise.all(
          Array.from({ length: 30 }, (_, k) => i + k).filter((n) => n < TOTAL_FRAMES).map(loadImage)
        );
      }
    };

    preload();

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resize);
    };
  }, [drawFrame]);

  /* ── Scroll-driven animation ── */
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const wrapper = document.getElementById("hero-root");
    const section = sectionRef.current;
    if (!wrapper || !section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const frameProgress = self.progress;
          const targetIndex = Math.min(
            Math.floor(frameProgress * (TOTAL_FRAMES - 1)),
            TOTAL_FRAMES - 1
          );

          let bestIndex = targetIndex;
          if (!images.current[targetIndex]) {
            bestIndex = 0;
            for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
              const lo = targetIndex - offset;
              const hi = targetIndex + offset;
              if (lo >= 0 && images.current[lo]) { bestIndex = lo; break; }
              if (hi < TOTAL_FRAMES && images.current[hi]) { bestIndex = hi; break; }
            }
          }

          if (bestIndex !== currentFrame.current) {
            currentFrame.current = bestIndex;
            drawFrame(bestIndex);
          }
        },
      });

      if (bloomRef.current) {
        gsap.fromTo(bloomRef.current, { opacity: 0.05 }, {
          opacity: 0.45, ease: "none",
          scrollTrigger: { trigger: wrapper, start: "top top", end: "55% bottom", scrub: 1 },
        });
      }

      if (cloudBackRef.current && cloudMidRef.current && cloudForeRef.current && cloudUltraRef.current && fogRef.current) {
        const cloudTl = gsap.timeline({
          scrollTrigger: { trigger: wrapper, start: "55% top", end: "95% top", scrub: true },
        });

        cloudTl.fromTo(cloudBackRef.current, { y: "100vh", opacity: 0 }, { y: "-150vh", opacity: 0.8, duration: 1.5, ease: "none" }, 0);
        cloudTl.fromTo(cloudMidRef.current, { y: "100vh", opacity: 0 }, { y: "-180vh", opacity: 0.9, duration: 1.5, ease: "none" }, 0.15);
        cloudTl.fromTo(cloudForeRef.current, { y: "110vh", opacity: 0 }, { y: "-220vh", opacity: 1, duration: 1.5, ease: "none" }, 0.3);
        cloudTl.fromTo(cloudUltraRef.current, { y: "120vh", opacity: 0 }, { y: "-260vh", opacity: 1, duration: 1.5, ease: "none" }, 0.45);
        cloudTl.fromTo(fogRef.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.in" }, 0.8);
      }

      if (finalTextRef.current) {
        gsap.fromTo(finalTextRef.current, { opacity: 0, y: 80, scale: 0.95 }, {
          opacity: 1, y: 0, scale: 1, ease: "power3.out",
          scrollTrigger: { trigger: wrapper, start: "75% top", end: "95% top", scrub: true },
        });
      }

      copyRefs.current.forEach((el, i) => {
        if (!el) return;
        const { start, end } = COPY_SEQUENCE[i];
        const tl = gsap.timeline({
          scrollTrigger: { trigger: wrapper, start: `${start}% top`, end: `${end}% top`, scrub: 1 },
        });

        const entries = [
          { rotationX: 10, rotationY: -5 },
          { rotationX: -5, rotationY: 5 },
          { rotationX: 5, rotationY: -10 },
          { rotationX: 0, rotationY: 10 },
          { rotationX: -10, rotationY: 0 },
        ];
        const entry = entries[i % entries.length];

        if (i === 4) {
          tl.fromTo(el, { opacity: 0, z: -1000, x: "20vw", scale: 0.8, ...entry }, { opacity: 1, z: 0, x: 0, scale: 1, rotationX: 0, rotationY: 0, duration: 0.4, ease: "power2.out" });
          tl.to(el, { opacity: 0, z: 800, x: "-100vw", scale: 1.5, rotationY: -30, duration: 0.6, ease: "power2.in" });
        } else {
          tl.fromTo(el, { opacity: 0, z: -1500, scale: 0.6, ...entry }, { opacity: 1, z: 0, scale: 1, rotationX: 0, rotationY: 0, duration: 0.4, ease: "power2.out" });
          tl.to(el, { opacity: 0, z: 1500, scale: 2.5, duration: 0.6, ease: "power2.in" });
        }
      });
    }, section);

    return () => ctx.revert();
  }, [drawFrame]);

  /* ── Page load entrance ── */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({ delay: 2.0 });
    if (overlayRef.current) tl.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 1.6 }, 0);
    if (copyRefs.current[0]) {
      tl.fromTo(copyRefs.current[0], { opacity: 0, y: 60, scale: 0.88 }, { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: "power3.out" }, 0.2);
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="sticky top-0 w-full h-screen overflow-hidden"
      style={{ zIndex: 10 }}
      aria-label="Hero - Scroll to explore"
    >
      {/* Frame canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Warm golden bloom */}
      <div ref={bloomRef} className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(200,169,106,0.25), transparent 70%)" }} />

      {/* Gradient overlay */}
      <div ref={overlayRef} className="absolute inset-0 gradient-hero-overlay pointer-events-none" />

      {/* Cloud layers */}
      <div ref={cloudBackRef} className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ backgroundImage: "url(/images/cloud-overlay.png)", backgroundSize: "120% auto", backgroundPosition: "center", backgroundRepeat: "no-repeat", mixBlendMode: "screen", opacity: 0 }} />
      <div ref={cloudMidRef} className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ backgroundImage: "url(/images/cloud-overlay.png)", backgroundSize: "150% auto", backgroundPosition: "center 40%", backgroundRepeat: "no-repeat", mixBlendMode: "screen", opacity: 0, transform: "scaleX(-1)" }} />
      <div ref={cloudForeRef} className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ backgroundImage: "url(/images/cloud-overlay.png)", backgroundSize: "200% auto", backgroundPosition: "center 30%", backgroundRepeat: "no-repeat", mixBlendMode: "screen", opacity: 0 }} />
      <div ref={cloudUltraRef} className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ backgroundImage: "url(/images/cloud-overlay.png)", backgroundSize: "250% auto", backgroundPosition: "center 20%", backgroundRepeat: "no-repeat", mixBlendMode: "screen", opacity: 0, transform: "scaleX(-1) scaleY(1.2)" }} />

      {/* Fog whiteout */}
      <div ref={fogRef} className="absolute inset-0 bg-[var(--background)] pointer-events-none" style={{ opacity: 0 }} />

      {/* 3D Copy perspective container */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ perspective: "1200px" }}>
        {COPY_SEQUENCE.map((item, i) => (
          <div
            key={i}
            ref={(el) => { copyRefs.current[i] = el; }}
            className="absolute text-center will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            {item.type === "title" ? (
              <h1 className="text-hero text-white drop-shadow-[0_4px_40px_rgba(0,0,0,0.5)]">{item.text}</h1>
            ) : item.type === "accent" ? (
              <p className="font-editorial italic text-hero-sub text-[var(--champagne)] drop-shadow-[0_2px_20px_rgba(200,169,106,0.4)]">{item.text}</p>
            ) : (
              <p className="text-hero-sub text-white/90 font-light tracking-wide drop-shadow-[0_2px_20px_rgba(0,0,0,0.3)]">{item.text}</p>
            )}
          </div>
        ))}
      </div>

      {/* Final editorial text */}
      <div ref={finalTextRef} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center" style={{ opacity: 0 }}>
        <p className="text-section-label mb-6 text-[var(--muted-ink)]">ESTABLISHED MMXXIV</p>
        <h2 className="text-section-title text-[var(--ink)] mb-4">Architecture<br /><span className="font-editorial italic text-[var(--champagne)]">Without Precedent</span></h2>
        <p className="text-section-body text-[var(--muted-ink)] max-w-lg">Where every structure is an act of reverence to place, light, and the soul of its patron.</p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/50">
        <span className="text-[9px] tracking-[0.3em] uppercase font-medium">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/40 to-transparent animate-shimmer" />
      </div>
    </section>
  );
}
