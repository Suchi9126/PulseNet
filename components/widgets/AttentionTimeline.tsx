"use client";

import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AttentionTimeline() {
  // Generate 45-minute timeline with a dip in the middle
  const data = Array.from({ length: 46 }, (_, i) => {
    let value = 72 + Math.random() * 10;
    // Create dip around minute 28
    if (i >= 25 && i <= 32) {
      value = 55 + Math.random() * 15;
    }
    // Recovery after dip
    if (i > 32) {
      value = 65 + Math.random() * 15;
    }
    return {
      minute: i,
      attention: Math.round(value),
    };
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover p-6"
    >
      <h3 className="text-xl font-bold mb-6 text-slate-200">45-Minute Attention Timeline</h3>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full h-80"
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: -20, bottom: 5 }}>
            <defs>
              <linearGradient id="colorAttention" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
            <XAxis
              dataKey="minute"
              stroke="rgba(148, 163, 184, 0.5)"
              label={{ value: "Time (minutes)", position: "insideBottomRight", offset: -5 }}
            />
            <YAxis
              stroke="rgba(148, 163, 184, 0.5)"
              domain={[0, 100]}
               label={{ value: "Attention Score", angle: -90, position: "insideLeft" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                border: "1px solid rgba(6, 182, 212, 0.3)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#f1f5f9" }}
              formatter={(value: any) => [`${value}%`, "Attention"]}
            />
            <Line
              type="monotone"
              dataKey="attention"
              stroke="#06b6d4"
              strokeWidth={2.5}
              dot={false}
              fillOpacity={1}
              fill="url(#colorAttention)"
              isAnimationActive={true}
              animationDuration={2000}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 p-4 bg-slate-700/30 rounded-lg"
      >
        <p className="text-sm text-slate-300">
          📍 <span className="font-semibold">Notable Dip:</span> Attention dropped during Q&amp;A session around minute 28. Recovery observed after clarification.
        </p>
      </motion.div>
    </motion.div>
  );
}
