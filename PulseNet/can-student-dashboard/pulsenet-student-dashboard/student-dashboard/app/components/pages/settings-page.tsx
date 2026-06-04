"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ProfileCard,
  ThemeSettings,
  NotificationSettings,
  DeviceSettings,
  AttentionPreferences,
} from "@/app/components/settings";

/**
 * Main Settings/Profile tab page - comprehensive user configuration
 */
export function SettingsPageContent() {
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
        <h2 className="text-4xl font-bold bg-linear-to-r from-indigo-200 via-purple-200 to-blue-200 bg-clip-text text-transparent">
          Settings & Profile
        </h2>
        <p className="text-indigo-200/70 text-lg">
          Personalize your learning experience
        </p>
      </motion.div>

      {/* Profile Section */}
      <motion.div variants={itemVariants}>
        <ProfileCard />
      </motion.div>

      {/* Personalization Section */}
      <motion.div variants={itemVariants}>
        <div className="space-y-2 mb-6">
          <h3 className="text-2xl font-semibold text-indigo-200">Personalization</h3>
          <p className="text-indigo-200/60 text-sm">
            Customize your appearance and interface
          </p>
        </div>
        <ThemeSettings />
      </motion.div>

      {/* Notifications Section */}
      <motion.div variants={itemVariants}>
        <div className="space-y-2 mb-6">
          <h3 className="text-2xl font-semibold text-indigo-200">Notifications</h3>
          <p className="text-indigo-200/60 text-sm">
            Choose what alerts you want to receive
          </p>
        </div>
        <NotificationSettings />
      </motion.div>

      {/* Device Settings Section */}
      <motion.div variants={itemVariants}>
        <div className="space-y-2 mb-6">
          <h3 className="text-2xl font-semibold text-indigo-200">Devices & Sensors</h3>
          <p className="text-indigo-200/60 text-sm">
            Manage connected devices and permissions
          </p>
        </div>
        <DeviceSettings />
      </motion.div>

      {/* Attention Preferences Section */}
      <motion.div variants={itemVariants}>
        <div className="space-y-2 mb-6">
          <h3 className="text-2xl font-semibold text-indigo-200">
            Attention Preferences
          </h3>
          <p className="text-indigo-200/60 text-sm">
            Set your focus goals and learning targets
          </p>
        </div>
        <AttentionPreferences />
      </motion.div>

      {/* Footer info */}
      <motion.div
        variants={itemVariants}
        className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-400/20"
      >
        <p className="text-xs text-indigo-200/60">
          💾 Your settings are automatically saved. All personal data is encrypted
          and never shared.
        </p>
      </motion.div>
    </motion.div>
  );
}
