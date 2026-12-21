"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X, Play } from "lucide-react";

interface NavbarProps {
  onOpenVideo: () => void;
  updatesOpen: boolean;
  onToggleUpdates: () => void;
}

export function Navbar({
  onOpenVideo,
  updatesOpen,
  onToggleUpdates,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ribbonRef = useRef<HTMLButtonElement>(null);
  const dragStartY = useRef<number | null>(null);
  const dragDeltaY = useRef(0);
  const suppressClick = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const triggerSpringAndToggle = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ribbonRef.current && !prefersReduced) {
      gsap.killTweensOf(ribbonRef.current);
      gsap
        .timeline()
        .to(ribbonRef.current, { y: 16, scaleY: 1.1, rotation: -2.2, duration: 0.16, ease: "power2.out" })
        .to(ribbonRef.current, { y: -3, scaleY: 0.98, rotation: 2.0, duration: 0.22, ease: "power2.inOut" })
        .to(ribbonRef.current, { y: 0, scaleY: 1, rotation: 0, duration: 0.45, ease: "elastic.out(1, 0.45)", clearProps: "transform" });
    }
    onToggleUpdates();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || updatesOpen
          ? "bg-obsidian border-b border-charcoal-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between relative">
        <a
          href="#top"
          onClick={() => updatesOpen && onToggleUpdates()}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-1 focus-visible:ring-crimson"
        >
          <span className="w-8 h-8 border border-crimson flex items-center justify-center bg-charcoal text-ivory font-display text-sm tracking-wider">
            PK
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm tracking-[0.22em] text-ivory">
              PUSHKAR
            </span>
            <span className="block text-[10px] tracking-[0.28em] text-stone-muted uppercase">
              Karate Academy
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          <a
            href="#philosophy"
            onClick={() => updatesOpen && onToggleUpdates()}
            className="text-xs uppercase tracking-[0.2em] text-stone-muted hover:text-ivory transition-colors"
          >
            Philosophy
          </a>
          <a
            href="#highlights"
            onClick={() => updatesOpen && onToggleUpdates()}
            className="text-xs uppercase tracking-[0.2em] text-stone-muted hover:text-ivory transition-colors"
          >
            Highlights
          </a>

          <div className="relative flex flex-col items-center">
            <button
              type="button"
              onClick={triggerSpringAndToggle}
              className="text-xs uppercase tracking-[0.2em] text-ivory hover:text-crimson-bright transition-colors"
            >
              Updates
            </button>

            {/* Single Persistent Pullable Hanging UPDATES Ribbon */}
            <button
              ref={ribbonRef}
              type="button"
              title="Pull down or click to open Academy Updates"
              aria-label={updatesOpen ? "Close Academy Updates" : "Pull or click to open Academy Updates"}
              aria-expanded={updatesOpen}
              onPointerDown={(e) => {
                dragStartY.current = e.clientY;
                dragDeltaY.current = 0;
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (dragStartY.current === null) return;
                const dy = Math.max(0, Math.min(90, e.clientY - dragStartY.current));
                dragDeltaY.current = dy;
                if (dy > 4 && ribbonRef.current) {
                  gsap.set(ribbonRef.current, { y: dy * 0.45, scaleY: 1 + dy * 0.0032 });
                }
              }}
              onPointerUp={(e) => {
                if (dragStartY.current === null) return;
                dragStartY.current = null;
                try { e.currentTarget.releasePointerCapture(e.pointerId); } catch {}
                if (dragDeltaY.current >= 26) {
                  suppressClick.current = true;
                  triggerSpringAndToggle();
                  window.setTimeout(() => { suppressClick.current = false; }, 120);
                } else if (dragDeltaY.current > 4 && ribbonRef.current) {
                  gsap.to(ribbonRef.current, { y: 0, scaleY: 1, duration: 0.35, ease: "elastic.out(1, 0.5)", clearProps: "transform" });
                }
                dragDeltaY.current = 0;
              }}
              onClick={() => {
                if (suppressClick.current) return;
                triggerSpringAndToggle();
              }}
              className="fixed top-20 right-3 md:absolute md:top-[46px] md:right-auto md:left-1/2 md:-translate-x-1/2 z-50 origin-top cursor-grab active:cursor-grabbing touch-none drop-shadow-[0_12px_16px_rgba(0,0,0,0.75)] focus:outline-none"
            >
              <span className="block w-11 h-2 bg-charcoal border border-charcoal-border mx-auto" />
              <span
                className="flex flex-col items-center justify-start pt-3 pb-7 w-10 min-h-[120px] mx-auto border-x border-crimson-deep/80"
                style={{
                  background: "linear-gradient(180deg, #7A1215 0%, #9E1B1E 28%, #8A1518 76%, #5E0D10 100%)",
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 87%, 0 100%)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-ivory/85 mb-2.5" />
                <span
                  className="font-display text-[10px] font-medium uppercase text-ivory tracking-[0.28em]"
                  style={{ writingMode: "vertical-rl" }}
                >
                  {updatesOpen ? "CLOSE" : "UPDATES"}
                </span>
              </span>
            </button>
          </div>

          <a
            href="#contact"
            onClick={() => updatesOpen && onToggleUpdates()}
            className="text-xs uppercase tracking-[0.2em] text-stone-muted hover:text-ivory transition-colors"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={onOpenVideo}
            className="inline-flex items-center gap-2 px-4 py-2 border border-crimson bg-crimson/10 hover:bg-crimson text-ivory text-xs uppercase tracking-[0.18em] transition-colors"
          >
            <Play className="w-3 h-3 fill-current" />
            Watch Film
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden p-2 text-ivory border border-charcoal-border bg-charcoal"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-obsidian border-b border-charcoal-border px-6 py-6 space-y-4">
          <a href="#philosophy" onClick={() => setMobileOpen(false)} className="block text-sm uppercase tracking-[0.2em] text-stone-muted hover:text-ivory py-2 border-b border-charcoal-border/60">
            Philosophy
          </a>
          <a href="#highlights" onClick={() => setMobileOpen(false)} className="block text-sm uppercase tracking-[0.2em] text-stone-muted hover:text-ivory py-2 border-b border-charcoal-border/60">
            Highlights
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onToggleUpdates();
            }}
            className="w-full text-left block text-sm uppercase tracking-[0.2em] text-ivory hover:text-crimson-bright py-2 border-b border-charcoal-border/60"
          >
            Updates
          </button>
          <a href="#contact" onClick={() => setMobileOpen(false)} className="block text-sm uppercase tracking-[0.2em] text-stone-muted hover:text-ivory py-2 border-b border-charcoal-border/60">
            Contact
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenVideo();
            }}
            className="w-full flex items-center justify-center gap-2 py-3 bg-crimson text-ivory text-xs uppercase tracking-[0.2em]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Check Out Our Academy
          </button>
        </div>
      )}
    </header>
  );
}
