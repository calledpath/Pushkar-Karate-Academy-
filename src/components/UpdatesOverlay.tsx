"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { ACADEMY_CONFIG } from "@/config/academy";

interface UpdatesOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UpdatesOverlay({ isOpen, onClose }: UpdatesOverlayProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Center Crimson Pull Beam */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0, opacity: 1 }}
            animate={{ scaleY: 1, opacity: [1, 1, 0] }}
            exit={{ scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            className="fixed top-0 left-1/2 -translate-x-1/2 w-11 h-screen z-[44] origin-top pointer-events-none"
            style={{
              background: "linear-gradient(180deg, #7A1215 0%, #9E1B1E 45%, #691013 100%)",
            }}
          />

          {/* Full-Screen Updates Stage opening WIDE from the center */}
          <motion.section
            role="region"
            aria-label="Pushkar Karate Academy Updates"
            initial={{ clipPath: "inset(0% 49.5% 0% 49.5%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 49.5% 0% 49.5%)" }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[45] bg-obsidian overflow-y-auto overscroll-contain"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 pb-24">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-charcoal-border">
                <div className="flex items-center gap-3.5">
                  <span className="w-8 h-[2px] bg-crimson" />
                  <span className="text-[11px] uppercase tracking-[0.28em] text-stone-muted">
                    Pushkar Karate Academy · Active Dispatch
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-charcoal-border bg-charcoal hover:border-crimson text-xs uppercase tracking-[0.2em] text-ivory transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Homepage
                </button>
              </div>

              <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 px-3 py-1 mb-4 border border-crimson/70 bg-crimson/10 text-[10px] uppercase tracking-[0.24em] text-ivory">
                    <span className="w-1.5 h-1.5 bg-crimson-bright" />
                    {ACADEMY_CONFIG.sampleUpdate.badge}
                  </span>
                  <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold uppercase tracking-[0.02em] leading-[0.98] text-ivory">
                    CURRENT ACADEMY UPDATE.
                  </h2>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-sm sm:text-base text-stone-muted leading-relaxed">
                    Concealed until pulled open via the hanging crimson ribbon or the Updates
                    button—keeping the homepage focused while spotlighting the academy&apos;s
                    single active announcement.
                  </p>
                </div>
              </div>

              <article className="mt-12 relative border border-charcoal-border bg-charcoal p-7 sm:p-12">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-crimson" />
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-charcoal-border">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-crimson-bright">
                    {ACADEMY_CONFIG.sampleUpdate.category}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-stone-steel">
                    {ACADEMY_CONFIG.sampleUpdate.dateLabel}
                  </span>
                </div>

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7 space-y-5">
                    <h3 className="font-display text-3xl sm:text-5xl uppercase tracking-wide leading-[1.04] text-ivory">
                      {ACADEMY_CONFIG.sampleUpdate.title}
                    </h3>
                    <p className="text-sm sm:text-base text-stone-muted leading-relaxed">
                      {ACADEMY_CONFIG.sampleUpdate.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-5 border border-charcoal-border bg-obsidian p-2">
                    <img
                      src="/images/formation.jpg"
                      alt="Karate students standing in disciplined parallel formation"
                      className="w-full h-auto aspect-[4/3] object-cover"
                    />
                  </div>
                </div>
              </article>

              <div className="mt-12 pt-8 border-t border-charcoal-border flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-[0.2em] text-stone-steel">
                  Visual preview only · Live single-update publishing is planned for Phase 02.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-crimson hover:bg-crimson-bright text-ivory text-xs uppercase tracking-[0.2em] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Return to Homepage
                </button>
              </div>
            </div>
          </motion.section>
        </>
      )}
    </AnimatePresence>
  );
}
