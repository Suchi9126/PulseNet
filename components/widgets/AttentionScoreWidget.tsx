"use client";

import { motion } from "framer-motion";

export default function AttentionScoreWidget() {
  const score = 78;
  const getStatusColor = (score: number) => {
    if (score >= 80) return "from-emerald-400 to-teal-500";
    if (score >= 55) return "from-amber-400 to-orange-500";
    if (score >= 30) return "from-orange-400 to-rose-500";
    return "from-rose-500 to-red-600";
  };

  const getStatusLabel = (score: number) => {
    if (score >= 80) return "Highly Attentive";
    if (score >= 55) return "Moderately Attentive";
    if (score >= 30) return "Distracted";
    return "Drowsy/Off-task";
  };

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-card glass-card-hover p-8 h-full"
    >
      <h3 className="text-xl font-bold mb-6 text-slate-200">Attention Score</h3>

      <div className="flex flex-col items-center justify-center space-y-6">
        {/* Circular Progress */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg
            className="absolute"
            width="200"
            height="200"
            style={{ transform: "rotate(-90deg)" }}
          >
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="rgba(148, 163, 184, 0.1)"
              strokeWidth="12"
            />
            {/* Progress circle */}
            <motion.circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="url(#scoreGradient)"
              strokeWidth="12"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="scoreGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
          </svg>

          {/* Score Text */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-center z-10"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-5xl font-bold gradient-text"
            >
              {score}
            </motion.p>
            <p className="text-slate-400 text-sm mt-1">out of 100</p>
          </motion.div>
        </div>

        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`px-6 py-3 bg-gradient-to-r ${getStatusColor(score)} rounded-full`}
        >
          <p className="font-semibold text-sm text-slate-900">
            {getStatusLabel(score)}
          </p>
        </motion.div>

        {/* Timestamp */}
        <p className="text-xs text-slate-500">
          Last updated: {new Date().toLocaleTimeString()}
        </p>
      </div>
    </motion.div>
  );
}
