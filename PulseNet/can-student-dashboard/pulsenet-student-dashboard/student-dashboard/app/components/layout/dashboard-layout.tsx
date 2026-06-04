"use client";

import React, { ReactNode } from "react";
import { AmbientBackground } from "@/app/components/ambient/background";
import { AppHeader } from "@/app/components/layout/app-header";
import { FloatingDock } from "@/app/components/navigation/floating-dock";

interface DashboardLayoutProps {
  children: ReactNode;
  headerStatus?: "connected" | "idle" | "analyzing";
}

/**
 * Main dashboard layout wrapper
 * Combines all layout elements: background, header, navigation, and content
 */
export function DashboardLayout({
  children,
  headerStatus = "connected",
}: DashboardLayoutProps) {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-slate-950">
      {/* Ambient background elements */}
      <AmbientBackground />

      {/* Header */}
      <AppHeader status={headerStatus} />

      {/* Navigation dock */}
      <FloatingDock />

      {/* Main content area */}
      <main className="relative z-10 pt-20 pb-8">
        <div className="ml-24 mr-6 h-full">
          {/* Content wrapper with subtle glass effect */}
          <div className="max-w-7xl mx-auto">{children}</div>
        </div>
      </main>
    </div>
  );
}
