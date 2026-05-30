"use client";

import { motion } from "framer-motion";
import { Lightbulb, Users, TrendingUp, AlertTriangle } from "lucide-react";

export default function InsightsPanel() {
  const insights = [
    {
      icon: TrendingUp,
      title: "Peak Engagement",
      description: "Attention peaked at 87% during the first 15 minutes of class.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: AlertTriangle,
      title: "Attention Dip",
      description: "Significant drop at minute 28. Try breaking content into shorter segments.",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Users,
      title: "Seating Insight",
      description: "Back rows show 15% lower attention. Consider rotating seats next session.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Lightbulb,
      title: "Comprehension",
      description: "81% of students understood the material. Great teaching! Well done.",
      color: "from-rose-500 to-pink-500",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover p-8"
    >
      <h3 className="text-2xl font-bold mb-8 text-slate-200">Class Summary Insights</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border-l-4 border-gradient-to-b bg-gradient-to-br ${insight.color}/5`}
              style={{
                borderLeftColor:
                  insight.color === "from-emerald-500 to-teal-500"
                    ? "#10b981"
                    : insight.color === "from-amber-500 to-orange-500"
                    ? "#f59e0b"
                    : insight.color === "from-cyan-500 to-blue-500"
                    ? "#06b6d4"
                    : "#f43f5e",
              }}
            >
              <div className="flex items-start gap-3">
                <Icon
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color:
                      insight.color === "from-emerald-500 to-teal-500"
                        ? "#10b981"
                        : insight.color === "from-amber-500 to-orange-500"
                        ? "#f59e0b"
                        : insight.color === "from-cyan-500 to-blue-500"
                        ? "#06b6d4"
                        : "#f43f5e",
                  }}
                />
                <div>
                  <p className="font-semibold text-sm text-slate-200 mb-1">
                    {insight.title}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
