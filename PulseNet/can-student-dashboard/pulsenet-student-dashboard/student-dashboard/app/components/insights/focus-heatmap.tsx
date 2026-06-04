"use client";

import React from "react";
import { motion } from "framer-motion";

interface HeatmapData {
  day: string;
  productivity: number; // 0-100
}

interface FocusHeatmapProps {
  data?: HeatmapData[];
}

/**
 * Focus heatmap/calendar showing productivity by day
 */
export function FocusHeatmap({
  data = [
    { day: "Mon", productivity: 72 },
    { day: "Tue", productivity: 85 },
    { day: "Wed", productivity: 78 },
    { day: "Thu", productivity: 92 },
    { day: "Fri", productivity: 88 },
    { day: "Sat", productivity: 65 },
    { day: "Sun", productivity: 70 },
    { day: "Mon", productivity: 75 },
    { day: "Tue", productivity: 80 },
    { day: "Wed", productivity: 82 },
    { day: "Thu", productivity: 95 },
    { day: "Fri", productivity: 78 },
    { day: "Sat", productivity: 68 },
    { day: "Sun", productivity: 72 },
  ],
}: FocusHeatmapProps) {
  const getColor = (productivity: number) => {
    if (productivity >= 85) return "from-emerald-500 to-emerald-600";
    if (productivity >= 70) return "from-blue-500 to-blue-600";
    if (productivity >= 50) return "from-yellow-500 to-yellow-600";
    return "from-red-500 to-red-600";
  };

  const getOpacity = (productivity: number) => {
    return Math.max(0.2, productivity / 100);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="w-full p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-indigo-400/20 transition-colors"
    >
      <h3 className="text-lg font-semibold text-indigo-100 mb-6">
        Productivity Heatmap
      </h3>

      {/* Heatmap grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-7 gap-2 mb-6"
      >
        {data.map((item, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ scale: 1.1 }}
            className="relative group"
          >
            <motion.div
              className={`w-full aspect-square rounded-lg bg-linear-to-br ${getColor(
                item.productivity
              )} cursor-pointer transition-all`}
              style={{
                opacity: getOpacity(item.productivity),
              }}
              whileHover={{ boxShadow: "0 0 15px rgba(99, 102, 241, 0.4)" }}
            />

            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              whileHover={{ opacity: 1, y: -8 }}
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/20 text-xs text-white whitespace-nowrap pointer-events-none z-20"
            >
              {item.day}: {item.productivity}%
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Legend */}
      <div className="space-y-3">
        <p className="text-xs text-indigo-200/60 font-medium">Productivity Level</p>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-linear-to-br from-red-500 to-red-600" />
            <span className="text-xs text-indigo-200/60">Low (&lt;50%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-linear-to-br from-yellow-500 to-yellow-600" />
            <span className="text-xs text-indigo-200/60">Medium (50-70%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-linear-to-br from-blue-500 to-blue-600" />
            <span className="text-xs text-indigo-200/60">High (70-85%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-linear-to-br from-emerald-500 to-emerald-600" />
            <span className="text-xs text-indigo-200/60">Excellent (85%+)</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <motion.div
        className="mt-6 pt-6 border-t border-white/5 grid grid-cols-3 gap-4"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div className="text-center">
          <p className="text-xs text-indigo-200/60">Best Day</p>
          <p className="text-lg font-semibold text-emerald-300">
            {Math.max(...data.map((d) => d.productivity))}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-indigo-200/60">Average</p>
          <p className="text-lg font-semibold text-indigo-300">
            {Math.round(data.reduce((a, b) => a + b.productivity, 0) / data.length)}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-indigo-200/60">Streak Days</p>
          <p className="text-lg font-semibold text-amber-300">6/7</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
