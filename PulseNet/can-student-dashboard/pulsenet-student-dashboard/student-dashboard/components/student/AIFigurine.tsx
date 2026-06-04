"use client";

import { motion } from "framer-motion";
import { MoodState, moodCopy } from "@/lib/studentInteractions";

type Props = {
  state?: MoodState;
  message?: string;
};

export default function AIFigurine({ state = "focused", message }: Props) {
  const glow = {
    focused: "from-cyan-300/70 via-teal-300/40 to-emerald-300/20",
    moderate: "from-amber-300/70 via-orange-300/40 to-cyan-300/20",
    distracted: "from-orange-300/70 via-purple-300/40 to-fuchsia-300/20",
    drowsy: "from-violet-300/70 via-rose-300/40 to-pink-300/20",
    confused: "from-amber-300/70 via-yellow-300/40 to-orange-300/20",
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-300">AI Learning Companion</div>
      <motion.div
        animate={
          state === "drowsy"
            ? { y: [0, -4, 0], opacity: [0.8, 1, 0.8] }
            : state === "distracted"
            ? { y: [0, -8, 0], x: [0, 3, -3, 0] }
            : { y: [0, -10, 0], rotate: [0, 2, -2, 0] }
        }
        transition={{ duration: state === "drowsy" ? 6 : 5, repeat: Infinity, ease: "easeInOut" }}
        className={`mx-auto mb-5 flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br ${glow[state]} shadow-[0_0_60px_rgba(103,232,249,0.16)]`}
      >
        <div className="flex h-30 w-30 items-center justify-center rounded-full border border-white/20 bg-slate-950/20 text-5xl text-white backdrop-blur-md">
          ◌
        </div>
      </motion.div>
      <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-4 text-sm text-slate-100">
        {message ?? moodCopy[state]}
      </div>
    </div>
  );
}
