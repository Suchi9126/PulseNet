"use client";

import React from "react";
import { motion } from "framer-motion";

interface QuickFeedbackButtonProps {
  label: string;
  icon: string;
  color: "blue" | "amber" | "emerald" | "purple";
  onClick?: () => void;
}

const colorConfig = {
  blue: {
    bg: "bg-blue-500/20",
    border: "border-blue-400/30",
    hover: "hover:border-blue-300/50 hover:bg-blue-500/30",
    glow: "rgba(59, 130, 246, 0.3)",
    text: "text-blue-200",
  },
  amber: {
    bg: "bg-amber-500/20",
    border: "border-amber-400/30",
    hover: "hover:border-amber-300/50 hover:bg-amber-500/30",
    glow: "rgba(217, 119, 6, 0.3)",
    text: "text-amber-200",
  },
  emerald: {
    bg: "bg-emerald-500/20",
    border: "border-emerald-400/30",
    hover: "hover:border-emerald-300/50 hover:bg-emerald-500/30",
    glow: "rgba(16, 185, 129, 0.3)",
    text: "text-emerald-200",
  },
  purple: {
    bg: "bg-purple-500/20",
    border: "border-purple-400/30",
    hover: "hover:border-purple-300/50 hover:bg-purple-500/30",
    glow: "rgba(168, 85, 247, 0.3)",
    text: "text-purple-200",
  },
};

/**
 * Soft, floating quick feedback button with ripple and glow effects
 */
export function QuickFeedbackButton({
  label,
  icon,
  color,
  onClick,
}: QuickFeedbackButtonProps) {
  const config = colorConfig[color];
  const [isClicked, setIsClicked] = React.useState(false);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 600);
    onClick?.();
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 30px ${config.glow}`,
      }}
      whileTap={{ scale: 0.95 }}
      className={`relative px-6 py-4 rounded-2xl border transition-all ${config.bg} ${config.border} ${config.hover} group overflow-hidden backdrop-blur-sm`}
    >
      {/* Ripple effect on click */}
      {isClicked && (
        <motion.div
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.6 }}
          className={`absolute inset-0 rounded-2xl`}
          style={{ backgroundColor: config.glow }}
        />
      )}

      {/* Glow background on hover */}
      <motion.div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity`}
        style={{ backgroundColor: config.glow }}
        animate={{ opacity: 0 }}
      />

      {/* Content */}
      <div className="relative flex flex-col items-center gap-2 z-10">
        <span className="text-2xl">{icon}</span>
        <span className={`font-semibold text-sm ${config.text}`}>
          {label}
        </span>
      </div>

      {/* Animated border shine */}
      <motion.div
        className="absolute inset-0 rounded-2xl border border-transparent"
        animate={{
          borderColor: [
            "rgba(255, 255, 255, 0)",
            "rgba(255, 255, 255, 0.2)",
            "rgba(255, 255, 255, 0)",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.button>
  );
}
