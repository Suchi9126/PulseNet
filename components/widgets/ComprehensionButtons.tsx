"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, HelpCircle } from "lucide-react";

export default function ComprehensionButtons() {
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const buttons = [
    {
      id: "understood",
      label: "I Understood",
      icon: CheckCircle2,
      color: "from-emerald-500 to-teal-500",
      message: "Great! Keep up the good work! 👏",
    },
    {
      id: "partial",
      label: "Partially Understood",
      icon: AlertCircle,
      color: "from-amber-500 to-orange-500",
      message: "No problem! Ask if you need clarification 💭",
    },
    {
      id: "lost",
      label: "I'm Lost",
      icon: HelpCircle,
      color: "from-rose-500 to-pink-500",
      message: "We'll work through this together! 🤝",
    },
  ];

  const handleClick = (id: string, message: string) => {
    setSelected(id);
    setFeedback(message);
    setTimeout(() => {
      setSelected(null);
      setFeedback(null);
    }, 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover p-6"
    >
      <h3 className="text-lg font-bold mb-4 text-slate-200">
        How are you following along?
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {buttons.map((btn, index) => {
          const Icon = btn.icon;
          return (
            <motion.button
              key={btn.id}
              onClick={() => handleClick(btn.id, btn.message)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-4 rounded-lg transition-smooth border-2 ${
                selected === btn.id
                  ? `bg-gradient-to-br ${btn.color} border-transparent`
                  : "bg-transparent border-slate-600 hover:border-slate-500"
              }`}
            >
              <Icon className={`w-6 h-6 mx-auto mb-2 ${
                selected === btn.id ? "text-white" : "text-slate-300"
              }`} />
              <p className={`font-medium text-sm ${
                selected === btn.id ? "text-white" : "text-slate-300"
              }`}>
                {btn.label}
              </p>
            </motion.button>
          );
        })}
      </div>

      {feedback && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-4 p-3 bg-slate-700/50 rounded-lg border-l-4 border-cyan-400"
        >
          <p className="text-sm text-slate-200">{feedback}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
