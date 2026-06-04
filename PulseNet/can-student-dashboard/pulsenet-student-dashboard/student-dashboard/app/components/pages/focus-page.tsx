"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AttentionOrb,
  AILearningCompanion,
  MetricsRow,
  LiveTimeline,
} from "@/app/components/focus";

type Mood = "focused" | "distracted" | "drowsy" | "confused";

/**
 * Live Focus page with Attention Orb, AI Companion, metrics, and timeline
 */
export function FocusPageContent() {
  // Mock state for demo - in real app, this comes from backend
  const [focusData] = useState({
    attentionScore: 84,
    mood: "focused" as Mood,
    emotion: "focused",
    noiseLevel: 28,
    distance: 45,
    energyLevel: 87,
  });

  // Map mood to AttentionOrb state
  const getMoodState = (mood: Mood) => {
    switch (mood) {
      case "focused":
        return "high" as const;
      case "distracted":
        return "distracted" as const;
      case "drowsy":
        return "drowsy" as const;
      case "confused":
        return "distracted" as const;
      default:
        return "high" as const;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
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
          Live Focus Monitoring
        </h2>
        <p className="text-indigo-200/70 text-lg">
          Real-time attention tracking powered by AI vision analysis
        </p>
      </motion.div>

      {/* Main Content Grid: Attention Orb + AI Learning Companion */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
      >
        {/* Left: Attention Orb (takes 2 columns) */}
        <motion.div
          whileHover={{ y: -4 }}
          className="lg:col-span-2 p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-indigo-400/20 transition-colors flex items-center justify-center min-h-96"
        >
          <AttentionOrb
            attention={focusData.attentionScore}
            state={getMoodState(focusData.mood)}
          />
        </motion.div>

        {/* Right: AI Learning Companion Panel */}
        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-cyan-400/20 transition-colors overflow-hidden"
        >
          <AILearningCompanion
            state={focusData.mood as "focused" | "distracted" | "drowsy" | "confused"}
            message="Keep this momentum going!"
          />
        </motion.div>
      </motion.div>

      {/* Metrics Row */}
      <motion.div variants={itemVariants}>
        <MetricsRow
          attention={focusData.attentionScore}
          emotion={focusData.emotion}
          noise={focusData.noiseLevel}
          distance={focusData.distance}
        />
      </motion.div>

      {/* Live Timeline Chart */}
      <motion.div variants={itemVariants}>
        <LiveTimeline liveMode={true} />
      </motion.div>

      {/* Insights Section */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Insights Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-emerald-400/30 transition-colors"
        >
          <h3 className="text-lg font-semibold text-indigo-100 mb-4">
            Session Insights
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/3 border border-white/5">
              <span className="text-sm text-indigo-200/80">Session Duration</span>
              <span className="text-sm font-semibold text-emerald-300">
                42 minutes
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/3 border border-white/5">
              <span className="text-sm text-indigo-200/80">Peak Focus</span>
              <span className="text-sm font-semibold text-indigo-300">
                91% at 12:25
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/3 border border-white/5">
              <span className="text-sm text-indigo-200/80">Focus Consistency</span>
              <span className="text-sm font-semibold text-purple-300">
                Excellent
              </span>
            </div>
          </div>
        </motion.div>

        {/* Recommendations Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-blue-400/30 transition-colors"
        >
          <h3 className="text-lg font-semibold text-indigo-100 mb-4">
            AI Recommendations
          </h3>
          <div className="space-y-3">
            <motion.div
              whileHover={{ x: 4 }}
              className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-400/30 cursor-pointer"
            >
              <p className="text-sm text-emerald-200">
                ✓ Your focus is excellent. Keep this momentum!
              </p>
            </motion.div>
            <motion.div
              whileHover={{ x: 4 }}
              className="p-3 rounded-lg bg-blue-500/10 border border-blue-400/30 cursor-pointer"
            >
              <p className="text-sm text-blue-200">
                💡 Consider a break in 5 minutes for optimal retention
              </p>
            </motion.div>
            <motion.div
              whileHover={{ x: 4 }}
              className="p-3 rounded-lg bg-purple-500/10 border border-purple-400/30 cursor-pointer"
            >
              <p className="text-sm text-purple-200">
                📊 Your morning sessions show 15% better focus
              </p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
