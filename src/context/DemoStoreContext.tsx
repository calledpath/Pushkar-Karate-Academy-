"use client";

import React, { createContext, useContext, useState } from "react";
import {
  DemoSiteState,
  INITIAL_PLAYERS,
  INITIAL_REGISTRATIONS,
  INITIAL_SITE_STATE,
  PlayerItem,
  RegistrationItem,
} from "@/data/demoData";

interface DemoStoreContextValue {
  site: DemoSiteState;
  registrations: RegistrationItem[];
  players: PlayerItem[];
  activity: Array<{ id: string; time: string; text: string }>;
  updatesOpen: boolean;
  videoOpen: boolean;
  setUpdatesOpen: (v: boolean) => void;
  setVideoOpen: (v: boolean) => void;
  updateSite: (updater: (prev: DemoSiteState) => DemoSiteState, logText?: string) => void;
  addRegistration: (entry: Omit<RegistrationItem, "id" | "status" | "submittedAt">) => RegistrationItem;
  setRegistrationStatus: (id: string, status: "Approved" | "Rejected") => void;
  setPlayerStatus: (id: string, status: PlayerItem["status"]) => void;
  resetDemo: () => void;
}

const DemoStoreContext = createContext<DemoStoreContextValue | null>(null);

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [site, setSite] = useState<DemoSiteState>(INITIAL_SITE_STATE);
  const [registrations, setRegistrations] = useState<RegistrationItem[]>(INITIAL_REGISTRATIONS);
  const [players, setPlayers] = useState<PlayerItem[]>(INITIAL_PLAYERS);
  const [activity, setActivity] = useState([
    { id: "act-1", time: "Demo · Just now", text: "Sample registration submitted by Aarav Sharma (Foundations & Junior Karateka)." },
    { id: "act-2", time: "Demo · 2h ago", text: "Sample registration submitted by Ananya Verma (Competitive Kumite Squad)." },
    { id: "act-3", time: "Demo · 1d ago", text: "Approved Rohan Patel (Sample) and created active player record PKA-S01." },
  ]);
  const [updatesOpen, setUpdatesOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const pushLog = (text: string) =>
    setActivity((prev) => [{ id: `act-${Date.now()}`, time: "Demo · Just now", text }, ...prev].slice(0, 12));

  const updateSite = (updater: (prev: DemoSiteState) => DemoSiteState, logText?: string) => {
    setSite(updater);
    if (logText) pushLog(logText);
  };

  const addRegistration = (entry: Omit<RegistrationItem, "id" | "status" | "submittedAt">) => {
    const created: RegistrationItem = {
      ...entry,
      id: `REG-DEMO-${101 + registrations.length}`,
      status: "Pending",
      submittedAt: "Demo · Just now",
    };
    setRegistrations((prev) => [created, ...prev]);
    pushLog(`New demo registration submitted: ${created.fullName} (${created.program}).`);
    return created;
  };

  const setRegistrationStatus = (id: string, status: "Approved" | "Rejected") => {
    setRegistrations((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        if (status === "Approved") {
          setPlayers((curr) =>
            curr.some((p) => p.fullName === r.fullName && p.email === r.email)
              ? curr
              : [
                  {
                    id: `PKA-S0${curr.length + 1}`,
                    fullName: r.fullName,
                    dob: r.dob,
                    guardianName: r.guardianName,
                    phone: r.phone,
                    email: r.email,
                    program: r.program,
                    belt: "White Belt (New)",
                    status: "Active",
                    joined: "Demo · Today",
                  },
                  ...curr,
                ]
          );
        }
        pushLog(`Marked demo registration ${r.id} (${r.fullName}) as ${status}.`);
        return { ...r, status };
      })
    );
  };

  const setPlayerStatus = (id: string, status: PlayerItem["status"]) => {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
    pushLog(`Updated player ${id} status to ${status}.`);
  };

  const resetDemo = () => {
    setSite(INITIAL_SITE_STATE);
    setRegistrations(INITIAL_REGISTRATIONS);
    setPlayers(INITIAL_PLAYERS);
    pushLog("Demo state reset to initial sample placeholders.");
  };

  return (
    <DemoStoreContext.Provider
      value={{
        site,
        registrations,
        players,
        activity,
        updatesOpen,
        videoOpen,
        setUpdatesOpen,
        setVideoOpen,
        updateSite,
        addRegistration,
        setRegistrationStatus,
        setPlayerStatus,
        resetDemo,
      }}
    >
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore() {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) throw new Error("useDemoStore must be used inside DemoStoreProvider");
  return ctx;
}
