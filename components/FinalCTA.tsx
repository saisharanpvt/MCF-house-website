"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import MagneticButton from "@/components/ui/MagneticButton";
import { X, Check } from "lucide-react";

export default function FinalCTA() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Canvas atmospheric particle effect
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const cvs = canvas;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 65;

    const resize = () => {
      cvs.width = container.clientWidth;
      cvs.height = container.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: -1000, y: -1000, radius: 120 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = cvs.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    class Particle {
      x: number = 0;
      y: number = 0;
      size: number = 0;
      baseX: number = 0;
      baseY: number = 0;
      speedX: number = 0;
      speedY: number = 0;
      alpha: number = 0;
      fadeSpeed: number = 0;

      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * cvs.width;
        this.y = init ? Math.random() * cvs.height : cvs.height + 10;
        this.size = Math.random() * 1.8 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = -(Math.random() * 0.4 + 0.2); // Slow drift upwards
        this.alpha = Math.random() * 0.5 + 0.15;
        this.fadeSpeed = Math.random() * 0.005 + 0.002;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Mouse repelling physics
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.hypot(dx, dy);

        if (distance < mouse.radius) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const maxDistance = mouse.radius;
          const force = (maxDistance - distance) / maxDistance;
          const directionX = forceDirectionX * force * 1.5;
          const directionY = forceDirectionY * force * 1.5;

          this.x -= directionX;
          this.y -= directionY;
        }

        // Reset if offscreen or faded out
        if (this.y < -10 || this.x < -10 || this.x > cvs.width + 10) {
          this.reset();
        }
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 169, 106, ${this.alpha})`; // --champagne color
        ctx.shadowColor = "#C8A96A";
        ctx.shadowBlur = 4;
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setFormSubmitted(false);
    }, 2200);
  };

  return (
    <section
      ref={containerRef}
      id="cta"
      className="relative w-full h-screen bg-[#17130F] flex flex-col items-center justify-center text-center overflow-hidden px-6"
      style={{ zIndex: 12 }}
    >
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Atmospheric warm overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(138, 106, 62, 0.08), transparent 75%)" }}
      />

      {/* Editorial Content */}
      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <SectionLabel number="08" className="text-white/40 mb-6 justify-center">
          INITIATE COMMISSION
        </SectionLabel>

        <h2 className="text-section-title text-white mb-6">
          Begin Your<br/>
          <span className="font-editorial italic text-[var(--champagne)]">Summoning</span>
        </h2>

        <p className="text-white/60 text-xs md:text-sm font-light leading-relaxed max-w-md mx-auto mb-12">
          We shape impossible private worlds for those who have seen everything and still expect to be moved. Connect with our Private Office.
        </p>

        <div onClick={() => setIsModalOpen(true)}>
          <MagneticButton className="px-8 py-4 bg-[var(--champagne)] text-[var(--ink)] font-semibold text-[10px] uppercase tracking-widest rounded-full hover:bg-white hover:text-[var(--ink)] transition-colors duration-300 shadow-[0_4px_32px_rgba(200,169,106,0.15)]">
            Discreet Consultation
          </MagneticButton>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="absolute bottom-8 left-6 right-6 flex flex-col md:flex-row justify-between items-center text-[8px] md:text-[9px] uppercase tracking-[0.2em] text-white/30 z-10 gap-3">
        <span>© AUREON PRIVATE WORLD OFFICE. ALL RIGHTS RESERVED.</span>
        <span>SECURITY LEVEL: BIOMETRIC CLASS IV</span>
      </div>

      {/* Consultation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-[#1A1612] border border-[var(--stone)]/20 p-8 md:p-12 rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              {/* Gold light corner bloom */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--champagne)]/5 rounded-full blur-3xl pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {formSubmitted ? (
                /* Success Message */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center text-white"
                >
                  <div className="w-16 h-16 rounded-full bg-[var(--champagne)]/10 border border-[var(--champagne)]/30 flex items-center justify-center mb-6">
                    <Check className="w-6 h-6 text-[var(--champagne)]" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-medium tracking-tight mb-2">
                    Consultation Initiated
                  </h3>
                  <p className="text-white/60 text-xs md:text-sm font-light max-w-sm">
                    Your coordinates have been securely cataloged. Our Private Office will establish contact via secure channels.
                  </p>
                </motion.div>
              ) : (
                /* Form */
                <>
                  <div className="mb-8 text-left">
                    <span className="text-[9px] font-mono text-[var(--champagne)] tracking-[0.2em] font-semibold block mb-2">
                      COMMISSION PROTOCOL
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display font-medium text-white tracking-tight">
                      Establish Secure Connection
                    </h3>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left text-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest text-white/40 font-medium">
                          Patron Name
                        </label>
                        <input
                          type="text"
                          required
                          className="bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-[var(--champagne)] text-sm transition-colors"
                          placeholder="e.g. Johnathan Vance"
                        />
                      </div>
                      
                      {/* Secure Contact */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest text-white/40 font-medium">
                          Secure Communication Path
                        </label>
                        <input
                          type="email"
                          required
                          className="bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-[var(--champagne)] text-sm transition-colors"
                          placeholder="e.g. vance@secure.net"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Coordinates */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest text-white/40 font-medium">
                          Target Coordinates / Location
                        </label>
                        <input
                          type="text"
                          className="bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-[var(--champagne)] text-sm transition-colors"
                          placeholder="e.g. 34.0522° N, 118.2437° W"
                        />
                      </div>

                      {/* Estate Type Selection */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest text-white/40 font-medium">
                          Zoning Classification
                        </label>
                        <select
                          className="bg-[#1A1612] border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-[var(--champagne)] text-sm text-white/80 transition-colors cursor-pointer"
                        >
                          <option value="floating-villa">Sovereign Floating Villa</option>
                          <option value="vertical-monolith">Bronze Monolith Tower</option>
                          <option value="cliffside-estate">Travertine Crest Estate</option>
                          <option value="other">Undisclosed Private Sanctuary</option>
                        </select>
                      </div>
                    </div>

                    {/* Brief */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-widest text-white/40 font-medium">
                        Architectural Intent / Brief
                      </label>
                      <textarea
                        rows={4}
                        className="bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-[var(--champagne)] text-sm transition-colors resize-none"
                        placeholder="Detail your requirements for privacy, scale, and environmental alignment..."
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full mt-4 py-4 bg-[var(--champagne)] text-[var(--ink)] font-semibold text-[10px] uppercase tracking-widest rounded-lg hover:bg-white transition-colors duration-300 shadow-[0_4px_24px_rgba(200,169,106,0.1)]"
                    >
                      Transmit Commission Request
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
