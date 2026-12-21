"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type MascotStage = "hidden" | "peek-right" | "perch-top" | "pose-bottom";

/**
 * Original Brand Mascot — "KAZE"
 * Minimalist geometric-ink karateka character in charcoal, warm ivory, and deep crimson.
 * Choreographed to scroll position without ever obscuring text or navigation.
 */
export function KarateMascot() {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<MascotStage>("hidden");
  const [saluting, setSaluting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docH > 0 ? y / docH : 0;

      if (ratio < 0.14) {
        setStage("hidden");
      } else if (ratio < 0.48) {
        setStage("peek-right");
      } else if (ratio < 0.78) {
        setStage("perch-top");
      } else {
        setStage("pose-bottom");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (stage === "hidden") return null;

  const greetingText =
    saluting
      ? "Osu!"
      : stage === "peek-right"
      ? "Osu."
      : stage === "perch-top"
      ? "Focus."
      : "Respect.";

  return (
    <motion.div
      initial={{ opacity: 0, x: 48 }}
      animate={{
        opacity: 1,
        x: 0,
        y: prefersReduced ? 0 : saluting ? -6 : 0,
      }}
      exit={{ opacity: 0, x: 48 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-30 pointer-events-auto select-none"
    >
      <button
        type="button"
        onClick={() => {
          setSaluting(true);
          window.setTimeout(() => setSaluting(false), 1100);
        }}
        aria-label="Pushkar Karate Academy mascot greeting"
        className="group relative flex flex-col items-end focus:outline-none"
      >
        <span className="mb-1 px-2.5 py-0.5 bg-charcoal border border-charcoal-border text-[10px] uppercase tracking-[0.22em] text-ivory">
          {greetingText}
        </span>
        <svg
          width="74"
          height="84"
          viewBox="0 0 88 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-14 h-16 sm:w-[74px] sm:h-[84px] drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:-translate-y-1"
        >
          {/* Headband tails */}
          <path d="M62 28 L80 23 L77 30 L63 32 Z" fill="#9E1B1E" />
          <path d="M63 32 L82 35 L78 40 L61 36 Z" fill="#7D1417" />
          {/* Head */}
          <circle cx="44" cy="30" r="18" fill="#F3EFE6" stroke="#14171C" strokeWidth="2.5" />
          {/* Crimson Hachimaki */}
          <rect x="25" y="21" width="38" height="7" rx="2" fill="#9E1B1E" />
          <circle cx="44" cy="24.5" r="2.2" fill="#F3EFE6" />
          {/* Eyes */}
          <path d="M35 33 L41 34" stroke="#07080A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M47 34 L53 33" stroke="#07080A" strokeWidth="2.4" strokeLinecap="round" />
          {/* Torso Gi */}
          <path
            d="M24 52 L64 52 L68 88 L20 88 Z"
            fill="#F3EFE6"
            stroke="#14171C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Gi Lapel */}
          <path d="M36 52 L44 68 L52 52" stroke="#14171C" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Black Belt */}
          <rect x="21" y="70" width="46" height="6" fill="#0D0F12" />
          <path d="M41 76 L37 90 L42 90 L45 76 Z" fill="#0D0F12" />
          <path d="M47 76 L51 90 L46 90 L43 76 Z" fill="#0D0F12" />
          {/* Karate Guard Arm */}
          <path
            d={saluting ? "M24 58 L10 42 L17 37 L29 53" : "M24 58 L12 64 L16 70 L28 64"}
            fill="#F3EFE6"
            stroke="#14171C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </motion.div>
  );
}
