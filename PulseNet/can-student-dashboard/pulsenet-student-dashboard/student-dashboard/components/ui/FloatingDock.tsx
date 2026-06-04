"use client";

import { LayoutGrid, Sparkles, BarChart3, Settings2 } from "lucide-react";

const nav = [
  { id: "live", icon: LayoutGrid },
  { id: "understanding", icon: Sparkles },
  { id: "insights", icon: BarChart3 },
  { id: "settings", icon: Settings2 },
];

export default function FloatingDock({ active, setActive }: { active: string; setActive: (v: string) => void }) {
  return (
    <div className="fixed left-6 top-1/2 z-50 -translate-y-1/2 rounded-full border border-white/10 bg-slate-950/40 p-2 backdrop-blur-2xl">
      <div className="flex flex-col gap-2">
        {nav.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`rounded-full p-3 transition ${
                isActive ? "bg-cyan-400/20 text-cyan-200 shadow-[0_0_20px_rgba(103,232,249,0.25)]" : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <Icon size={18} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
