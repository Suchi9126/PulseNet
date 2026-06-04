"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertCircle, Users } from "lucide-react";

interface ConfusionMeterProps {
  confusedStudents?: number;
  totalStudents?: number;
  currentConcept?: string;
}

/**
 * Anonymous confusion meter showing how many peers are also confused
 */
export function ConfusionMeter({
  confusedStudents = 12,
  totalStudents = 47,
  currentConcept = "Quadratic Equations",
}: ConfusionMeterProps) {
  const confusionPercentage = Math.round((confusedStudents / totalStudents) * 100);
  const isHighConfusion = confusionPercentage > 50;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className={`p-6 rounded-2xl backdrop-blur-xl border transition-all ${
        isHighConfusion
          ? "bg-orange-500/15 border-orange-400/30 hover:border-orange-300/50"
          : "bg-emerald-500/15 border-emerald-400/30 hover:border-emerald-300/50"
      }`}
    >
      {/* Header with icon */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`p-3 rounded-lg ${
            isHighConfusion
              ? "bg-orange-500/20"
              : "bg-emerald-500/20"
          }`}
        >
          {isHighConfusion ? (
            <AlertCircle
              className={`w-5 h-5 ${
                isHighConfusion
                  ? "text-orange-300"
                  : "text-emerald-300"
              }`}
            />
          ) : (
            <Users
              className={`w-5 h-5 ${
                isHighConfusion
                  ? "text-orange-300"
                  : "text-emerald-300"
              }`}
            />
          )}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">
            Class Confusion Level
          </h3>
          <p className="text-xs text-white/50">{currentConcept}</p>
        </div>
      </div>

      {/* Confusion percentage */}
      <div className="mb-4">
        <div className="flex items-baseline gap-2 mb-2">
          <motion.span
            className={`text-3xl font-bold ${
              isHighConfusion
                ? "text-orange-300"
                : "text-emerald-300"
            }`}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {confusionPercentage}%
          </motion.span>
          <span className="text-sm text-white/60">
            of {totalStudents} students
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${
              isHighConfusion
                ? "bg-gradient-to-r from-orange-400 to-red-500"
                : "bg-gradient-to-r from-emerald-400 to-green-500"
            }`}
            initial={{ width: 0 }}
            animate={{ width: `${confusionPercentage}%` }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Status message */}
      <motion.div
        className={`p-3 rounded-lg ${
          isHighConfusion
            ? "bg-orange-500/10 border border-orange-400/20"
            : "bg-emerald-500/10 border border-emerald-400/20"
        }`}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <p className={`text-sm font-medium ${
          isHighConfusion
            ? "text-orange-100"
            : "text-emerald-100"
        }`}>
          {isHighConfusion
            ? "🤔 Many students are struggling with this. Ask your question - you're not alone!"
            : "✅ Most students are getting it. You can do this!"}
        </p>
      </motion.div>

      {/* Anonymous badge */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/40">
        <div className="w-3 h-3 rounded-full bg-white/20" />
        <span>Completely Anonymous</span>
      </div>
    </motion.div>
  );
}
