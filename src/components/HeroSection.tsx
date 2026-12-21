"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, ArrowDown } from "lucide-react";
import { ACADEMY_CONFIG } from "@/config/academy";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenVideo: () => void;
}

export function HeroSection({ onOpenVideo }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-obsidian border-b border-charcoal-border"
    >
      {/* Background Cinematic Photography with Subtle Parallax */}
      <div ref={bgRef} className="absolute inset-0 -top-10 -bottom-10 pointer-events-none">
        <img
          src="/images/hero.jpg"
          alt="Karate master in crisp white gi executing a disciplined kata stance inside a dark timber dojo"
          className="w-full h-full object-cover object-[70%_center] md:object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #07080A 0%, rgba(7,8,10,0.92) 38%, rgba(7,8,10,0.45) 72%, rgba(7,8,10,0.65) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,8,10,0.55) 0%, transparent 25%, transparent 72%, #07080A 100%)",
          }}
        />
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-20 w-full">
        <div className="max-w-2xl">
          <div className="hero-reveal flex items-center gap-3 mb-6">
            <span className="w-10 h-[2px] bg-crimson" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-stone-muted">
              Pushkar Karate Academy · Phase 01 Showcase
            </span>
          </div>

          <h1 className="hero-reveal font-display text-5xl sm:text-6xl lg:text-[76px] font-semibold uppercase tracking-[0.02em] leading-[0.98] text-ivory">
            {ACADEMY_CONFIG.heroHeadline}
          </h1>

          <p className="hero-reveal mt-6 text-base sm:text-lg text-stone-muted max-w-lg leading-relaxed font-normal">
            {ACADEMY_CONFIG.tagline}
          </p>

          <p className="hero-reveal mt-2 text-[11px] uppercase tracking-[0.2em] text-stone-steel">
            Provisional brand copy — crafted for Phase 01 presentation
          </p>

          <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenVideo}
              className="group relative inline-flex items-center gap-4 px-7 py-4 bg-crimson hover:bg-crimson-bright text-ivory text-xs sm:text-sm font-medium uppercase tracking-[0.22em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
            >
              <span className="w-7 h-7 border border-ivory/40 flex items-center justify-center group-hover:border-ivory transition-colors">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              CHECK OUT OUR ACADEMY
            </button>

            <a
              href="#philosophy"
              className="inline-flex items-center gap-2 px-5 py-4 border border-charcoal-border bg-charcoal/80 hover:border-stone-steel text-stone-muted hover:text-ivory text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Explore Dojo
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Strip */}
      <div className="absolute bottom-0 inset-x-0 z-10 border-t border-charcoal-border/70 bg-obsidian/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-stone-steel">
          <span>空手道 · Way of the Empty Hand</span>
          <span className="hidden sm:inline">Discipline · Precision · Tradition</span>
        </div>
      </div>
    </section>
  );
}
