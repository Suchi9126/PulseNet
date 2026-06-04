"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  WeeklyOverview,
  AttentionTrends,
  MoodTrends,
  StreaksAchievements,
  AISummary,
  FocusHeatmap,
} from "@/app/components/insights";

/**
 * Main Insights tab page - comprehensive analytics dashboard
 */
export function InsightsPageContent() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="space-y-2">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-200 via-purple-200 to-blue-200 bg-clip-text text-transparent">
          Your Insights
        </h2>
        <p className="text-indigo-200/70 text-lg">
          Personalized analytics and trends to optimize your learning
        </p>
      </motion.div>

      {/* Weekly Overview Cards */}
      <motion.div variants={itemVariants}>
        <WeeklyOverview />
      </motion.div>

      {/* Charts Row - Attention Trends + Mood Distribution */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <AttentionTrends />
        <MoodTrends />
      </motion.div>

      {/* Streaks & Achievements */}
      <motion.div variants={itemVariants}>
        <StreaksAchievements />
      </motion.div>

      {/* AI Summary */}
      <motion.div variants={itemVariants}>
        <AISummary />
      </motion.div>

      {/* Focus Heatmap */}
      <motion.div variants={itemVariants}>
        <FocusHeatmap />
      </motion.div>
    </motion.div>
  );
}
