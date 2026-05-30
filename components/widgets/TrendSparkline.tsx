"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function TrendSparkline() {
  const data = [65, 70, 68, 75, 72, 78, 81, 79, 77, 78];
  const max = Math.max(...data);
  const min = Math.min(...data);

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - ((value - min) / (max - min)) * 80 - 10;
      return `${x},${y}`;
    })
    .join(" ");

  const currentScore = data[data.length - 1];
  const previousScore = data[data.length - 2];
  const trend = currentScore >= previousScore ? "up" : "down";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-200">Score Trend</h3>
        <div className="flex items-center gap-1">
          {trend === "up" ? (
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          ) : (
            <TrendingDown className="w-4 h-4 text-rose-400" />
          )}
          <span className={`text-sm font-medium ${
            trend === "up" ? "text-emerald-400" : "text-rose-400"
          }`}>
            {trend === "up" ? "+2" : "-1"}
          </span>
        </div>
      </div>

      <svg className="w-full h-20" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sparklineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(6, 182, 212, 0.4)" />
            <stop offset="100%" stopColor="rgba(6, 182, 212, 0.05)" />
          </linearGradient>
        </defs>

        {/* Gradient fill */}
        <motion.path
          d={`M 0,100 L ${points} L 100,100`}
          fill="url(#sparklineGradient)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        />

        {/* Line */}
        <motion.polyline
          points={points}
          fill="none"
          stroke="url(#sparklineGradient)"
          strokeWidth="2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        />

        {/* Dots */}
        {data.map((value, index) => {
          const x = (index / (data.length - 1)) * 100;
          const y = 100 - ((value - min) / (max - min)) * 80 - 10;
          return (
            <motion.circle
              key={index}
              cx={x}
              cy={y}
              r="1.5"
              fill="#06b6d4"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.05 }}
            />
          );
        })}
      </svg>

      <p className="text-xs text-slate-500 mt-2 text-center">
        Last 10 measurements
      </p>
    </motion.div>
  );
}
