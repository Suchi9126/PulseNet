"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bell } from "lucide-react";

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  icon: string;
}

interface NotificationSettingsProps {
  settings?: NotificationSetting[];
  onSettingChange?: (id: string, enabled: boolean) => void;
}

const defaultNotifications: NotificationSetting[] = [
  {
    id: "focus-alerts",
    label: "Focus Alerts",
    description: "Get notified when your focus drops below your target",
    enabled: true,
    icon: "🎯",
  },
  {
    id: "streak-reminders",
    label: "Streak Reminders",
    description: "Daily reminders to maintain your study streak",
    enabled: true,
    icon: "🔥",
  },
  {
    id: "achievement-unlocked",
    label: "Achievement Unlocked",
    description: "Celebrate when you unlock new badges and milestones",
    enabled: true,
    icon: "🏆",
  },
  {
    id: "concept-mastery",
    label: "Concept Mastery Tips",
    description: "Tips for concepts you're struggling with",
    enabled: false,
    icon: "💡",
  },
  {
    id: "peer-insights",
    label: "Peer Insights",
    description: "See how your progress compares to peers (anonymous)",
    enabled: true,
    icon: "👥",
  },
];

/**
 * Notification settings with granular toggles
 */
export function NotificationSettings({
  settings = defaultNotifications,
  onSettingChange,
}: NotificationSettingsProps) {
  const [notifications, setNotifications] = useState<NotificationSetting[]>(settings);

  const handleToggle = (id: string) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, enabled: !n.enabled } : n
    );
    setNotifications(updated);
    onSettingChange?.(id, updated.find((n) => n.id === id)?.enabled || false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-amber-400/20 transition-colors"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-amber-500/20">
          <Bell className="w-5 h-5 text-amber-300" />
        </div>
        <h3 className="text-lg font-semibold text-indigo-100">Notifications</h3>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            variants={itemVariants}
            className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-amber-400/20 transition-colors group"
          >
            {/* Icon */}
            <span className="text-2xl shrink-0">{notification.icon}</span>

            {/* Label and description */}
            <div className="flex-1">
              <h4 className="text-sm font-medium text-indigo-100 group-hover:text-indigo-50 transition-colors">
                {notification.label}
              </h4>
              <p className="text-xs text-indigo-200/50">{notification.description}</p>
            </div>

            {/* Toggle switch */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleToggle(notification.id)}
              className={`relative shrink-0 w-12 h-7 rounded-full border-2 transition-all ${
                notification.enabled
                  ? "border-emerald-400/50 bg-emerald-500/20"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <motion.div
                animate={{ x: notification.enabled ? 20 : 2 }}
                transition={{ duration: 0.2 }}
                className={`absolute top-1 w-5 h-5 rounded-full transition-colors ${
                  notification.enabled ? "bg-emerald-400" : "bg-white/40"
                }`}
              />
            </motion.button>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick toggle all */}
      <motion.div
        className="mt-4 pt-4 border-t border-white/10"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <button className="text-xs text-indigo-300/70 hover:text-indigo-200 transition-colors">
          ↻ Reset to defaults
        </button>
      </motion.div>
    </motion.div>
  );
}
