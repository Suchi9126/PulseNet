"use client";

import { motion } from "framer-motion";

export default function AnimatedRecommendations({ mood }: { mood: string }) {
  const items =
    mood === "drowsy"
      ? ["Take a short break.", "Drink water.", "Return with a lighter task."]
      : mood === "confused"
      ? ["Ask for one more example.", "Re-read the concept slowly.", "Use a short note."]
      : ["Keep your calm pace.", "Use short focus bursts.", "Write one summary line."];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
    >
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Smart Recommendations</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        {items.map((item) => (
          <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
