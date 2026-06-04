"use client";

import { motion } from "framer-motion";

type Props = {
  level?: number;
  mood?: "focused" | "moderate" | "distracted" | "drowsy";
};

export default function AttentionOrb({ level = 82, mood = "focused" }: Props) {
  const ring = {
    focused: "from-cyan-300 via-teal-400 to-emerald-300",
    moderate: "from-amber-300 via-orange-300 to-cyan-300",
    distracted: "from-purple-300 via-fuchsia-300 to-orange-300",
    drowsy: "from-violet-300 via-pink-300 to-rose-300",
  };

  const animate =
    mood === "drowsy"
      ? { scale: [1, 1.01, 1], rotate: [0, 1, -1, 0] }
      : mood === "distracted"
      ? { scale: [1, 1.03, 1], rotate: [0, 3, -3, 0] }
      : { scale: [1, 1.04, 1], rotate: [0, 2, -2, 0] };

  return (
    <div className="relative flex items-center justify-center py-6">
      <motion.div
        animate={animate}
        transition={{ duration: mood === "drowsy" ? 7 : 5, repeat: Infinity, ease: "easeInOut" }}
        className={`relative h-80 w-80 rounded-full bg-gradient-to-br ${ring[mood]} shadow-[0_0_100px_rgba(103,232,249,0.18)]`}
      >
        <div className="absolute inset-3 rounded-full bg-slate-950/25 backdrop-blur-md">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.34),transparent_28%),radial-gradient(circle_at_70%_75%,rgba(103,232,249,0.22),transparent_35%)]" />
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="text-5xl font-semibold text-white">{level}%</div>
            <div className="mt-2 text-sm uppercase tracking-[0.35em] text-slate-200">Attention</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
