"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, LogOut } from "lucide-react";

interface ProfileCardProps {
  name?: string;
  email?: string;
  role?: string;
  avatar?: string;
}

/**
 * Profile card showing user information with avatar
 */
export function ProfileCard({
  name = "Alex Chen",
  email = "alex.chen@school.edu",
  role = "Student",
  avatar,
}: ProfileCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="p-6 rounded-2xl backdrop-blur-xl bg-linear-to-br from-indigo-500/15 to-blue-600/10 border border-indigo-400/20 hover:border-indigo-300/40 transition-colors"
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <motion.div
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.3 }}
          className="w-20 h-20 rounded-2xl bg-linear-to-br from-indigo-400 to-purple-600 flex items-center justify-center shrink-0 overflow-hidden border border-white/20"
        >
          {avatar ? (
            <img src={avatar} alt={name} className="w-full h-full object-cover" />
          ) : (
            <User className="w-10 h-10 text-white/80" />
          )}
        </motion.div>

        {/* Profile info */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-indigo-100 mb-1">{name}</h3>
          <div className="flex items-center gap-2 text-indigo-200/70 text-sm mb-2">
            <Mail className="w-4 h-4" />
            <span>{email}</span>
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-xs text-indigo-200 font-medium">
            {role}
          </span>
        </div>

        {/* Logout button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-lg bg-red-500/10 border border-red-400/20 hover:border-red-300/40 text-red-300 transition-colors"
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Separator line */}
      <motion.div
        className="my-4 h-px bg-linear-to-r from-indigo-400/0 via-indigo-400/30 to-indigo-400/0"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Status indicator */}
      <div className="flex items-center gap-2 text-sm text-indigo-200/70">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 rounded-full bg-emerald-400"
        />
        <span>Active and connected</span>
      </div>
    </motion.div>
  );
}
