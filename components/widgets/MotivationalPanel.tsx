"use client";

import { motion } from "framer-motion";
import { Lightbulb, Award, Zap } from "lucide-react";

export default function MotivationalPanel() {
  const messages = [
    {
      icon: Zap,
      text: "You're doing great! Keep focused! ⚡",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Award,
      text: "Excellent engagement today! 🏆",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Lightbulb,
      text: "Great idea! Your insights matter! 💡",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  const Icon = randomMessage.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`glass-card glass-card-hover p-6 bg-gradient-to-br ${randomMessage.color}/10 border border-slate-600`}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
        className="flex justify-center mb-4"
      >
        <Icon className="w-8 h-8 text-slate-200" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-slate-200 font-medium text-sm leading-relaxed"
      >
        {randomMessage.text}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-4 pt-4 border-t border-slate-600"
      >
        <p className="text-xs text-slate-500 text-center">
          Session Focus Time: <span className="text-slate-300 font-bold">8m 45s</span>
        </p>
      </motion.div>
    </motion.div>
  );
}
