"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, Zap, Volume2, Radio } from "lucide-react";

interface MetricsRowProps {
  attention: number; // 0-100
  emotion: string;
  noise: number; // 0-100 dB
  distance: number; // in cm
}

/**
 * Compact metrics row showing key real-time indicators
 * Includes: attention %, emotion, noise level, and distance
 */
export function MetricsRow({
  attention,
  emotion,
  noise,
  distance,
}: MetricsRowProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  // Determine metric colors
  const getAttentionColor = (value: number) => {
    if (value >= 80) return "text-emerald-300";
    if (value >= 60) return "text-amber-300";
    return "text-red-300";
  };

  const getNoiseColor = (value: number) => {
    if (value <= 30) return "text-emerald-300";
    if (value <= 60) return "text-amber-300";
    return "text-red-300";
  };

  const getDistanceColor = (value: number) => {
    if (value >= 40 && value <= 60) return "text-emerald-300";
    return "text-amber-300";
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-4 gap-4"
    >
      {/* Attention Metric */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4 }}
        className="p-4 rounded-xl backdrop-blur-lg bg-white/5 border border-white/10 hover:border-indigo-400/30 transition-colors group"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 rounded-lg bg-indigo-500/20 border border-indigo-400/30">
            <Activity className="w-4 h-4 text-indigo-300" />
          </div>
          <span className="text-xs font-medium text-indigo-200/70">Attention</span>
        </div>
        <div className="space-y-2">
          <p className={`text-2xl font-bold ${getAttentionColor(attention)}`}>
            {attention}%
          </p>
          <div className="w-full bg-white/5 rounded-full h-1.5 border border-white/10 overflow-hidden">
            <motion.div
              animate={{ width: `${attention}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`h-full rounded-full ${
                attention >= 80
                  ? "bg-gradient-to-r from-emerald-400 to-emerald-500"
                  : attention >= 60
                    ? "bg-gradient-to-r from-amber-400 to-amber-500"
                    : "bg-gradient-to-r from-red-400 to-red-500"
              }`}
            />
          </div>
        </div>
      </motion.div>

      {/* Emotion Metric */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4 }}
        className="p-4 rounded-xl backdrop-blur-lg bg-white/5 border border-white/10 hover:border-purple-400/30 transition-colors group"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 rounded-lg bg-purple-500/20 border border-purple-400/30">
            <Zap className="w-4 h-4 text-purple-300" />
          </div>
          <span className="text-xs font-medium text-indigo-200/70">Emotion</span>
        </div>
        <div className="space-y-2">
          <p className="text-lg font-bold text-purple-300 capitalize">
            {emotion}
          </p>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="w-2 h-2 rounded-full bg-purple-400"
          />
        </div>
      </motion.div>

      {/* Noise Metric */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4 }}
        className="p-4 rounded-xl backdrop-blur-lg bg-white/5 border border-white/10 hover:border-blue-400/30 transition-colors group"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 rounded-lg bg-blue-500/20 border border-blue-400/30">
            <Volume2 className="w-4 h-4 text-blue-300" />
          </div>
          <span className="text-xs font-medium text-indigo-200/70">Noise</span>
        </div>
        <div className="space-y-2">
          <p className={`text-2xl font-bold ${getNoiseColor(noise)}`}>
            {noise}
            <span className="text-sm text-indigo-200/60 ml-1">dB</span>
          </p>
          <p className="text-xs text-indigo-200/50">
            {noise <= 30
              ? "Quiet"
              : noise <= 60
                ? "Moderate"
                : "Loud"}
          </p>
        </div>
      </motion.div>

      {/* Distance Metric */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4 }}
        className="p-4 rounded-xl backdrop-blur-lg bg-white/5 border border-white/10 hover:border-emerald-400/30 transition-colors group"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-400/30">
            <Radio className="w-4 h-4 text-emerald-300" />
          </div>
          <span className="text-xs font-medium text-indigo-200/70">Distance</span>
        </div>
        <div className="space-y-2">
          <p className={`text-2xl font-bold ${getDistanceColor(distance)}`}>
            {distance}
            <span className="text-sm text-indigo-200/60 ml-1">cm</span>
          </p>
          <p className="text-xs text-indigo-200/50">
            {distance >= 40 && distance <= 60
              ? "Optimal"
              : distance < 40
                ? "Too close"
                : "Too far"}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
