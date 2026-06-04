"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Target, AlertCircle } from "lucide-react";

interface AttentionPreferenceProps {
  focusTarget?: number;
  notificationThreshold?: number;
  breakInterval?: number;
  onPreferenceChange?: (
    focusTarget: number,
    threshold: number,
    breakInterval: number
  ) => void;
}

/**
 * Attention and focus preferences with targets and thresholds
 */
export function AttentionPreferences({
  focusTarget = 85,
  notificationThreshold = 70,
  breakInterval = 50,
  onPreferenceChange,
}: AttentionPreferenceProps) {
  const [target, setTarget] = useState(focusTarget);
  const [threshold, setThreshold] = useState(notificationThreshold);
  const [breakMin, setBreakMin] = useState(breakInterval);

  const handleChange = () => {
    onPreferenceChange?.(target, threshold, breakMin);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="space-y-4"
    >
      {/* Focus Target */}
      <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-emerald-400/20 transition-colors">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-emerald-500/20">
            <Target className="w-5 h-5 text-emerald-300" />
          </div>
          <h3 className="text-lg font-semibold text-indigo-100">Focus Target</h3>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-end justify-between mb-2">
              <label className="text-sm text-indigo-200">Daily Focus Goal</label>
              <motion.span
                className="text-2xl font-bold text-emerald-300"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {target}%
              </motion.span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />
            <p className="text-xs text-indigo-200/60 mt-2">
              Aim for {target}% focus during study sessions
            </p>
          </div>
        </div>
      </div>

      {/* Notification Threshold */}
      <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-amber-400/20 transition-colors">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-amber-500/20">
            <AlertCircle className="w-5 h-5 text-amber-300" />
          </div>
          <h3 className="text-lg font-semibold text-indigo-100">
            Alert Threshold
          </h3>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-end justify-between mb-2">
              <label className="text-sm text-indigo-200">Get alerts when below</label>
              <motion.span
                className="text-2xl font-bold text-amber-300"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
              >
                {threshold}%
              </motion.span>
            </div>
            <input
              type="range"
              min="30"
              max={target - 5}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
            <p className="text-xs text-indigo-200/60 mt-2">
              Receive a gentle reminder if focus drops below {threshold}%
            </p>
          </div>
        </div>
      </div>

      {/* Break Interval */}
      <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-blue-400/20 transition-colors">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-blue-500/20">
            <Target className="w-5 h-5 text-blue-300" />
          </div>
          <h3 className="text-lg font-semibold text-indigo-100">Break Interval</h3>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-end justify-between mb-2">
              <label className="text-sm text-indigo-200">Study duration before break</label>
              <motion.span
                className="text-2xl font-bold text-blue-300"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
              >
                {breakMin}m
              </motion.span>
            </div>
            <input
              type="range"
              min="20"
              max="120"
              step="5"
              value={breakMin}
              onChange={(e) => setBreakMin(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-400"
            />
            <p className="text-xs text-indigo-200/60 mt-2">
              Suggest a break every {breakMin} minutes
            </p>
          </div>
        </div>
      </div>

      {/* Save button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleChange}
        className="w-full py-3 rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 text-white font-medium hover:from-indigo-400 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/20"
      >
        Save Preferences
      </motion.button>
    </motion.div>
  );
}
