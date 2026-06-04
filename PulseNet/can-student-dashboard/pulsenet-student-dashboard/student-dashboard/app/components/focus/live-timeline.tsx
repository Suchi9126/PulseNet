"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimelineDataPoint {
  time: string;
  score: number;
}

interface LiveTimelineProps {
  initialData?: TimelineDataPoint[];
  liveMode?: boolean;
}

/**
 * Smooth live timeline chart showing focus score over time
 * Displays with animated line and hover tooltips
 */
export function LiveTimeline({
  initialData = [
    { time: "12:00", score: 65 },
    { time: "12:05", score: 72 },
    { time: "12:10", score: 78 },
    { time: "12:15", score: 85 },
    { time: "12:20", score: 82 },
    { time: "12:25", score: 88 },
    { time: "12:30", score: 84 },
  ],
  liveMode = true,
}: LiveTimelineProps) {
  const [data, setData] = useState<TimelineDataPoint[]>(initialData);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Simulate live data updates
  useEffect(() => {
    if (!liveMode) return;

    const interval = setInterval(() => {
      setData((prev) => {
        const now = new Date();
        const timeString = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        const newScore = Math.max(
          50,
          Math.min(95, prev[prev.length - 1].score + (Math.random() - 0.5) * 10)
        );

        return [
          ...prev.slice(1),
          {
            time: timeString,
            score: Math.round(newScore),
          },
        ];
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [liveMode]);

  // Calculate dimensions
  const width = 100;
  const height = 150;
  const padding = 10;
  const graphWidth = width - 2 * padding;
  const graphHeight = height - 2 * padding;

  // Generate SVG path
  const maxScore = 100;
  const minScore = 50;
  const scoreRange = maxScore - minScore;

  const points = data.map((point, index) => {
    const x = padding + (index / (data.length - 1)) * graphWidth;
    const y =
      height -
      padding -
      ((point.score - minScore) / scoreRange) * graphHeight;
    return { x, y, ...point };
  });

  const pathD = points
    .map((point, index) => (index === 0 ? `M${point.x} ${point.y}` : `L${point.x} ${point.y}`))
    .join(" ");

  return (
    <div className="w-full p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-indigo-400/30 transition-colors">
      <h3 className="text-lg font-semibold text-indigo-100 mb-6">
        Focus Timeline
        {liveMode && (
          <span className="ml-2 inline-flex items-center gap-1 text-xs font-normal text-emerald-300">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              className="w-2 h-2 rounded-full bg-emerald-400"
            />
            Live
          </span>
        )}
      </h3>

      {/* Chart container */}
      <div className="relative h-40 mb-6">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          className="overflow-visible"
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = height - padding - ratio * graphHeight;
            const score = Math.round(minScore + ratio * scoreRange);
            return (
              <g key={`grid-${ratio}`}>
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
                  x={padding - 3}
                  y={y + 2}
                  fontSize="8"
                  fill="rgba(99, 102, 241, 0.4)"
                  textAnchor="end"
                >
                  {score}%
                </text>
              </g>
            );
          })}

          {/* Gradient area under line */}
          <defs>
            <linearGradient id="timelineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(99, 102, 241, 0.3)" />
              <stop offset="100%" stopColor="rgba(99, 102, 241, 0.05)" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(99, 102, 241)" />
              <stop offset="50%" stopColor="rgb(139, 92, 246)" />
              <stop offset="100%" stopColor="rgb(59, 130, 246)" />
            </linearGradient>
          </defs>

          {/* Area fill */}
          <motion.path
            d={`${pathD} L${points[points.length - 1].x} ${height - padding} L${points[0].x} ${height - padding} Z`}
            fill="url(#timelineGradient)"
            opacity="0.3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 0.5 }}
          />

          {/* Main line */}
          <motion.path
            d={pathD}
            stroke="url(#lineGradient)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />

          {/* Data point circles */}
          {points.map((point, index) => (
            <motion.circle
              key={`point-${index}`}
              cx={point.x}
              cy={point.y}
              r="3"
              fill={hoveredIndex === index ? "rgb(139, 92, 246)" : "rgb(99, 102, 241)"}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="cursor-pointer hover:r-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                delay: index * 0.05,
                duration: 0.3,
              }}
            />
          ))}
        </svg>
      </div>

      {/* Time labels and current value */}
      <div className="flex items-end justify-between">
        <div className="flex gap-2 flex-1">
          {points.map((point, index) => (
            <motion.div
              key={`time-${index}`}
              className="flex-1 text-center"
              animate={{ opacity: hoveredIndex === index ? 1 : 0.5 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-xs text-indigo-200/60 font-medium">
                {point.time}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Current value display */}
        {hoveredIndex !== null && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="ml-4 text-right"
          >
            <p className="text-2xl font-bold text-indigo-300">
              {points[hoveredIndex].score}%
            </p>
            <p className="text-xs text-indigo-200/60">
              {points[hoveredIndex].time}
            </p>
          </motion.div>
        )}

        {hoveredIndex === null && (
          <motion.div className="ml-4 text-right">
            <p className="text-2xl font-bold text-indigo-300">
              {data[data.length - 1].score}%
            </p>
            <p className="text-xs text-indigo-200/60">
              {data[data.length - 1].time}
            </p>
          </motion.div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-white/5 flex gap-4 text-xs text-indigo-200/60">
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-gradient-to-r from-indigo-500 to-blue-500" />
          <span>Focus Score</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full border-2 border-indigo-500" />
          <span>Data Point</span>
        </div>
      </div>
    </div>
  );
}
