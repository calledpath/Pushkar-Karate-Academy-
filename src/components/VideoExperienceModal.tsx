"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  AlertTriangle,
  MapPin,
  Phone,
  User,
  Share2,
} from "lucide-react";
import { ACADEMY_CONFIG } from "@/config/academy";

interface VideoExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VideoExperienceModal({
  isOpen,
  onClose,
}: VideoExperienceModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasEnded, setHasEnded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setHasEnded(false);
    setHasError(false);
    setProgress(0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    // Play only after user explicitly opens the experience
    const timer = window.setTimeout(() => {
      const el = videoRef.current;
      if (!el) return;
      el.currentTime = 0;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }, 180);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, [isOpen, onClose]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setHasError(true));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleReplay = () => {
    setHasEnded(false);
    setHasError(false);
    setProgress(0);
    window.setTimeout(() => {
      const el = videoRef.current;
      if (!el) return;
      el.currentTime = 0;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setHasError(true));
    }, 80);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Pushkar Karate Academy Introduction Film"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 bg-[#050607] flex flex-col justify-between p-4 sm:p-8 lg:p-12 overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between pb-4 border-b border-charcoal-border">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-crimson" />
              <span className="font-display text-xs sm:text-sm uppercase tracking-[0.24em] text-ivory">
                {ACADEMY_CONFIG.introVideo.title}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-4 py-2 border border-charcoal-border bg-charcoal hover:border-crimson text-xs uppercase tracking-[0.2em] text-ivory transition-colors"
            >
              <X className="w-4 h-4" />
              Back to Academy
            </button>
          </div>

          {/* Main Stage */}
          <div className="max-w-6xl w-full mx-auto my-auto py-6">
            {!hasEnded && !hasError ? (
              <div className="space-y-4">
                <div className="relative aspect-video w-full bg-obsidian border border-charcoal-border overflow-hidden">
                  <video
                    ref={videoRef}
                    src={ACADEMY_CONFIG.introVideo.src}
                    poster={ACADEMY_CONFIG.introVideo.poster}
                    playsInline
                    preload="metadata"
                    onTimeUpdate={(e) => {
                      const v = e.currentTarget;
                      if (v.duration > 0) {
                        setProgress((v.currentTime / v.duration) * 100);
                      }
                    }}
                    onEnded={() => {
                      setIsPlaying(false);
                      setProgress(100);
                      setHasEnded(true);
                    }}
                    onError={() => setHasError(true)}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Custom Controls */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-charcoal border border-charcoal-border hover:border-ivory text-xs uppercase tracking-[0.18em] text-ivory"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {isPlaying ? "Pause" : "Play"}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="p-2 bg-charcoal border border-charcoal-border hover:border-ivory text-ivory"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex-1 min-w-[180px] h-1.5 bg-charcoal-elevated overflow-hidden">
                    <div
                      className="h-full bg-crimson transition-[width] duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <span className="text-[11px] uppercase tracking-[0.18em] text-stone-steel">
                    Placeholder Asset · /public/video/academy-intro.mp4
                  </span>
                </div>
              </div>
            ) : hasError ? (
              /* Fallback if video cannot play */
              <div className="max-w-2xl mx-auto border border-charcoal-border bg-charcoal p-8 sm:p-10 space-y-6">
                <div className="flex items-center gap-3 text-crimson-bright">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="text-xs uppercase tracking-[0.24em]">
                    Video Playback Fallback
                  </span>
                </div>
                <h2 className="font-display text-3xl uppercase tracking-wide text-ivory">
                  Academy Introduction Film Unavailable
                </h2>
                <p className="text-sm text-stone-muted leading-relaxed">
                  The placeholder introduction video could not be played in this browser.
                  Replace <code className="text-ivory">/public/video/academy-intro.mp4</code> with the
                  final academy film, or proceed directly to the academy contact information below.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setHasError(false);
                      setHasEnded(true);
                    }}
                    className="px-6 py-3 bg-crimson hover:bg-crimson-bright text-ivory text-xs uppercase tracking-[0.2em]"
                  >
                    View Academy Details
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-3 border border-charcoal-border text-stone-muted hover:text-ivory text-xs uppercase tracking-[0.2em]"
                  >
                    Return to Page
                  </button>
                </div>
              </div>
            ) : (
              /* Post-Video Academy Information Reveal */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="max-w-4xl mx-auto border border-charcoal-border bg-charcoal p-8 sm:p-12"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-crimson" />
                  <span className="text-[11px] uppercase tracking-[0.28em] text-stone-muted">
                    Begin Your Journey · Academy Details
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide text-ivory">
                  PUSHKAR KARATE ACADEMY
                </h2>
                <p className="mt-3 text-sm text-stone-muted max-w-xl">
                  Connect directly with the dojo. Placeholder details below are ready to be
                  replaced with verified academy information in <code className="text-ivory">src/config/academy.ts</code>.
                </p>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-charcoal-border pt-8">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-stone-steel">
                      <User className="w-3.5 h-3.5 text-crimson-bright" />
                      Academy Owner / Chief Instructor
                    </div>
                    <p className="text-base text-ivory font-medium">
                      {ACADEMY_CONFIG.contact.ownerName}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-stone-steel">
                      <Phone className="w-3.5 h-3.5 text-crimson-bright" />
                      Contact Number
                    </div>
                    <p className="text-base text-ivory font-medium">
                      {ACADEMY_CONFIG.contact.phone}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-stone-steel">
                      <MapPin className="w-3.5 h-3.5 text-crimson-bright" />
                      Dojo Address
                    </div>
                    <p className="text-base text-ivory font-medium">
                      {ACADEMY_CONFIG.contact.address}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-stone-steel">
                      <Share2 className="w-3.5 h-3.5 text-crimson-bright" />
                      Official Social Channels
                    </div>
                    <ul className="space-y-1 text-sm text-stone-muted">
                      {ACADEMY_CONFIG.contact.socials.map((s) => (
                        <li key={s.platform}>
                          <span className="text-ivory">{s.platform}:</span> {s.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-crimson hover:bg-crimson-bright text-ivory text-xs uppercase tracking-[0.2em]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Replay Film
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-3 border border-charcoal-border hover:border-ivory text-ivory text-xs uppercase tracking-[0.2em]"
                  >
                    Return to Website
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Bottom Caption */}
          <div className="max-w-6xl w-full mx-auto pt-4 border-t border-charcoal-border flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-stone-steel">
            <span>Pushkar Karate Academy · Cinematic Preview</span>
            <span>Press ESC to exit</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
