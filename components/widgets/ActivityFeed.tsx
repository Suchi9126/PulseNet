"use client";

import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, HelpCircle, Clock } from "lucide-react";

export default function ActivityFeed() {
  const events = [
    {
      time: "12:34 PM",
      type: "understood",
      student: "Student 5",
      message: "Understood the concept",
    },
    {
      time: "12:32 PM",
      type: "partial",
      student: "Student 12",
      message: "Partially understood",
    },
    {
      time: "12:28 PM",
      type: "lost",
      student: "Student 18",
      message: "Needs clarification",
    },
    {
      time: "12:25 PM",
      type: "understood",
      student: "Student 3",
      message: "Understood the concept",
    },
    {
      time: "12:22 PM",
      type: "understood",
      student: "Student 9",
      message: "Understood the concept",
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "understood":
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case "partial":
        return <AlertCircle className="w-4 h-4 text-amber-400" />;
      case "lost":
        return <HelpCircle className="w-4 h-4 text-rose-400" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover p-6"
    >
      <h3 className="text-xl font-bold mb-4 text-slate-200">Activity Feed</h3>

      <motion.div className="space-y-3 max-h-96 overflow-y-auto">
        {events.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex gap-3 p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-smooth"
          >
            <div className="flex-shrink-0 mt-1">{getIcon(event.type)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-300 font-medium">{event.student}</p>
              <p className="text-xs text-slate-500">{event.message}</p>
            </div>
            <span className="flex-shrink-0 text-xs text-slate-500 whitespace-nowrap">
              {event.time}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
