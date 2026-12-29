"use client";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function InstructorsPage() {
  const { site } = useDemoStore();
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 space-y-12">
      <div className="space-y-3 max-w-2xl">
        <span className="text-[10px] uppercase tracking-[0.28em] text-crimson-bright">Faculty Placeholders</span>
        <h1 className="font-editorial text-5xl text-ivory">Academy Instructors</h1>
        <p className="text-sm text-stone-muted font-light">All profiles use clearly marked placeholders until official instructor details are provided.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {site.instructors.map((inst) => (
          <article key={inst.id} className="border border-charcoal-border bg-charcoal p-7 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.22em] text-crimson-bright">{inst.designation}</span>
            <h2 className="font-editorial text-2xl text-ivory">{inst.name}</h2>
            <p className="text-sm text-stone-muted font-light">{inst.bio}</p>
            <p className="text-xs text-ivory pt-2 border-t border-charcoal-border">{inst.qualifications}</p>
            <p className="text-xs text-stone-muted">{inst.achievements}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
