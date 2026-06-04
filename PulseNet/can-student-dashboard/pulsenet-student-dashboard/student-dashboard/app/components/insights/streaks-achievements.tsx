"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Award, Zap } from "lucide-react";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string;
  rarity: "common" | "rare" | "epic" | "legendary";
}

interface StreaksAchievementsProps {
  currentStreak?: number;
  bestStreak?: number;
  achievements?: Achievement[];
}

const rarityConfig = {
  common: {
    bg: "bg-gray-500/20 border-gray-400/30 from-gray-400 to-gray-600",
    glow: "rgba(107, 114, 128, 0.3)",
  },
  rare: {
    bg: "bg-blue-500/20 border-blue-400/30 from-blue-400 to-blue-600",
    glow: "rgba(59, 130, 246, 0.3)",
  },
  epic: {
    bg: "bg-purple-500/20 border-purple-400/30 from-purple-400 to-purple-600",
    glow: "rgba(168, 85, 247, 0.3)",
  },
  legendary: {
    bg: "bg-amber-500/20 border-amber-400/30 from-amber-400 to-amber-600",
    glow: "rgba(251, 191, 36, 0.3)",
  },
};

/**
 * Focus streaks and achievements section
 */
export function StreaksAchievements({
  currentStreak = 7,
  bestStreak = 14,
  achievements = [
    {
      id: "1",
      name: "7-Day Streak",
      description: "Studied 7 days in a row",
      icon: "🔥",
      unlockedAt: "Today",
      rarity: "rare" as const,
    },
    {
      id: "2",
      name: "Focus Master",
      description: "Maintained 85% focus for 1 hour",
      icon: "🎯",
      unlockedAt: "3 days ago",
      rarity: "epic" as const,
    },
    {
      id: "3",
      name: "Speed Learner",
      description: "Learned 5 new concepts in one session",
      icon: "⚡",
      unlockedAt: "1 week ago",
      rarity: "rare" as const,
    },
    {
      id: "4",
      name: "Legendary Focus",
      description: "90%+ focus for 2 consecutive hours",
      icon: "👑",
      unlockedAt: "2 weeks ago",
      rarity: "legendary" as const,
    },
  ],
}: StreaksAchievementsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="w-full space-y-6"
    >
      {/* Streaks section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Current Streak */}
        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-2xl backdrop-blur-xl bg-linear-to-br from-orange-500/15 to-red-600/10 border border-orange-400/20 hover:border-orange-300/40 transition-colors"
        >
          <div className="flex items-start gap-4">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="p-3 rounded-lg bg-orange-500/20"
            >
              <Flame className="w-5 h-5 text-orange-300" />
            </motion.div>
            <div className="flex-1">
              <p className="text-orange-200/70 text-sm font-medium">
                Current Streak
              </p>
              <motion.p
                className="text-4xl font-bold text-orange-300 mt-1"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {currentStreak}
              </motion.p>
              <p className="text-xs text-orange-200/50 mt-1">Days in a row</p>
            </div>
          </div>
        </motion.div>

        {/* Best Streak */}
        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-2xl backdrop-blur-xl bg-linear-to-br from-amber-500/15 to-yellow-600/10 border border-amber-400/20 hover:border-amber-300/40 transition-colors"
        >
          <div className="flex items-start gap-4">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.2 }}
              className="p-3 rounded-lg bg-amber-500/20"
            >
              <Award className="w-5 h-5 text-amber-300" />
            </motion.div>
            <div className="flex-1">
              <p className="text-amber-200/70 text-sm font-medium">
                Best Streak
              </p>
              <motion.p
                className="text-4xl font-bold text-amber-300 mt-1"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: 0.2 }}
              >
                {bestStreak}
              </motion.p>
              <p className="text-xs text-amber-200/50 mt-1">Personal record</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Achievements */}
      <div>
        <h4 className="text-lg font-semibold text-indigo-100 mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Recent Achievements
        </h4>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            staggerChildren: 0.1,
            delayChildren: 0.4,
          }}
        >
          {achievements.map((achievement, i) => {
            const config = rarityConfig[achievement.rarity];
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -8, boxShadow: `0 0 20px ${config.glow}` }}
                className={`p-4 rounded-xl backdrop-blur-sm border transition-all cursor-pointer ${config.bg}`}
              >
                {/* Badge glow */}
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100"
                  animate={{
                    opacity: [0.1, 0.2, 0.1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />

                {/* Icon */}
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-3xl mb-3 text-center"
                >
                  {achievement.icon}
                </motion.div>

                {/* Content */}
                <h5 className="text-sm font-semibold text-white text-center mb-1">
                  {achievement.name}
                </h5>
                <p className="text-xs text-white/60 text-center mb-2">
                  {achievement.description}
                </p>
                <p className="text-xs text-white/40 text-center">
                  {achievement.unlockedAt}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.div>
  );
}
