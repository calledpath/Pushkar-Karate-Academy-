"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemoStore } from "@/context/DemoStoreContext";
import { UpdatesOverlay } from "@/components/UpdatesOverlay";
import { VideoExperienceModal } from "@/components/VideoExperienceModal";

const ROUTES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/instructors", label: "Instructors" },
  { href: "/achievements", label: "Achievements" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { site, updatesOpen, setUpdatesOpen, videoOpen, setVideoOpen } = useDemoStore();

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory">
      <header className="fixed top-0 inset-x-0 z-50 bg-obsidian/95 border-b border-charcoal-border">
        <div className="bg-charcoal border-b border-charcoal-border/80 px-6 py-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-stone-steel">
          <span><strong className="text-ivory">TEAM CALLED</strong> · Pushkar Karate Academy — Demo 2</span>
          <Link href="/admin" className="text-crimson-bright hover:text-ivory">Admin Demo</Link>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="w-8 h-8 border border-crimson bg-charcoal flex items-center justify-center font-display text-xs text-ivory">PK</span>
            <span className="leading-tight">
              <span className="block font-display text-xs tracking-[0.24em] text-ivory">PUSHKAR</span>
              <span className="block text-[9px] uppercase tracking-[0.26em] text-stone-muted">Karate Academy</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {ROUTES.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className={`text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  pathname === r.href ? "text-ivory" : "text-stone-muted hover:text-ivory"
                }`}
              >
                {r.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setUpdatesOpen(!updatesOpen)}
              className="text-[11px] uppercase tracking-[0.2em] text-crimson-bright hover:text-ivory"
            >
              Updates
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/register" className="px-4 py-2 bg-crimson hover:bg-crimson-bright text-ivory text-[10px] uppercase tracking-[0.22em]">Register</Link>
            <Link href="/admin" className="px-3.5 py-2 border border-charcoal-border bg-charcoal text-stone-muted hover:text-ivory text-[10px] uppercase tracking-[0.2em]">Admin</Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-[92px]">{children}</main>

      <footer className="bg-obsidian border-t border-charcoal-border py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-6 text-xs text-stone-muted">
          <div>
            <p className="font-display text-ivory tracking-[0.24em]">PUSHKAR KARATE ACADEMY</p>
            <p className="mt-1 text-stone-steel">{site.contact.ownerName} · {site.contact.phone}</p>
            <p className="text-stone-steel">{site.contact.address}</p>
          </div>
          <div className="text-stone-steel uppercase tracking-[0.2em] text-[10px] self-end">
            &copy; 2026 Pushkar Karate Academy · Demo 2 by Team Called
          </div>
        </div>
      </footer>

      <UpdatesOverlay isOpen={updatesOpen} onClose={() => setUpdatesOpen(false)} />
      <VideoExperienceModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
}
