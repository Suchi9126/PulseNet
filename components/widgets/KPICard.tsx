"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
  color: string;
  isChange?: boolean;
}

export default function KPICard({
  title,
  value,
  change,
  icon,
  color,
  isChange = true,
}: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`glass-card glass-card-hover p-6 bg-gradient-to-br ${color}/5`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl">{icon}</span>
        {isChange && (
          <div className="flex items-center gap-1 text-emerald-400 text-sm font-medium">
            <TrendingUp className="w-4 h-4" />
            {change}
          </div>
        )}
      </div>

      <h4 className="text-sm text-slate-400 mb-2">{title}</h4>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className={`text-3xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}
      >
        {value}
      </motion.p>

      {!isChange && (
        <p className="text-xs text-slate-500 mt-2">{change}</p>
      )}
    </motion.div>
  );
}
