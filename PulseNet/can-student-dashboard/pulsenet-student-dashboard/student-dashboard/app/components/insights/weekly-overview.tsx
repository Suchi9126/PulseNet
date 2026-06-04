"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Clock, Lightbulb } from "lucide-react";

interface WeeklyOverviewProps {
  averageFocus?: number;
  studyHours?: number;
  conceptsLearned?: number;
  weekChange?: number;
}

/**
 * Weekly focus overview card showing key stats
 */
export function WeeklyOverview({
  averageFocus = 82,
  studyHours = 16.5,
  conceptsLearned = 8,
  weekChange = 12,
}: WeeklyOverviewProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-3 gap-4"
    >
      {/* Average Focus */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4 }}
        className="p-6 rounded-2xl backdrop-blur-xl bg-linear-to-br from-blue-500/15 to-blue-600/10 border border-blue-400/20 hover:border-blue-300/40 transition-colors"
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-blue-200/70 text-sm font-medium">Average Focus</p>
            <motion.p
              className="text-4xl font-bold text-blue-300 mt-1"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {averageFocus}%
            </motion.p>
          </div>
          <div className="p-3 rounded-lg bg-blue-500/20">
            <TrendingUp className="w-5 h-5 text-blue-300" />
          </div>
        </div>
        <div className="pt-3 border-t border-blue-400/10">
          <p className="text-xs text-blue-200/50">
            <span className="text-emerald-300 font-semibold">↑ {weekChange}%</span> from last week
          </p>
        </div>
      </motion.div>

      {/* Study Hours */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4 }}
        className="p-6 rounded-2xl backdrop-blur-xl bg-linear-to-br from-purple-500/15 to-purple-600/10 border border-purple-400/20 hover:border-purple-300/40 transition-colors"
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-purple-200/70 text-sm font-medium">Total Study Time</p>
            <motion.p
              className="text-4xl font-bold text-purple-300 mt-1"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.1 }}
            >
              {studyHours}
            </motion.p>
            <p className="text-xs text-purple-200/50 mt-0.5">hours</p>
          </div>
          <div className="p-3 rounded-lg bg-purple-500/20">
            <Clock className="w-5 h-5 text-purple-300" />
          </div>
        </div>
        <div className="pt-3 border-t border-purple-400/10">
          <motion.div
            className="w-full h-1 bg-purple-400/20 rounded-full overflow-hidden"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <div className="w-2/3 h-full bg-linear-to-r from-purple-400 to-purple-500" />
          </motion.div>
        </div>
      </motion.div>

      {/* Concepts Learned */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4 }}
        className="p-6 rounded-2xl backdrop-blur-xl bg-linear-to-br from-emerald-500/15 to-emerald-600/10 border border-emerald-400/20 hover:border-emerald-300/40 transition-colors"
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-emerald-200/70 text-sm font-medium">Concepts Learned</p>
            <motion.p
              className="text-4xl font-bold text-emerald-300 mt-1"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 0.2 }}
            >
              {conceptsLearned}
            </motion.p>
          </div>
          <div className="p-3 rounded-lg bg-emerald-500/20">
            <Lightbulb className="w-5 h-5 text-emerald-300" />
          </div>
        </div>
        <div className="pt-3 border-t border-emerald-400/10">
          <p className="text-xs text-emerald-200/50">
            <span className="text-amber-300 font-semibold">Top:</span> Algebra, Functions
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
