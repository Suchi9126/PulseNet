"use client";

import { Monitor, BarChart3, Settings, Brain } from "lucide-react";
import { motion } from "framer-motion";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: "monitor" | "analytics" | "settings") => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    {
      id: "monitor",
      label: "Live Monitor",
      icon: Monitor,
      description: "Real-time student attention",
    },
    {
      id: "analytics",
      label: "Class Analytics",
      icon: BarChart3,
      description: "Full classroom insights",
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      description: "Configure system",
    },
  ];

  return (
    <aside className="w-64 glass-card border-r border-slate-700/50 flex flex-col p-6 space-y-8">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3"
      >
        <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-lg flex items-center justify-center">
          <Brain className="w-6 h-6 text-slate-900" />
        </div>
        <div>
          <h1 className="text-xl font-bold gradient-text">CAN</h1>
          <p className="text-xs text-slate-400">Attention Network</p>
        </div>
      </motion.div>

      {/* Menu Items */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`w-full text-left p-3 rounded-lg transition-smooth ${
                isActive
                  ? "bg-cyan-500/20 border border-cyan-400/50 text-cyan-300"
                  : "text-slate-300 hover:bg-slate-700/30 border border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5" />
                <div>
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.description}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </nav>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="pt-6 border-t border-slate-700/50 space-y-2"
      >
        <p className="text-xs text-slate-500">System Status</p>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-emerald-400">All Systems Active</span>
        </div>
      </motion.div>
    </aside>
  );
}
