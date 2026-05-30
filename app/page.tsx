"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import TopHeader from "@/components/layout/TopHeader";
import StudentLiveMonitor from "@/components/pages/StudentLiveMonitor";
import TeacherAnalytics from "@/components/pages/TeacherAnalytics";
import Settings from "@/components/pages/Settings";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"monitor" | "analytics" | "settings">("monitor");
  const [role, setRole] = useState<"student" | "teacher">("teacher");

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader role={role} setRole={setRole} />
        <main className="flex-1 overflow-auto p-6">
          {role === "student" && <StudentLiveMonitor />}
          {role === "teacher" && activeTab === "monitor" && <StudentLiveMonitor />}
          {role === "teacher" && activeTab === "analytics" && <TeacherAnalytics />}
          {role === "teacher" && activeTab === "settings" && <Settings />}
        </main>
      </div>
    </div>
  );
}
