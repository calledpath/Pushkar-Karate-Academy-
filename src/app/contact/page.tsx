"use client";
import { useState } from "react";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function ContactPage() {
  const { site } = useDemoStore();
  const [sent, setSent] = useState(false);
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5 space-y-4">
        <span className="text-[10px] uppercase tracking-[0.28em] text-crimson-bright">Contact Placeholders</span>
        <h1 className="font-editorial text-5xl text-ivory">Connect With The Dojo</h1>
        <p className="text-sm text-stone-muted">{site.contact.ownerName}</p>
        <p className="text-sm text-stone-muted">{site.contact.phone} · {site.contact.email}</p>
        <p className="text-sm text-stone-muted">{site.contact.address}</p>
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); setSent(true); }}
        className="lg:col-span-7 border border-charcoal-border bg-charcoal p-8 space-y-4"
      >
        <h2 className="font-editorial text-3xl text-ivory">Demo Inquiry Form</h2>
        <input required placeholder="Sample Name" className="w-full bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
        <input required type="email" placeholder="sample@example.test" className="w-full bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
        <textarea required rows={4} placeholder="Sample Message" className="w-full bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
        <button type="submit" className="px-6 py-3 bg-crimson text-ivory text-xs uppercase tracking-[0.22em]">Submit Demo Inquiry</button>
        {sent && <p className="text-xs text-crimson-bright">Demo inquiry received in local browser session only.</p>}
      </form>
    </section>
  );
}
