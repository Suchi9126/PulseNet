"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

export function HomePageContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Welcome section */}
      <div className="space-y-4">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-200 via-purple-200 to-blue-200 bg-clip-text text-transparent">
          Welcome to Your Dashboard
        </h2>
        <p className="text-indigo-200/70 text-lg max-w-2xl">
          Monitor your focus, track your learning journey, and get personalized insights to improve your study habits.
        </p>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Focus Metric */}
        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-indigo-400/30 transition-colors group"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-emerald-500/20 border border-emerald-400/30 group-hover:border-emerald-400/60 transition-colors">
              <Activity className="w-5 h-5 text-emerald-300" />
            </div>
            <h3 className="text-lg font-semibold text-indigo-100">Current Focus</h3>
          </div>
          <p className="text-4xl font-bold text-emerald-300">82%</p>
          <p className="text-indigo-200/60 text-sm mt-2">Excellent attention level</p>
        </motion.div>

        {/* Card 2: Study Sessions */}
        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-purple-400/30 transition-colors group"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-purple-500/20 border border-purple-400/30 group-hover:border-purple-400/60 transition-colors">
              <div className="w-5 h-5 flex items-center justify-center text-purple-300 font-bold">📚</div>
            </div>
            <h3 className="text-lg font-semibold text-indigo-100">Study Sessions</h3>
          </div>
          <p className="text-4xl font-bold text-purple-300">12</p>
          <p className="text-indigo-200/60 text-sm mt-2">This week</p>
        </motion.div>

        {/* Card 3: Learning Streak */}
        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-blue-400/30 transition-colors group"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-blue-500/20 border border-blue-400/30 group-hover:border-blue-400/60 transition-colors">
              <div className="w-5 h-5 flex items-center justify-center text-blue-300 font-bold">🔥</div>
            </div>
            <h3 className="text-lg font-semibold text-indigo-100">Learning Streak</h3>
          </div>
          <p className="text-4xl font-bold text-blue-300">7</p>
          <p className="text-indigo-200/60 text-sm mt-2">Days in a row</p>
        </motion.div>
      </div>

      {/* Large content area */}
      <motion.div
        whileHover={{ y: -2 }}
        className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-indigo-400/30 transition-colors"
      >
        <h3 className="text-xl font-semibold text-indigo-100 mb-4">Today's Overview</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-white/3 border border-white/5">
            <span className="text-indigo-200/80">Morning Study Session</span>
            <span className="text-emerald-300 font-medium">✓ Completed</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg bg-white/3 border border-white/5">
            <span className="text-indigo-200/80">Afternoon Revision</span>
            <span className="text-blue-300 font-medium">2h 15m</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg bg-white/3 border border-white/5">
            <span className="text-indigo-200/80">Evening Practice</span>
            <span className="text-amber-300 font-medium">In Progress</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
