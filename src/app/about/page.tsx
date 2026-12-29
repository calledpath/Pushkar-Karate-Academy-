"use client";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function AboutPage() {
  const { site } = useDemoStore();
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 space-y-12">
      <div className="max-w-3xl space-y-4">
        <span className="text-[10px] uppercase tracking-[0.28em] text-crimson-bright">About Pushkar Karate Academy</span>
        <h1 className="font-editorial text-5xl sm:text-6xl text-ivory">Tradition, Etiquette &amp; Disciplined Growth</h1>
        <p className="text-stone-muted font-light leading-relaxed">{site.introBody}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-charcoal-border bg-charcoal p-7 space-y-2">
          <h2 className="font-display text-xs uppercase tracking-[0.24em] text-ivory">Mission</h2>
          <p className="text-sm text-stone-muted font-light">{site.aboutMission}</p>
        </div>
        <div className="border border-charcoal-border bg-charcoal p-7 space-y-2">
          <h2 className="font-display text-xs uppercase tracking-[0.24em] text-ivory">Core Values</h2>
          <p className="text-sm text-ivory font-light">{site.aboutValues}</p>
        </div>
        <div className="border border-charcoal-border bg-charcoal p-7 space-y-2">
          <h2 className="font-display text-xs uppercase tracking-[0.24em] text-ivory">Training Philosophy</h2>
          <p className="text-sm text-stone-muted font-light">{site.aboutPhilosophy}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {site.aboutHistory.map((h) => (
          <div key={h.year} className="border-l-2 border-crimson bg-charcoal p-6 space-y-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-crimson-bright">{h.year}</span>
            <h3 className="font-editorial text-2xl text-ivory">{h.title}</h3>
            <p className="text-sm text-stone-muted font-light">{h.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
