"use client";

import React from "react";
import { Circle } from "lucide-react";

interface StatusChipProps {
  status: "connected" | "idle" | "analyzing";
}

const statusConfig = {
  connected: {
    label: "Live",
    color: "bg-emerald-500",
    textColor: "text-emerald-300",
    bgColor: "bg-emerald-500/20",
  },
  idle: {
    label: "Idle",
    color: "bg-slate-400",
    textColor: "text-slate-300",
    bgColor: "bg-slate-500/20",
  },
  analyzing: {
    label: "Analyzing",
    color: "bg-indigo-500",
    textColor: "text-indigo-300",
    bgColor: "bg-indigo-500/20",
  },
};

/**
 * Status indicator chip
 * Shows current system status with animated pulse
 */
export function StatusChip({ status }: StatusChipProps) {
  const config = statusConfig[status];

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${config.bgColor} border border-white/10`}>
      {/* Animated pulsing dot */}
      <div className="relative w-2 h-2">
        <Circle className={`w-2 h-2 ${config.color} fill-current`} />
        <div className={`absolute inset-0 ${config.color} rounded-full animate-pulse`} />
      </div>
      <span className={`text-xs font-medium ${config.textColor}`}>{config.label}</span>
    </div>
  );
}
