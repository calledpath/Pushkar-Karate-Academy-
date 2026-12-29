"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function RegisterPage() {
  const { site, addRegistration } = useDemoStore();
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const fullName = String(fd.get("fullName") || "").trim();
    const dob = String(fd.get("dob") || "").trim();
    const guardianName = String(fd.get("guardianName") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const program = String(fd.get("program") || "");
    const experience = String(fd.get("experience") || "");
    const notes = String(fd.get("notes") || "").trim();

    if (fullName.length < 2 || !dob || phone.replace(/\D/g, "").length < 8 || !email.includes("@")) {
      setError("Please complete all required fields with valid sample information.");
      return;
    }
    setError(null);
    const created = addRegistration({ fullName, dob, guardianName: guardianName || "N/A", phone, email, program, experience, notes });
    setSubmittedId(created.id);
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-20 space-y-8">
      <div className="space-y-3">
        <span className="inline-block px-3 py-1 border border-crimson bg-crimson/10 text-[10px] uppercase tracking-[0.24em]">Demo Submission Only · Local State</span>
        <h1 className="font-editorial text-5xl text-ivory">Player Registration</h1>
      </div>

      {submittedId ? (
        <div className="border border-crimson bg-charcoal p-8 space-y-4">
          <h2 className="font-editorial text-3xl text-ivory">Demo Application Queued ({submittedId})</h2>
          <p className="text-sm text-stone-muted">This demonstration entry has been added to local session state and can now be reviewed in the Admin Dashboard.</p>
          <Link href="/admin" className="inline-block px-6 py-3 bg-crimson text-ivory text-xs uppercase tracking-[0.22em]">Inspect in Admin Demo &rarr;</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="border border-charcoal-border bg-charcoal p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="fullName" required placeholder="Player Full Name *" className="bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
            <input name="dob" type="date" required className="bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
            <input name="guardianName" placeholder="Parent / Guardian Name (if under 18)" className="bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
            <input name="phone" required placeholder="Contact Number *" className="bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
            <input name="email" type="email" required placeholder="Email Address *" className="bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
            <select name="program" className="bg-obsidian border border-charcoal-border p-3 text-sm text-ivory">
              {site.programs.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
            </select>
          </div>
          <select name="experience" className="w-full bg-obsidian border border-charcoal-border p-3 text-sm text-ivory">
            <option>Beginner (No prior training)</option>
            <option>Foundational (White / Yellow Belt)</option>
            <option>Intermediate (Green / Blue Belt)</option>
            <option>Advanced (Brown / Black Belt)</option>
          </select>
          <textarea name="notes" rows={3} placeholder="Additional information (optional)" className="w-full bg-obsidian border border-charcoal-border p-3 text-sm text-ivory" />
          {error && <p className="text-xs text-crimson-bright">{error}</p>}
          <button type="submit" className="px-7 py-3.5 bg-crimson hover:bg-crimson-bright text-ivory text-xs uppercase tracking-[0.22em]">Submit Demo Registration</button>
        </form>
      )}
    </section>
  );
}
