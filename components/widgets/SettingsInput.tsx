"use client";

import { motion } from "framer-motion";

interface SettingsInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  description?: string;
  type?: string;
}

export default function SettingsInput({
  label,
  value,
  onChange,
  description,
  type = "text",
}: SettingsInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-3"
    >
      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-1">
          {label}
        </label>
        {description && (
          <p className="text-xs text-slate-500">{description}</p>
        )}
      </div>

      <motion.input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 bg-slate-700/30 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 transition-smooth"
        placeholder="Enter value..."
      />
    </motion.div>
  );
}
