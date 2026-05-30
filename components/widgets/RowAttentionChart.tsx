"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function RowAttentionChart() {
  const data = [
    { row: "Front Row", attention: 85 },
    { row: "2nd Row", attention: 78 },
    { row: "3rd Row", attention: 72 },
    { row: "4th Row", attention: 68 },
    { row: "5th Row", attention: 65 },
    { row: "Back Row", attention: 62 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover p-6"
    >
      <h3 className="text-xl font-bold mb-6 text-slate-200">Attention by Row</h3>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full h-80"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
            layout="vertical"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
            <XAxis type="number" stroke="rgba(148, 163, 184, 0.5)" domain={[0, 100]} />
            <YAxis
              dataKey="row"
              type="category"
              stroke="rgba(148, 163, 184, 0.5)"
              width={80}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                border: "1px solid rgba(6, 182, 212, 0.3)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#f1f5f9" }}
              formatter={(value) => `${value}%`}
            />
            <Bar
              dataKey="attention"
              fill="#06b6d4"
              radius={[0, 8, 8, 0]}
              animationDuration={1000}
            />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg"
      >
        <p className="text-sm text-amber-300">
          ⚠️ Students in back rows show declining attention. Consider strategic seating or more inclusive engagement.
        </p>
      </motion.div>
    </motion.div>
  );
}
