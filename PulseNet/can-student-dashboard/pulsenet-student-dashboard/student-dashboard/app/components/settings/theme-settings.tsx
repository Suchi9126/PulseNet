"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Image as ImageIcon } from "lucide-react";

type Theme = "light" | "dark" | "auto";
type AvatarOption = "default" | "cat" | "robot" | "plant" | "star";

interface ThemeSettingsProps {
  selectedTheme?: Theme;
  selectedAvatar?: AvatarOption;
  onThemeChange?: (theme: Theme) => void;
  onAvatarChange?: (avatar: AvatarOption) => void;
}

const themeOptions: { value: Theme; label: string; icon: string }[] = [
  { value: "dark", label: "Dark Mode", icon: "🌙" },
  { value: "light", label: "Light Mode", icon: "☀️" },
  { value: "auto", label: "Auto (System)", icon: "⚙️" },
];

const avatarOptions: { value: AvatarOption; label: string; icon: string }[] = [
  { value: "default", label: "Default", icon: "👤" },
  { value: "cat", label: "Cat", icon: "🐱" },
  { value: "robot", label: "Robot", icon: "🤖" },
  { value: "plant", label: "Plant", icon: "🌿" },
  { value: "star", label: "Star", icon: "⭐" },
];

/**
 * Theme and avatar personalization settings
 */
export function ThemeSettings({
  selectedTheme = "dark",
  selectedAvatar = "default",
  onThemeChange,
  onAvatarChange,
}: ThemeSettingsProps) {
  const [theme, setTheme] = useState<Theme>(selectedTheme);
  const [avatar, setAvatar] = useState<AvatarOption>(selectedAvatar);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    onThemeChange?.(newTheme);
  };

  const handleAvatarChange = (newAvatar: AvatarOption) => {
    setAvatar(newAvatar);
    onAvatarChange?.(newAvatar);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.5 }}
      className="space-y-6"
    >
      {/* Theme Selection */}
      <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-purple-400/20 transition-colors">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-purple-500/20">
            <Palette className="w-5 h-5 text-purple-300" />
          </div>
          <h3 className="text-lg font-semibold text-indigo-100">Theme</h3>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {themeOptions.map((option) => (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleThemeChange(option.value)}
              className={`p-4 rounded-xl backdrop-blur-sm border-2 transition-all ${
                theme === option.value
                  ? "border-purple-400 bg-purple-500/20 shadow-lg shadow-purple-500/20"
                  : "border-white/10 bg-white/5 hover:border-purple-400/30"
              }`}
            >
              <div className="text-2xl mb-2">{option.icon}</div>
              <div className="text-xs font-medium text-indigo-200">{option.label}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Avatar Selection */}
      <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-blue-400/20 transition-colors">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-blue-500/20">
            <ImageIcon className="w-5 h-5 text-blue-300" />
          </div>
          <h3 className="text-lg font-semibold text-indigo-100">Avatar</h3>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {avatarOptions.map((option) => (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleAvatarChange(option.value)}
              className={`p-4 rounded-xl backdrop-blur-sm border-2 transition-all ${
                avatar === option.value
                  ? "border-blue-400 bg-blue-500/20 shadow-lg shadow-blue-500/20"
                  : "border-white/10 bg-white/5 hover:border-blue-400/30"
              }`}
            >
              <div className="text-3xl text-center">{option.icon}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
