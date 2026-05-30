"use client";

import { motion } from "framer-motion";

interface SignalCardProps {
  title: string;
  percentage: number;
  icon: string;
  color: string;
}

export default function SignalCard({
  title,
  percentage,
  icon,
  color,
}: SignalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-slate-200 text-sm">{title}</h4>
        <span className="text-xl">{icon}</span>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2 bg-slate-700/50 rounded-full overflow-hidden mb-3">
        <motion.div
          className={`h-full bg-gradient-to-r ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>

      <div className="flex justify-between items-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400"
        >
          {percentage}%
        </motion.p>
        <p className="text-xs text-slate-500">Good</p>
      </div>
    </motion.div>
  );
}
