"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BlackBeltIntro } from "@/components/BlackBeltIntro";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AcademySections } from "@/components/AcademySections";
import { VideoExperienceModal } from "@/components/VideoExperienceModal";
import { UpdatesOverlay } from "@/components/UpdatesOverlay";
import { KarateMascot } from "@/components/KarateMascot";

export default function HomePage() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [updatesOpen, setUpdatesOpen] = useState(false);
  const [introRun] = useState(1);

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <BlackBeltIntro playTrigger={introRun} onComplete={() => {}} />

      <Navbar
        onOpenVideo={() => setVideoOpen(true)}
        updatesOpen={updatesOpen}
        onToggleUpdates={() => setUpdatesOpen((prev) => !prev)}
      />

      <motion.main
        animate={{
          scale: updatesOpen ? 0.96 : 1,
          opacity: updatesOpen ? 0.2 : 1,
        }}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
        className="origin-top"
      >
        <HeroSection onOpenVideo={() => setVideoOpen(true)} />
        <AcademySections onOpenVideo={() => setVideoOpen(true)} />
      </motion.main>

      <UpdatesOverlay
        isOpen={updatesOpen}
        onClose={() => setUpdatesOpen(false)}
      />

      <KarateMascot />

      <VideoExperienceModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
      />
    </div>
  );
}
