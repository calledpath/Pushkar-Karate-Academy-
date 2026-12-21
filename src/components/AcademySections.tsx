"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, MapPin, Phone, User, ArrowUpRight } from "lucide-react";
import { ACADEMY_CONFIG } from "@/config/academy";

gsap.registerPlugin(ScrollTrigger);

interface AcademySectionsProps {
  onOpenVideo: () => void;
}

export function AcademySections({ onOpenVideo }: AcademySectionsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section.querySelectorAll(".reveal-item"), {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* 01 — Academy Introduction / Philosophy */}
      <section
        id="philosophy"
        className="reveal-section py-24 lg:py-32 bg-charcoal border-b border-charcoal-border"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="reveal-item flex items-center gap-3">
              <span className="text-xs font-display tracking-[0.28em] text-crimson-bright">01</span>
              <span className="w-8 h-[1px] bg-charcoal-border" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-stone-muted">
                The Dojo Philosophy
              </span>
            </div>
            <h2 className="reveal-item font-display text-4xl sm:text-5xl uppercase tracking-wide leading-[1.04] text-ivory">
              Rooted in Tradition. Built for Modern Mastery.
            </h2>
            <p className="reveal-item text-base text-stone-muted leading-relaxed">
              Pushkar Karate Academy stands for more than physical technique. Every session
              cultivates stillness under pressure, precision in movement, and quiet respect
              carried beyond the dojo floor.
            </p>

            <div className="reveal-item grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-charcoal-border">
              {[
                { idx: "01", title: "Discipline", desc: "Structured daily practice that builds resilience." },
                { idx: "02", title: "Technique", desc: "Authentic kata, stance integrity, and sharp control." },
                { idx: "03", title: "Character", desc: "Confidence grounded in humility and respect." },
              ].map((pillar) => (
                <div key={pillar.idx} className="space-y-2">
                  <span className="text-[11px] font-display tracking-[0.24em] text-crimson-bright">
                    {pillar.idx}
                  </span>
                  <h3 className="font-display text-lg uppercase tracking-wider text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-stone-muted leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-item lg:col-span-6">
            <div className="relative border border-charcoal-border bg-obsidian p-2">
              <img
                src="/images/formation.jpg"
                alt="Karate students standing in disciplined parallel formation on dark wooden dojo floor"
                className="w-full h-auto object-cover aspect-[4/3]"
                loading="lazy"
              />
              <div className="absolute -bottom-3 -left-3 w-12 h-12 border-l-2 border-b-2 border-crimson pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Academy Highlights */}
      <section
        id="highlights"
        className="reveal-section py-24 lg:py-32 bg-obsidian border-b border-charcoal-border"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-display tracking-[0.28em] text-crimson-bright">02</span>
                <span className="w-8 h-[1px] bg-charcoal-border" />
                <span className="text-[11px] uppercase tracking-[0.26em] text-stone-muted">
                  Academy Highlights
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-ivory">
                Craft, Focus & Progression
              </h2>
            </div>
            <p className="text-sm text-stone-muted max-w-md">
              A curated visual preview of the academy&apos;s training pillars—from foundational
              stance work to championship-ready kata.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <article className="reveal-item lg:col-span-7 border border-charcoal-border bg-charcoal overflow-hidden group">
              <div className="overflow-hidden aspect-[4/3]">
                <img
                  src="/images/strike.jpg"
                  alt="Karate practitioner demonstrating a crisp reverse punch in dramatic dojo lighting"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-crimson-bright">
                    Kata & Kumite
                  </span>
                  <h3 className="mt-2 font-display text-2xl uppercase tracking-wide text-ivory">
                    Precision Under Pressure
                  </h3>
                  <p className="mt-2 text-sm text-stone-muted max-w-lg">
                    Sharpening timing, balance, and explosive focus through deliberate repetition
                    and instructor-led refinement.
                  </p>
                </div>
              </div>
            </article>

            <article className="reveal-item lg:col-span-5 border border-charcoal-border bg-charcoal overflow-hidden flex flex-col justify-between group">
              <div className="overflow-hidden aspect-[4/3]">
                <img
                  src="/images/gi-belt.jpg"
                  alt="Neatly folded heavy white cotton karate gi and worn black belt on dark timber"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 sm:p-8">
                <span className="text-[11px] uppercase tracking-[0.24em] text-crimson-bright">
                  Belt Lineage
                </span>
                <h3 className="mt-2 font-display text-2xl uppercase tracking-wide text-ivory">
                  Earned, Never Given
                </h3>
                <p className="mt-2 text-sm text-stone-muted">
                  Every belt grade marks measurable dedication—honoring traditional etiquette,
                  physical conditioning, and mental composure.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 03 — Cinematic Film Callout (Updates remain concealed until the hanging Updates ribbon is pulled or clicked) */}
      <section className="reveal-section py-20 lg:py-24 bg-obsidian border-b border-charcoal-border">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center space-y-6">
          <p className="reveal-item font-serif italic text-xl sm:text-2xl text-stone-muted">
            &ldquo;Step inside the dojo before your first bow.&rdquo;
          </p>
          <h2 className="reveal-item font-display text-4xl sm:text-5xl uppercase tracking-wide text-ivory">
            Experience Pushkar Karate Academy
          </h2>
          <div className="reveal-item pt-2">
            <button
              type="button"
              onClick={onOpenVideo}
              className="inline-flex items-center gap-4 px-8 py-4 bg-crimson hover:bg-crimson-bright text-ivory text-xs sm:text-sm uppercase tracking-[0.22em] transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              CHECK OUT OUR ACADEMY
            </button>
          </div>
        </div>
      </section>

      {/* 05 — Contact & Premium Footer */}
      <footer id="contact" className="bg-charcoal pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-charcoal-border">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 border border-crimson flex items-center justify-center bg-obsidian text-ivory font-display text-sm tracking-wider">
                  PK
                </span>
                <div>
                  <span className="block font-display text-base tracking-[0.22em] text-ivory">
                    PUSHKAR KARATE ACADEMY
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.26em] text-stone-steel">
                    Discipline · Strength · Tradition
                  </span>
                </div>
              </div>
              <p className="text-sm text-stone-muted max-w-sm leading-relaxed">
                Phase 01 First-Look Agency Demo. Official owner credentials, phone number,
                address, and social links will replace the marked placeholders upon client approval.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-[11px] uppercase tracking-[0.26em] text-stone-steel">
                Dojo Contact Placeholders
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 text-ivory">
                  <User className="w-4 h-4 text-crimson-bright mt-0.5 shrink-0" />
                  <span>{ACADEMY_CONFIG.contact.ownerName}</span>
                </div>
                <div className="flex items-start gap-3 text-ivory">
                  <Phone className="w-4 h-4 text-crimson-bright mt-0.5 shrink-0" />
                  <span>{ACADEMY_CONFIG.contact.phone}</span>
                </div>
                <div className="flex items-start gap-3 text-ivory">
                  <MapPin className="w-4 h-4 text-crimson-bright mt-0.5 shrink-0" />
                  <span>{ACADEMY_CONFIG.contact.address}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-[11px] uppercase tracking-[0.26em] text-stone-steel">
                Official Channels
              </h3>
              <ul className="space-y-2.5 text-sm">
                {ACADEMY_CONFIG.contact.socials.map((item) => (
                  <li key={item.platform}>
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-stone-muted hover:text-ivory transition-colors"
                    >
                      <span className="text-ivory font-medium">{item.platform}:</span>
                      <span className="text-xs">{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-crimson-bright" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-stone-steel">
            <span>© {new Date().getFullYear()} Pushkar Karate Academy. All rights reserved.</span>
            <span>Phase 01 · Cinematic First-Look Demo</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
