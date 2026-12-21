"use client";

import { useEffect, useRef, useState } from "react";

interface BlackBeltIntroProps {
  playTrigger: number;
  onComplete: () => void;
}

export function BlackBeltIntro({ playTrigger, onComplete }: BlackBeltIntroProps) {
  const [visible, setVisible] = useState(true);
  const curtainRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  const finish = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setVisible(false);
    document.body.style.overflow = "";
    onComplete();
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      finish();
      return;
    }

    setVisible(true);
    document.body.style.overflow = "hidden";
    const canvas = canvasRef.current;
    const curtain = curtainRef.current;
    if (!canvas || !curtain) return;

    curtain.style.clipPath = "inset(0 0 0 0%)";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      finish();
      return;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const holdMs = 260;
    const sweepMs = 1320;
    const startTime = performance.now();

    const drawFrame = (progress: number) => {
      ctx.clearRect(0, 0, w, h);
      const ease =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      const leadX = -w * 0.25 + ease * (w * 1.65);
      const beltLen = Math.max(w * 0.78, 560);
      const beltHalfH = Math.max(24, Math.min(44, h * 0.048));
      const segments = 34;

      const blurPasses = [
        { dx: -44, alpha: 0.14 },
        { dx: -26, alpha: 0.22 },
        { dx: -12, alpha: 0.34 },
        { dx: 0, alpha: 1.0 },
      ];

      blurPasses.forEach((pass, passIdx) => {
        const isMain = passIdx === blurPasses.length - 1;
        const topPts: Array<{ x: number; y: number }> = [];
        const botPts: Array<{ x: number; y: number }> = [];

        for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          const x = leadX + pass.dx - t * beltLen;
          const diagY = h * (0.56 - 0.12 * (x / Math.max(1, w)));
          const whipAmp = (1 - Math.abs(progress - 0.5) * 1.4) * Math.min(82, h * 0.11);
          const wave =
            Math.sin(t * Math.PI * 2.2 - progress * Math.PI * 4.2) *
            Math.max(14, whipAmp) *
            (0.35 + t * 0.85);
          const y = diagY + wave;
          const twist = 0.84 + 0.16 * Math.cos(t * Math.PI * 2.4 - progress * 5.0);
          const halfW = beltHalfH * twist;
          topPts.push({ x, y: y - halfW });
          botPts.push({ x, y: y + halfW });
        }

        ctx.save();
        ctx.globalAlpha = pass.alpha;
        ctx.beginPath();
        ctx.moveTo(topPts[0].x, topPts[0].y);
        for (let i = 1; i <= segments; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
        for (let i = segments; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, h * 0.3, 0, h * 0.72);
        grad.addColorStop(0, "#24272D");
        grad.addColorStop(0.28, "#111317");
        grad.addColorStop(0.62, "#08090B");
        grad.addColorStop(1, "#1A1D22");
        ctx.fillStyle = grad;
        if (isMain) {
          ctx.shadowColor = "rgba(0,0,0,0.88)";
          ctx.shadowBlur = 32;
          ctx.shadowOffsetY = 14;
        }
        ctx.fill();

        if (isMain) {
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          [-0.66, -0.33, 0, 0.33, 0.66].forEach((off, idx) => {
            ctx.beginPath();
            for (let i = 0; i <= segments; i++) {
              const mx = (topPts[i].x + botPts[i].x) * 0.5;
              const my = (topPts[i].y + botPts[i].y) * 0.5;
              const hh = (botPts[i].y - topPts[i].y) * 0.5;
              const sy = my + hh * off;
              if (i === 0) ctx.moveTo(mx, sy);
              else ctx.lineTo(mx, sy);
            }
            ctx.strokeStyle =
              idx === 2 ? "rgba(243,239,230,0.13)" : "rgba(148,156,170,0.16)";
            ctx.setLineDash([5, 4]);
            ctx.stroke();
          });
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.moveTo(topPts[0].x, topPts[0].y + 1);
          for (let i = 1; i <= segments; i++) ctx.lineTo(topPts[i].x, topPts[i].y + 1);
          ctx.strokeStyle = "rgba(243,239,230,0.28)";
          ctx.lineWidth = 1.6;
          ctx.stroke();

          if (topPts[5] && botPts[5]) {
            ctx.beginPath();
            ctx.moveTo(topPts[3].x, topPts[3].y);
            ctx.lineTo(topPts[5].x, topPts[5].y);
            ctx.lineTo(botPts[5].x, botPts[5].y);
            ctx.lineTo(botPts[3].x, botPts[3].y);
            ctx.closePath();
            ctx.fillStyle = "#9E1B1E";
            ctx.fill();
          }
        }
        ctx.restore();
      });

      const wipePct = Math.min(100, Math.max(0, ((leadX - w * 0.14) / Math.max(1, w)) * 100));
      curtain.style.clipPath = `inset(0 0 0 ${wipePct.toFixed(2)}%)`;
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed < holdMs) {
        ctx.clearRect(0, 0, w, h);
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(1, (elapsed - holdMs) / sweepMs);
      if (markRef.current && p > 0.18) {
        markRef.current.style.opacity = String(Math.max(0, 1 - (p - 0.18) * 3.5));
      }
      drawFrame(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("keydown", onKey);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      document.body.style.overflow = "";
    };
  }, [playTrigger]);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Pushkar Karate Academy Opening Sequence"
      className="fixed inset-0 z-[60] overflow-hidden"
    >
      <div ref={curtainRef} className="absolute inset-0 bg-[#040506]">
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none px-6 text-center">
          <div ref={markRef} className="space-y-3">
            <div className="w-10 h-10 mx-auto border border-crimson/80 flex items-center justify-center font-display text-sm tracking-[0.2em] text-ivory">
              PK
            </div>
            <p className="font-display text-xs sm:text-sm uppercase tracking-[0.38em] text-stone-muted">
              Pushkar Karate Academy
            </p>
            <p className="text-[10px] uppercase tracking-[0.32em] text-stone-steel">
              空手道 · Discipline Builds Character
            </p>
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />
      <button
        type="button"
        onClick={finish}
        className="fixed top-6 right-6 z-[65] inline-flex items-center gap-2 px-4 py-2 border border-charcoal-border bg-obsidian/90 hover:border-crimson text-[11px] uppercase tracking-[0.22em] text-stone-muted hover:text-ivory transition-colors"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
}
