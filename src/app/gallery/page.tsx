"use client";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function GalleryPage() {
  const { site, setVideoOpen } = useDemoStore();
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 space-y-12">
      <div className="space-y-3">
        <span className="text-[10px] uppercase tracking-[0.28em] text-crimson-bright">Temporary Replaceable Media</span>
        <h1 className="font-editorial text-5xl text-ivory">Dojo Gallery</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {site.galleryImages.map((g) => (
          <figure key={g.id} className="border border-charcoal-border bg-charcoal p-3">
            <img src={g.src} alt={g.title} className="w-full aspect-[4/3] object-cover" />
            <figcaption className="pt-3 px-1">
              <p className="font-editorial text-2xl text-ivory">{g.title}</p>
              <p className="text-xs text-stone-muted">{g.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="pt-6 border-t border-charcoal-border">
        <button type="button" onClick={() => setVideoOpen(true)} className="px-6 py-3.5 bg-crimson text-ivory text-xs uppercase tracking-[0.22em]">
          Play Academy Film Preview
        </button>
      </div>
    </section>
  );
}
