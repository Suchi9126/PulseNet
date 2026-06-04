"use client";

import React from "react";
import { motion } from "framer-motion";

interface MoodData {
  mood: "focused" | "distracted" | "drowsy" | "confused";
  percentage: number;
}

interface MoodTrendsProps {
  data?: MoodData[];
}

const moodConfig = {
  focused: { color: "emerald", icon: "😊", label: "Focused" },
  distracted: { color: "amber", icon: "😕", label: "Distracted" },
  drowsy: { color: "blue", icon: "😴", label: "Drowsy" },
  confused: { color: "purple", icon: "🤔", label: "Confused" },
};

/**
 * Mood and emotion trends with soft radial visuals
 */
export function MoodTrends({
  data = [
    { mood: "focused" as const, percentage: 52 },
    { mood: "distracted" as const, percentage: 24 },
    { mood: "drowsy" as const, percentage: 12 },
    { mood: "confused" as const, percentage: 12 },
  ],
}: MoodTrendsProps) {
  const total = data.reduce((sum, item) => sum + item.percentage, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="w-full p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-indigo-400/20 transition-colors"
    >
      <h3 className="text-lg font-semibold text-indigo-100 mb-6">
        Mood Distribution
      </h3>

      {/* Circular visualization */}
      <div className="flex items-center justify-center gap-8 mb-8">
        {/* Donut chart */}
        <motion.svg
          width="150"
          height="150"
          viewBox="0 0 150 150"
          className="overflow-visible"
        >
          <defs>
            <linearGradient
              id="focusedGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgb(16, 185, 129)" />
              <stop offset="100%" stopColor="rgb(5, 150, 105)" />
            </linearGradient>
            <linearGradient
              id="distractedGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgb(217, 119, 6)" />
              <stop offset="100%" stopColor="rgb(180, 83, 9)" />
            </linearGradient>
            <linearGradient id="drowsyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(59, 130, 246)" />
              <stop offset="100%" stopColor="rgb(37, 99, 235)" />
            </linearGradient>
            <linearGradient
              id="confusedGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgb(168, 85, 247)" />
              <stop offset="100%" stopColor="rgb(147, 51, 234)" />
            </linearGradient>
          </defs>

          {/* Background circle */}
          <circle
            cx="75"
            cy="75"
            r="65"
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="12"
          />

          {/* Animated segments */}
          {(() => {
            let startAngle = -90;
            return data.map((item, i) => {
              const sliceAngle = (item.percentage / total) * 360;
              const endAngle = startAngle + sliceAngle;

              const startRad = (startAngle * Math.PI) / 180;
              const endRad = (endAngle * Math.PI) / 180;

              const x1 = 75 + 65 * Math.cos(startRad);
              const y1 = 75 + 65 * Math.sin(startRad);
              const x2 = 75 + 65 * Math.cos(endRad);
              const y2 = 75 + 65 * Math.sin(endRad);

              const largeArc = sliceAngle > 180 ? 1 : 0;

              const pathD = `M 75 75 L ${x1} ${y1} A 65 65 0 ${largeArc} 1 ${x2} ${y2} Z`;

              const gradientId = {
                focused: "focusedGrad",
                distracted: "distractedGrad",
                drowsy: "drowsyGrad",
                confused: "confusedGrad",
              }[item.mood];

              startAngle = endAngle;

              return (
                <motion.path
                  key={`segment-${i}`}
                  d={pathD}
                  fill={`url(#${gradientId})`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                />
              );
            });
          })()}

          {/* Center circle (donut hole) */}
          <circle cx="75" cy="75" r="40" fill="rgb(15, 23, 42)" />
        </motion.svg>

        {/* Legend and stats */}
        <div className="flex-1 space-y-3">
          {data.map((item, i) => {
            const config = moodConfig[item.mood];
            return (
              <motion.div
                key={item.mood}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="flex items-center gap-3"
              >
                <span className="text-xl">{config.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm text-indigo-200">
                      {config.label}
                    </span>
                    <span className="text-sm font-semibold text-indigo-100">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-${config.color}-500`}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{
                        delay: 0.5 + i * 0.1,
                        duration: 1,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Insight */}
      <motion.div
        className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-400/20"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <p className="text-xs text-emerald-200">
          ✓ You're focused <span className="font-semibold">52% of the time</span> - Keep this momentum!
        </p>
      </motion.div>
    </motion.div>
  );
}
