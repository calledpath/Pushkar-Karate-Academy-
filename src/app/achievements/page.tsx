"use client";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function AchievementsPage() {
  const { site } = useDemoStore();
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 space-y-10">
      <div className="space-y-3">
        <span className="text-[10px] uppercase tracking-[0.28em] text-crimson-bright">Sample Entries Only</span>
        <h1 className="font-editorial text-5xl text-ivory">Academy Achievements</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {site.achievements.map((a) => (
          <article key={a.id} className="border border-charcoal-border bg-charcoal p-8 border-l-2 border-l-crimson space-y-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-crimson-bright">{a.category} · {a.year}</span>
            <h2 className="font-editorial text-3xl text-ivory">{a.title}</h2>
            <p className="text-sm text-stone-muted font-light">{a.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
