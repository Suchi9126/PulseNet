"use client";

import { motion } from "framer-motion";
import { Zap, Wifi, Volume2 } from "lucide-react";

export default function HardwareStatus() {
  const statusItems = [
    {
      label: "Arduino Connection",
      value: "Connected",
      icon: Zap,
      status: "active",
    },
    {
      label: "Distance from Desk",
      value: "45 cm (Normal)",
      icon: Wifi,
      status: "active",
    },
    {
      label: "Classroom Noise",
      value: "65 dB (Moderate)",
      icon: Volume2,
      status: "warning",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover p-6"
    >
      <h3 className="text-lg font-bold mb-4 text-slate-200">Hardware Status</h3>

      <div className="space-y-3">
        {statusItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-300">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-medium ${
                  item.status === "active" ? "text-emerald-400" : "text-amber-400"
                }`}>
                  {item.value}
                </span>
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`w-2 h-2 rounded-full ${
                    item.status === "active" ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
