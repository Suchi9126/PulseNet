"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface AISummaryProps {
  focusImprovement?: number;
  studyConsistency?: number;
  conceptsMastered?: number;
  nextGoal?: string;
}

/**
 * AI learning summary card with encouraging message and key insights
 */
export function AISummary({
  focusImprovement = 14,
  studyConsistency = 85,
  conceptsMastered = 8,
  nextGoal = "Achieve 90% focus consistency",
}: AISummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="w-full p-8 rounded-2xl backdrop-blur-xl bg-linear-to-br from-indigo-500/15 via-purple-500/10 to-blue-600/15 border border-indigo-400/20 hover:border-indigo-300/40 transition-colors overflow-hidden relative"
    >
      {/* Animated background elements */}
      <motion.div
        className="absolute -inset-32 opacity-30 pointer-events-none"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <motion.div
            animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="p-3 rounded-lg bg-linear-to-br from-indigo-400 to-purple-600"
          >
            <Sparkles className="w-5 h-5 text-white" />
          </motion.div>
          <h3 className="text-2xl font-bold bg-linear-to-r from-indigo-200 via-purple-200 to-blue-200 bg-clip-text text-transparent">
            Weekly Summary
          </h3>
        </div>

        {/* Main message */}
        <motion.div
          className="p-4 rounded-xl bg-white/5 border border-indigo-400/20"
          animate={{
            boxShadow: [
              "0 0 20px rgba(99, 102, 241, 0.1)",
              "0 0 40px rgba(99, 102, 241, 0.2)",
              "0 0 20px rgba(99, 102, 241, 0.1)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <p className="text-lg text-indigo-100 font-medium leading-relaxed">
            Your focus improved by{" "}
            <span className="text-emerald-300 font-bold">{focusImprovement}%</span> this
            week! 🎉 You're building great study habits and staying consistent. Keep this momentum going!
          </p>
        </motion.div>

        {/* Key stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Improvement */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-400/20"
          >
            <div className="text-xs text-emerald-200/70 mb-1">Focus Improvement</div>
            <motion.div
              className="text-2xl font-bold text-emerald-300"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              +{focusImprovement}%
            </motion.div>
            <div className="text-xs text-emerald-200/50 mt-1">vs. last week</div>
          </motion.div>

          {/* Consistency */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 rounded-lg bg-blue-500/10 border border-blue-400/20"
          >
            <div className="text-xs text-blue-200/70 mb-1">Study Consistency</div>
            <motion.div
              className="text-2xl font-bold text-blue-300"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
            >
              {studyConsistency}%
            </motion.div>
            <div className="text-xs text-blue-200/50 mt-1">on track</div>
          </motion.div>

          {/* Concepts */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-4 rounded-lg bg-purple-500/10 border border-purple-400/20"
          >
            <div className="text-xs text-purple-200/70 mb-1">Concepts Mastered</div>
            <motion.div
              className="text-2xl font-bold text-purple-300"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
            >
              {conceptsMastered}
            </motion.div>
            <div className="text-xs text-purple-200/50 mt-1">this week</div>
          </motion.div>
        </div>

        {/* Goal section */}
        <motion.div
          className="p-4 rounded-lg bg-linear-to-r from-indigo-500/10 to-blue-500/10 border border-indigo-400/30"
          animate={{
            borderColor: [
              "rgba(99, 102, 241, 0.3)",
              "rgba(99, 102, 241, 0.5)",
              "rgba(99, 102, 241, 0.3)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="text-sm text-indigo-200/70 mb-2">Next Goal</div>
          <p className="text-base font-semibold text-indigo-100">🎯 {nextGoal}</p>
          <div className="mt-3 w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-linear-to-r from-indigo-400 to-blue-500"
              initial={{ width: "45%" }}
              animate={{ width: ["45%", "48%", "45%"] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </div>
          <p className="text-xs text-indigo-200/50 mt-2">45% progress towards goal</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
