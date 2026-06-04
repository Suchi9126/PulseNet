"use client";

import React from "react";
import { motion } from "framer-motion";

interface TrendData {
  day: string;
  value: number;
}

interface AttentionTrendsProps {
  data?: TrendData[];
}

/**
 * Smooth attention trends chart showing focus over the week
 */
export function AttentionTrends({
  data = [
    { day: "Mon", value: 72 },
    { day: "Tue", value: 78 },
    { day: "Wed", value: 85 },
    { day: "Thu", value: 82 },
    { day: "Fri", value: 88 },
    { day: "Sat", value: 76 },
    { day: "Sun", value: 79 },
  ],
}: AttentionTrendsProps) {
  const width = 100;
  const height = 150;
  const padding = 15;
  const graphWidth = width - 2 * padding;
  const graphHeight = height - 2 * padding;

  const minValue = 50;
  const maxValue = 100;
  const range = maxValue - minValue;

  // Generate SVG path points
  const points = data.map((d, i) => ({
    x: padding + (i / (data.length - 1)) * graphWidth,
    y: height - padding - ((d.value - minValue) / range) * graphHeight,
    value: d.value,
    day: d.day,
  }));

  // Create smooth curve path (quadratic Bezier)
  const pathD = points
    .map((p, i) => {
      if (i === 0) return `M${p.x} ${p.y}`;
      const prev = points[i - 1];
      const mx = (prev.x + p.x) / 2;
      const my = (prev.y + p.y) / 2;
      return `Q${prev.x} ${prev.y} ${mx} ${my}`;
    })
    .join(" ");

  // Area under curve
  const areaD = `${pathD} L${points[points.length - 1].x} ${height - padding} L${points[0].x} ${height - padding} Z`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.5 }}
      className="w-full p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-indigo-400/20 transition-colors"
    >
      <h3 className="text-lg font-semibold text-indigo-100 mb-6">
        Attention Trends
      </h3>

      {/* Chart */}
      <div className="relative h-48 mb-6">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          className="overflow-visible"
          preserveAspectRatio="none"
        >
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(99, 102, 241, 0.3)" />
              <stop offset="100%" stopColor="rgba(99, 102, 241, 0.05)" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(99, 102, 241)" />
              <stop offset="50%" stopColor="rgb(139, 92, 246)" />
              <stop offset="100%" stopColor="rgb(59, 130, 246)" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((pct, i) => {
            const y = height - padding - (pct / 100) * graphHeight;
            return (
              <g key={`grid-${i}`}>
                <line
                  x1={padding}
                  y1={y}
                  x2={width - padding}
                  y2={y}
                  stroke="rgba(99, 102, 241, 0.1)"
                  strokeWidth="0.5"
                  strokeDasharray="2,2"
                />
                <text
                  x={padding - 2}
                  y={y + 2}
                  fontSize="8"
                  fill="rgba(99, 102, 241, 0.3)"
                  textAnchor="end"
                >
                  {minValue + (pct / 100) * range}
                </text>
              </g>
            );
          })}

          {/* Area under curve */}
          <motion.path
            d={areaD}
            fill="url(#areaGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          />

          {/* Main curve line */}
          <motion.path
            d={pathD}
            stroke="url(#lineGradient)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: "easeInOut" }}
          />

          {/* Data points */}
          {points.map((p, i) => (
            <motion.g key={`point-${i}`}>
              <motion.circle
                cx={p.x}
                cy={p.y}
                r="3"
                fill={i === points.length - 1 ? "rgb(139, 92, 246)" : "rgb(99, 102, 241)"}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  delay: 0.4 + i * 0.05,
                  duration: 0.3,
                }}
              />
            </motion.g>
          ))}

          {/* Day labels */}
          {points.map((p, i) => (
            <text
              key={`label-${i}`}
              x={p.x}
              y={height - padding + 10}
              fontSize="9"
              fill="rgba(99, 102, 241, 0.5)"
              textAnchor="middle"
            >
              {p.day}
            </text>
          ))}
        </svg>
      </div>

      {/* Stats footer */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
        <div>
          <p className="text-xs text-indigo-200/60">Highest</p>
          <p className="text-lg font-semibold text-emerald-300">
            {Math.max(...data.map((d) => d.value))}%
          </p>
        </div>
        <div>
          <p className="text-xs text-indigo-200/60">Average</p>
          <p className="text-lg font-semibold text-indigo-300">
            {Math.round(data.reduce((a, b) => a + b.value, 0) / data.length)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-indigo-200/60">Lowest</p>
          <p className="text-lg font-semibold text-amber-300">
            {Math.min(...data.map((d) => d.value))}%
          </p>
        </div>
      </div>
    </motion.div>
  );
}
