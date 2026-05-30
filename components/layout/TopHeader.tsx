"use client";

import { motion } from "framer-motion";
import { Bell, User } from "lucide-react";

interface TopHeaderProps {
  role: "student" | "teacher";
  setRole: (role: "student" | "teacher") => void;
}

export default function TopHeader({ role, setRole }: TopHeaderProps) {
  return (
    <header className="glass-card border-b border-slate-700/50 px-6 py-4 flex items-center justify-between">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-slate-400 text-sm">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </motion.div>

      <div className="flex items-center gap-4">
        {/* Role Toggle */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center bg-slate-700/30 rounded-lg p-1"
        >
          {(["student", "teacher"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`px-4 py-2 rounded transition-smooth text-sm font-medium capitalize ${
                role === r
                  ? "bg-cyan-500/30 text-cyan-300"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {r}
            </button>
          ))}
        </motion.div>

        {/* Notifications */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 hover:bg-slate-700/30 rounded-lg transition-smooth relative"
        >
          <Bell className="w-5 h-5 text-slate-300" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
        </motion.button>

        {/* Profile */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          className="p-2 hover:bg-slate-700/30 rounded-lg transition-smooth"
        >
          <User className="w-5 h-5 text-slate-300" />
        </motion.button>
      </div>
    </header>
  );
}
