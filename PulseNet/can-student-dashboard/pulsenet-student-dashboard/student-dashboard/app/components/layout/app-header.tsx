"use client";

import React from "react";
import { Zap } from "lucide-react";
import { StatusChip } from "@/app/components/ui/status-chip";

interface AppHeaderProps {
  status?: "connected" | "idle" | "analyzing";
}

/**
 * Premium header with product name and status
 * Sits at the top of the dashboard with subtle glass-morphism effect
 */
export function AppHeader({ status = "connected" }: AppHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4">
      <div className="mx-auto max-w-7xl">
        {/* Header content with glass effect */}
        <div className="flex items-center justify-between backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-6 py-3 shadow-xl">
          {/* Brand section */}
          <div className="flex items-center gap-3">
            <div className="relative">
              {/* Animated glow circle */}
              <div className="absolute inset-0 bg-indigo-500/30 rounded-lg blur-lg animate-pulse" />
              <div className="relative bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg">
                <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <div>
              <h1 className="text-lg font-semibold bg-gradient-to-r from-indigo-200 via-purple-200 to-blue-200 bg-clip-text text-transparent">
                PulseNet
              </h1>
              <p className="text-xs text-indigo-300/70">Student Dashboard</p>
            </div>
          </div>

          {/* Status section */}
          <div className="flex items-center gap-4">
            <StatusChip status={status} />
          </div>
        </div>
      </div>
    </header>
  );
}
