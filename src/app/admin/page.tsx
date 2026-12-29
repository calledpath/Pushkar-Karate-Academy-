"use client";
import { useState } from "react";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function AdminDashboardPage() {
  const { site, registrations, players, activity, setRegistrationStatus, setPlayerStatus, updateSite } = useDemoStore();
  const [tab, setTab] = useState<"overview" | "registrations" | "players" | "cms">("overview");
  const pending = registrations.filter((r) => r.status === "Pending").length;
  const approved = registrations.filter((r) => r.status === "Approved").length;

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-14 space-y-8">
      <div className="p-4 border border-crimson bg-crimson/10 text-xs text-ivory">
        <strong>ADMIN DASHBOARD DEMONSTRATION</strong> — Local demo state only. No production authentication or permanent persistence is enabled.
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal-border pb-6">
        <h1 className="font-editorial text-4xl text-ivory">Academy Control Desk</h1>
        <div className="flex flex-wrap gap-2">
          {(["overview", "registrations", "players", "cms"] as const).map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={`px-4 py-2 text-xs uppercase tracking-[0.2em] border ${tab === t ? "bg-crimson border-crimson text-ivory" : "border-charcoal-border bg-charcoal text-stone-muted"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === "overview" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="border border-charcoal-border bg-charcoal p-6"><span className="text-[10px] uppercase tracking-[0.22em] text-stone-steel">Total Players (Sample)</span><p className="font-editorial text-5xl mt-2">{players.length}</p></div>
            <div className="border border-crimson bg-charcoal p-6"><span className="text-[10px] uppercase tracking-[0.22em] text-crimson-bright">Pending Registrations (Sample)</span><p className="font-editorial text-5xl mt-2">{pending}</p></div>
            <div className="border border-charcoal-border bg-charcoal p-6"><span className="text-[10px] uppercase tracking-[0.22em] text-stone-steel">Approved Registrations (Sample)</span><p className="font-editorial text-5xl mt-2">{approved}</p></div>
          </div>
          <div className="border border-charcoal-border bg-charcoal p-6 space-y-3">
            <h2 className="font-display text-xs uppercase tracking-[0.24em]">Recent Demo Activity</h2>
            {activity.map((a) => <p key={a.id} className="text-sm text-stone-muted border-b border-charcoal-border/60 pb-2">{a.text} <span className="text-stone-steel text-xs">({a.time})</span></p>)}
          </div>
        </div>
      )}

      {tab === "registrations" && (
        <div className="space-y-4">
          {registrations.map((r) => (
            <div key={r.id} className="border border-charcoal-border bg-charcoal p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-stone-steel">{r.id} · {r.status}</p>
                <h3 className="font-editorial text-2xl text-ivory">{r.fullName}</h3>
                <p className="text-xs text-stone-muted">{r.program} · {r.phone}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setRegistrationStatus(r.id, "Approved")} className="px-4 py-2 bg-crimson text-ivory text-xs uppercase tracking-[0.18em]">Approve</button>
                <button type="button" onClick={() => setRegistrationStatus(r.id, "Rejected")} className="px-4 py-2 border border-charcoal-border text-stone-muted text-xs uppercase tracking-[0.18em]">Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "players" && (
        <div className="space-y-4">
          {players.map((p) => (
            <div key={p.id} className="border border-charcoal-border bg-charcoal p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-stone-steel">{p.id} · {p.belt}</p>
                <h3 className="font-editorial text-2xl text-ivory">{p.fullName}</h3>
                <p className="text-xs text-stone-muted">{p.program}</p>
              </div>
              <div className="flex gap-2">
                {(["Active", "Trial", "On Hold"] as const).map((st) => (
                  <button key={st} type="button" onClick={() => setPlayerStatus(p.id, st)} className={`px-3 py-1.5 text-xs border ${p.status === st ? "bg-crimson border-crimson text-ivory" : "border-charcoal-border text-stone-muted"}`}>{st}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "cms" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            updateSite((prev) => ({
              ...prev,
              heroSubtitle: String(fd.get("heroSubtitle") || prev.heroSubtitle),
              announcement: { ...prev.announcement, title: String(fd.get("annTitle") || prev.announcement.title) },
              contact: { ...prev.contact, phone: String(fd.get("phone") || prev.contact.phone) },
            }), "Updated website content in local CMS demo.");
          }}
          className="border border-charcoal-border bg-charcoal p-8 space-y-4 max-w-2xl"
        >
          <label className="block text-xs uppercase tracking-[0.2em] text-stone-steel">Hero Subtitle</label>
          <input name="heroSubtitle" defaultValue={site.heroSubtitle} className="w-full bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
          <label className="block text-xs uppercase tracking-[0.2em] text-stone-steel">Active Ribbon Announcement Title</label>
          <input name="annTitle" defaultValue={site.announcement.title} className="w-full bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
          <label className="block text-xs uppercase tracking-[0.2em] text-stone-steel">Contact Phone Placeholder</label>
          <input name="phone" defaultValue={site.contact.phone} className="w-full bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
          <button type="submit" className="px-6 py-3 bg-crimson text-ivory text-xs uppercase tracking-[0.22em]">Apply Local Demo Changes</button>
        </form>
      )}
    </section>
  );
}
