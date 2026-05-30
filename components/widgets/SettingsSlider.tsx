"use client";

import { motion } from "framer-motion";

interface SettingsSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  description?: string;
  isNegative?: boolean;
}

export default function SettingsSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  description,
  isNegative = false,
}: SettingsSliderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-3"
    >
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-1">
            {label}
          </label>
          {description && (
            <p className="text-xs text-slate-500">{description}</p>
          )}
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`px-4 py-2 rounded-lg font-bold text-lg ${
            isNegative
              ? "bg-rose-500/20 text-rose-300"
              : "bg-cyan-500/20 text-cyan-300"
          }`}
        >
          {value}
        </motion.div>
      </div>

      <motion.input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        whileTap={{ scale: 1.02 }}
      />

      <div className="flex justify-between text-xs text-slate-500 px-1">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </motion.div>
  );
}
