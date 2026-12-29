"use client";
import Link from "next/link";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function ProgramsPage() {
  const { site } = useDemoStore();
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 space-y-12">
      <div className="space-y-3">
        <span className="text-[10px] uppercase tracking-[0.28em] text-crimson-bright">Training Programs &amp; Schedules</span>
        <h1 className="font-editorial text-5xl text-ivory">Curriculum Built for Every Stage</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {site.programs.map((p) => (
          <article key={p.id} className="border border-charcoal-border bg-charcoal p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-stone-steel">{p.level}</span>
              <h2 className="font-editorial text-3xl text-ivory">{p.name}</h2>
              <p className="text-sm text-stone-muted font-light">{p.summary}</p>
              <p className="text-xs text-ivory/80 border-t border-charcoal-border pt-3">{p.schedule}</p>
            </div>
            <Link href="/register" className="self-start px-5 py-2.5 border border-crimson hover:bg-crimson text-ivory text-[11px] uppercase tracking-[0.22em]">Register for Program</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
